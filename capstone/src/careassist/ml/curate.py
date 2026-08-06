"""Fine-tuning dataset curation — Stage 82 (t14).

The capstone does NOT fine-tune a model: that needs a GPU, an API budget and
a non-offline pipeline, all of which violate the project's constraints. What
it does instead is the part that actually decides whether fine-tuning would
work — dataset discipline — because a fine-tune is only ever as good as the
examples curated for it, and curation is where the real skill (and most of
the failures) live.

This builds a supervised example set from the guideline corpus, applies the
quality filters that matter, deduplicates, and produces a GROUPED train/eval
split so no document straddles both sides (the fine-tuning analogue of the
leakage trap from Stage 58). Output is a JSONL of `{messages}` examples in the
shape a chat fine-tune expects — inspectable, testable, offline.
"""
from __future__ import annotations

import hashlib
import json
import re
from dataclasses import dataclass, field


@dataclass
class Example:
    prompt: str
    completion: str
    doc_id: str          # the group key — an example never crosses the split
    def key(self) -> str:
        norm = re.sub(r"\s+", " ", (self.prompt + self.completion).lower()).strip()
        return hashlib.sha1(norm.encode()).hexdigest()[:12]


@dataclass
class CurationReport:
    built: int = 0
    dropped_short: int = 0
    dropped_dupe: int = 0
    dropped_pii: int = 0
    train: int = 0
    eval: int = 0
    notes: list[str] = field(default_factory=list)

    def render(self) -> str:
        return "\n".join([
            f"  candidates     {self.built}",
            f"  dropped short  {self.dropped_short}   (too little signal to learn from)",
            f"  dropped dupe   {self.dropped_dupe}   (near-identical — inflates apparent size, teaches nothing)",
            f"  dropped PII    {self.dropped_pii}   (never fine-tune on identifiable data)",
            f"  train / eval   {self.train} / {self.eval}   (grouped by doc — no document in both)",
            *[f"  note           {n}" for n in self.notes],
        ])


MIN_COMPLETION_CHARS = 40
PII = [re.compile(r"\b\d{3}\s?\d{3}\s?\d{4}\b"),          # NHS-number-ish
       re.compile(r"\bp-\d{3,}\b"),                        # patient id
       re.compile(r"[\w.]+@[\w.]+")]                       # email


def build_examples(guidelines: list[dict]) -> list[Example]:
    """Turn each guideline into a Q/A example. In reality these would be
    human-written or distilled; here they're derived deterministically so the
    pipeline is what's under test, not the labels."""
    out = []
    for g in guidelines:
        text = g["text"].strip()
        title = text.split(".")[0][:80]
        out.append(Example(
            prompt=f"Summarise the guidance: {title}",
            completion=text,
            doc_id=g["doc_id"]))
        # a second, shorter example per doc, so dedup and grouping have work to do
        first_sentence = text.split(".")[0].strip()
        out.append(Example(
            prompt=f"In one line, what does {g['doc_id']} cover?",
            completion=first_sentence + ".",
            doc_id=g["doc_id"]))
    return out


def curate(guidelines: list[dict], *, eval_fraction: float = 0.34) -> tuple[list[dict], list[dict], CurationReport]:
    rep = CurationReport()
    raw = build_examples(guidelines)
    rep.built = len(raw)

    seen: set[str] = set()
    clean: list[Example] = []
    for ex in raw:
        if len(ex.completion) < MIN_COMPLETION_CHARS:
            rep.dropped_short += 1
            continue
        if any(p.search(ex.prompt + ex.completion) for p in PII):
            rep.dropped_pii += 1
            continue
        k = ex.key()
        if k in seen:
            rep.dropped_dupe += 1
            continue
        seen.add(k)
        clean.append(ex)

    # Grouped split: whole documents go to eval, never individual examples,
    # so the model can't be scored on a doc it trained on.
    doc_ids = sorted({ex.doc_id for ex in clean})
    n_eval_docs = max(1, round(len(doc_ids) * eval_fraction))
    eval_docs = set(doc_ids[:n_eval_docs])
    rep.notes.append(f"eval documents: {sorted(eval_docs)}")

    def as_chat(ex: Example) -> dict:
        return {"messages": [
            {"role": "user", "content": ex.prompt},
            {"role": "assistant", "content": ex.completion}]}

    train = [as_chat(e) for e in clean if e.doc_id not in eval_docs]
    ev = [as_chat(e) for e in clean if e.doc_id in eval_docs]
    rep.train, rep.eval = len(train), len(ev)
    return train, ev, rep


def write_jsonl(rows: list[dict], path) -> None:
    from pathlib import Path
    Path(path).write_text("\n".join(json.dumps(r, ensure_ascii=False) for r in rows) + "\n")
