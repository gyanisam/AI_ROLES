"""The LLM wrapper — Stages 1, 4 and 17 combined.

One place for: retries with jitter, cost accounting, response caching with a
version-aware key, and a cheap→strong cascade. Everything else in the project
calls through here, so there is exactly one place to change the model name.

Offline by default: with no API key it uses a deterministic fake provider so
the pipeline, tests and evals all run. That is a feature, not a stub — a
project someone can clone and run in five minutes is the adoption gate from
Stage 5.
"""
from __future__ import annotations

import hashlib
import json
import logging
import random
import re
import time
from dataclasses import dataclass, field

from .config import settings

log = logging.getLogger(__name__)

# USD per million tokens. Verify against the current pricing page — these move.
PRICES = {
    "claude-haiku-4-5": {"in": 1.00, "out": 5.00},
    "claude-sonnet-4-5": {"in": 3.00, "out": 15.00},
    "offline": {"in": 0.0, "out": 0.0},
}

INSUFFICIENT = "INSUFFICIENT"
NOT_IN_SOURCES = "NOT IN SOURCES"


# --------------------------------------------------------------------------- #
# cost accounting
# --------------------------------------------------------------------------- #
@dataclass
class Usage:
    calls: int = 0
    tokens_in: int = 0
    tokens_out: int = 0
    usd: float = 0.0
    cache_hits: int = 0
    by_step: dict[str, float] = field(default_factory=dict)

    def record(self, step: str, model: str, tin: int, tout: int) -> float:
        p = PRICES.get(model, {"in": 0.0, "out": 0.0})
        cost = (tin * p["in"] + tout * p["out"]) / 1_000_000
        self.calls += 1
        self.tokens_in += tin
        self.tokens_out += tout
        self.usd += cost
        self.by_step[step] = round(self.by_step.get(step, 0.0) + cost, 6)
        return cost

    def report(self) -> str:
        lines = [f"{self.calls} calls · {self.tokens_in:,} in / {self.tokens_out:,} out "
                 f"· ${self.usd:.5f} · {self.cache_hits} cache hits"]
        for step, cost in sorted(self.by_step.items(), key=lambda x: -x[1]):
            lines.append(f"  {step:<22} ${cost:.5f}")
        return "\n".join(lines)


usage = Usage()


class BudgetExceeded(RuntimeError):
    """Raised when a run would exceed its spend cap. Stage 27's circuit breaker."""


# --------------------------------------------------------------------------- #
# cache — Stage 4. The version in the key is the whole point.
# --------------------------------------------------------------------------- #
_cache: dict[str, str] = {}


def cache_key(prompt: str, *, model: str, temperature: float, system: str | None) -> str:
    payload = json.dumps(
        {"p": prompt, "s": system, "m": model, "t": temperature,
         "v": settings.prompt_version},           # ← omit this and you serve stale answers
        sort_keys=True,
    )
    return hashlib.sha256(payload.encode()).hexdigest()


# --------------------------------------------------------------------------- #
# providers
# --------------------------------------------------------------------------- #
class OfflineProvider:
    """Deterministic fake model.

    Not a mock that returns a fixed string — it inspects the prompt and produces
    a plausibly-shaped response, including honouring the escape hatches. That
    means the grounding checks, repair loop and eval harness all exercise real
    code paths offline.
    """

    name = "offline"

    def complete(self, prompt: str, system: str | None, max_tokens: int) -> tuple[str, int, int]:
        text = self._respond(prompt, system or "")
        # rough token estimate; good enough for the cost-accounting code path
        return text, len(prompt) // 4, len(text) // 4

    def _respond(self, prompt: str, system: str) -> str:
        p = prompt.lower()

        # Agent loop (Stage 27) — drive a realistic search → lookup → write
        # sequence so the approval gate is actually exercised offline.
        if "TOOL: <tool_name>" in system:
            return self._agent_reply(prompt)

        # Honour the "no answer available" escape hatch (Stage 13)
        if "sources:" in p or "<sources>" in p:
            # Only the retrieved text counts as source material. The wrapper's
            # own boilerplate must not — quoting from it would look grounded to
            # a careless check and would fail the real one.
            inner = re.search(r"<untrusted_content>(.*?)</untrusted_content>", prompt, re.S)
            sources = inner.group(1) if inner else prompt.split("SOURCES:", 1)[-1]
            question = _last_line_after(prompt, "QUESTION:")
            keywords = [w for w in re.findall(r"[a-z]{5,}", question.lower())][:4]
            # Majority rule, not any() — one incidental word match is not coverage.
            if keywords:
                hits = sum(1 for k in keywords if k in sources.lower())
                if hits / len(keywords) < 0.5:
                    return f"{NOT_IN_SOURCES} — the provided sources do not cover this."
            quoted = _best_sentence(sources, question)
            return (f'Based on the sources: "{quoted}" [1]\n'
                    f"This addresses the question directly.")

        # Cascade escape hatch (Stage 17)
        if "insufficient" in system.lower() and "judgement" in p:
            return f"{INSUFFICIENT}: requires clinical judgement."

        # Structured extraction (Stage 15) — return schema-shaped JSON
        if "json" in p or "schema" in p:
            return json.dumps({
                "medications": [
                    {"name": "ramipril", "dose": "5mg OD", "status": "current",
                     "source_quote": "Continue ramipril 5mg OD"},
                ],
                "note_contains_medications": True,
            })

        # Classification (Stage 16) — including the UNCLEAR escape hatch
        if "classify" in p or "urgency" in p:
            if "chest pain" in p and ("radiat" in p or "sweat" in p):
                return "EMERGENCY"
            if "fever" in p or "infection" in p:
                return "URGENT"
            if "unwell" in p and len(p) < 400:
                return "UNCLEAR"
            return "ROUTINE"

        # Verification (Stage 16)
        if "supported" in p and "claim" in p:
            return "SUPPORTED\n\"the cited sentence\""

        return "This is an offline response. Set ANTHROPIC_API_KEY for a real model."

    def _agent_reply(self, transcript: str) -> str:
        """The transcript is the state. Decide the next step from what has
        already been done — the same way a real model does."""
        pid = re.search(r"\bp-\d{3,6}\b", transcript)
        pid = pid.group(0) if pid else "p-001"

        if "TOOL: search_guidelines" not in transcript:
            return 'TOOL: search_guidelines {"query": "metformin renal impairment dosing eGFR"}'
        if "TOOL: get_patient_summary" not in transcript:
            return 'TOOL: get_patient_summary {"patient_id": "%s"}' % pid
        if "TOOL: draft_outreach_note" not in transcript:
            return ('TOOL: draft_outreach_note {"patient_id": "%s", '
                    '"reason": "renal function review before next metformin dose", '
                    '"urgency": "within_48h"}' % pid)
        return ("ANSWER: The guideline states metformin may be continued at a reduced "
                "dose when eGFR is between 30 and 45 [1]. This patient's recent eGFR "
                "is below that review threshold, so a renal review is indicated. A "
                "draft outreach note is awaiting nurse approval.")


class AnthropicProvider:
    """Real provider. Only imported when a key is present."""

    def __init__(self, api_key: str):
        try:
            from anthropic import Anthropic
        except ImportError as e:                      # clear message, not a traceback
            raise RuntimeError(
                "ANTHROPIC_API_KEY is set but the anthropic package isn't installed.\n"
                "Run:  pip install -e '.[live]'   — or unset the key to run offline."
            ) from e
        self._client = Anthropic(api_key=api_key, timeout=30.0)

    def complete(self, prompt: str, system: str | None, max_tokens: int,
                 model: str = "", temperature: float = 0.0) -> tuple[str, int, int]:
        kwargs = dict(model=model, max_tokens=max_tokens, temperature=temperature,
                      messages=[{"role": "user", "content": prompt}])
        if system:
            kwargs["system"] = system
        r = self._client.messages.create(**kwargs)
        return r.content[0].text, r.usage.input_tokens, r.usage.output_tokens


_provider = None


def provider():
    global _provider
    if _provider is None:
        _provider = OfflineProvider() if settings.offline else AnthropicProvider(settings.api_key)
        if settings.offline:
            log.info("running OFFLINE — deterministic fake provider "
                     "(set ANTHROPIC_API_KEY for a real model)")
    return _provider


# --------------------------------------------------------------------------- #
# the public interface
# --------------------------------------------------------------------------- #
def ask(prompt: str, *, system: str | None = None, model: str | None = None,
        temperature: float = 0.0, max_tokens: int = 1000, step: str = "ask",
        use_cache: bool = True, retries: int = 3,
        budget_usd: float | None = None) -> str:
    """Send one prompt, return the text.

    step        — labels the call for per-step cost attribution (Stage 31)
    budget_usd  — raises BudgetExceeded rather than silently overspending
    """
    model = model or (settings.model_cheap if settings.offline else settings.model_strong)

    if budget_usd is not None and usage.usd >= budget_usd:
        raise BudgetExceeded(f"spend cap ${budget_usd:.2f} reached (spent ${usage.usd:.4f})")

    key = cache_key(prompt, model=model, temperature=temperature, system=system)
    if use_cache and key in _cache:
        usage.cache_hits += 1
        return _cache[key]

    last_error: Exception | None = None
    for attempt in range(retries):
        try:
            p = provider()
            if isinstance(p, OfflineProvider):
                text, tin, tout = p.complete(prompt, system, max_tokens)
                model_used = "offline"
            else:
                text, tin, tout = p.complete(prompt, system, max_tokens,
                                             model=model, temperature=temperature)
                model_used = model

            cost = usage.record(step, model_used, tin, tout)
            log.debug("%s %s $%.5f (%d in / %d out)", step, model_used, cost, tin, tout)
            if use_cache:
                _cache[key] = text
            return text

        except Exception as e:                        # noqa: BLE001 — retry transient failures
            last_error = e
            if attempt == retries - 1 or not _retryable(e):
                break
            # full jitter — without it, concurrent workers stay synchronised (Stage 4)
            wait = random.uniform(0, min(8.0, 1.0 * 2 ** attempt))
            log.warning("call failed (%s), retrying in %.1fs", type(e).__name__, wait)
            time.sleep(wait)

    raise RuntimeError(f"LLM call failed after {retries} attempts: {last_error}") from last_error


def cascade(prompt: str, *, system: str | None = None, step: str = "cascade",
            **kw) -> tuple[str, bool]:
    """Cheap model first; escalate only when it declines. Stage 17.

    Returns (answer, escalated). Track the escalation rate: the cascade stops
    saving anything once

        escalation_rate > 1 - (cheap_price / strong_price)

    because every escalated request pays for both calls. With the PRICES above
    that ratio is 3x, so break-even is ~67% — NOT a fixed rule of thumb. Work it
    out for your own two models; a 1.5x ratio breaks even at 33%.
    """
    answer = ask(prompt, system=system, model=settings.model_cheap,
                 step=f"{step}:cheap", **kw)
    if not answer.strip().startswith(INSUFFICIENT):
        return answer, False

    answer = ask(prompt, system=system, model=settings.model_strong,
                 step=f"{step}:strong", **kw)
    return answer, True


def reset_usage() -> None:
    """Test helper — clears counters and cache."""
    global usage
    usage = Usage()
    _cache.clear()


# --------------------------------------------------------------------------- #
def _best_sentence(text: str, question: str) -> str:
    """Pick the sentence that best answers the question, not merely the first
    one. A model that always quoted the opening line would score well on
    retrieval and badly on usefulness — and the eval should be able to tell
    those apart."""
    cleaned = " ".join(text.split())
    sentences = re.findall(r"[A-Z][^.]{15,180}\.", cleaned)
    if not sentences:
        return cleaned[:160]
    q_terms = {w for w in re.findall(r"[a-z0-9]{4,}", question.lower())}
    if not q_terms:
        return sentences[0]

    def overlap(s: str) -> float:
        terms = set(re.findall(r"[a-z0-9]{4,}", s.lower()))
        return len(q_terms & terms) / len(q_terms)

    return max(sentences, key=overlap)


def _last_line_after(text: str, marker: str) -> str:
    if marker not in text:
        return text[-200:]
    return text.split(marker, 1)[1].strip().splitlines()[0] if text.split(marker, 1)[1].strip() else ""
