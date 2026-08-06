"""The RAG answer path — Stages 25, 30 combined.

Filter → hybrid search → re-rank → grounded generation → verify → guardrail.
This is what the API endpoint in Stage 33 wraps.
"""
from __future__ import annotations

import logging

from .guardrails.injection import looks_like_injection, wrap_untrusted
from .guardrails.output import Action, check_output
from .guardrails.redact import redact
from .llm import NOT_IN_SOURCES, ask, usage
from .models import Answer
from .prompts import registry
from .retrieval.hybrid import retrieve
from .runtime import get_store
from .agents.tools import Session

log = logging.getLogger(__name__)


def format_sources(chunks) -> str:
    """Give the model what it needs to reason about currency and conflict."""
    out = []
    for i, c in enumerate(chunks, 1):
        header = f"[{i}] {c.source_uri or c.doc_id}"
        if c.effective_date:
            header += f" (effective {c.effective_date})"
        out.append(f"{header}\n{c.text}\n")
    return "\n".join(out)


def answer_question(question: str, session: Session, *, final_k: int = 4) -> Answer:
    start = usage.usd

    # Gate 1 — input
    red = redact(question)
    if hits := looks_like_injection(red.text):
        log.warning("input injection screen matched: %s", hits)
        return Answer(text="This request could not be processed.", cost_usd=0.0)

    # Retrieval — ACL filtered before ranking
    chunks = retrieve(get_store(), red.text, user_groups=session.groups, final_k=final_k)
    if not chunks:
        return Answer(text=f"{NOT_IN_SOURCES} — no accessible sources match this question.",
                      used_escape_hatch=True, cost_usd=round(usage.usd - start, 6))

    sources_text = format_sources(chunks)

    # Gate 2 — untrusted content is labelled as data
    prompt, version = registry.render(
        "rag_answer", sources=wrap_untrusted(sources_text), question=red.text
    )
    raw = ask(prompt, step="rag:generate", max_tokens=800)

    # Gate 3 — output
    guard = check_output(raw, sources_text, may_see_phi=session.may_see_phi,
                         request_id=session.request_id)

    text = guard.text
    if guard.action is Action.BLOCK:
        text = "This answer was withheld pending review."
    elif guard.action is Action.ESCALATE:
        text = ("This response is being reviewed before release "
                f"(ref {session.request_id}).")

    return Answer(
        text=text,
        citations=[c.as_citation(i) for i, c in enumerate(chunks, 1)],
        unsupported_quotes=guard.unsupported_quotes,
        used_escape_hatch=NOT_IN_SOURCES in raw,
        cost_usd=round(usage.usd - start, 6),
    )
