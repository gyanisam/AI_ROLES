"""Data contract for ingested documents — Stage 70 (t11).

A contract turns "the pipeline broke at 2am" into "the producer's change was
rejected at the door with a named reason". It validates what a connector hands
`ingest.sync` BEFORE any cleaning or chunking spends money on it — the point
of a contract is that violations are the producer's bug, not the consumer's
incident.

Deliberately small: required fields, formats, and the two rules that exist
because of real failure modes —
  * a document with NO acl_groups would be visible to every caller, so an
    empty ACL is a violation, not a default (deny by default, Stage 73);
  * an effective_date in the future usually means a producer wrote a local
    timestamp in the wrong timezone, and "current guidance" filters would
    silently hide the document until then.
"""
from __future__ import annotations

import re
from dataclasses import dataclass, field
from datetime import date

from .ingest import SourceDoc

DOC_ID = re.compile(r"^[a-z0-9][a-z0-9._-]{2,63}$")
ISO_DATE = re.compile(r"^\d{4}-\d{2}-\d{2}$")


@dataclass
class Violation:
    doc_id: str
    rule: str
    detail: str

    def __str__(self) -> str:
        return f"{self.doc_id or '<no id>'}: {self.rule} — {self.detail}"


@dataclass
class ContractReport:
    accepted: list[SourceDoc] = field(default_factory=list)
    rejected: list[Violation] = field(default_factory=list)

    @property
    def ok(self) -> bool:
        return not self.rejected

    def render(self) -> str:
        lines = [f"  accepted    {len(self.accepted)}",
                 f"  rejected    {len(self.rejected)}"]
        for v in self.rejected:
            lines.append(f"    ✗ {v}")
        return "\n".join(lines)


def validate(doc: SourceDoc, *, today: date | None = None) -> list[Violation]:
    """All violations for one document. Empty list = contract met."""
    v: list[Violation] = []
    err = lambda rule, detail: v.append(Violation(doc.doc_id, rule, detail))

    if not doc.doc_id or not DOC_ID.match(doc.doc_id):
        err("doc-id", f"must match {DOC_ID.pattern!r}, got {doc.doc_id!r}")
    if not (doc.raw or "").strip():
        err("raw-empty", "no content — a connector handed us an empty body")
    if not doc.source_uri:
        err("source-uri", "missing — answers from this doc could never cite it")

    if doc.effective_date is None:
        err("effective-date", "missing — currency filters would silently exclude it")
    elif not ISO_DATE.match(doc.effective_date):
        err("effective-date", f"not ISO YYYY-MM-DD: {doc.effective_date!r}")
    else:
        try:
            d = date.fromisoformat(doc.effective_date)
            if d > (today or date.today()):
                err("effective-date", f"{doc.effective_date} is in the future — "
                    "usually a producer timezone bug, and the doc would be "
                    "invisible to 'current guidance' filters until then")
        except ValueError:
            err("effective-date", f"not a real date: {doc.effective_date!r}")

    # Deny by default: no ACL means visible to nobody, not to everybody.
    if not doc.acl_groups:
        err("acl-empty", "no acl_groups — an unlabelled document must not "
            "default to world-readable; label it or it stays out")
    return v


def enforce(docs: list[SourceDoc], *, today: date | None = None) -> ContractReport:
    """Split a batch into accepted and rejected. Rejects never reach chunking."""
    report = ContractReport()
    for doc in docs:
        violations = validate(doc, today=today)
        if violations:
            report.rejected.extend(violations)
        else:
            report.accepted.append(doc)
    return report
