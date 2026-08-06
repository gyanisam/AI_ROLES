"""PHI redaction — Stage 30.

IMPORTANT, and stated in the code because it matters: this reduces exposure.
It is NOT formal de-identification. Regex catches structured identifiers; it
misses names, unusual formats, and quasi-identifiers that re-identify in
combination ("the 34-year-old cardiac transplant patient in ward 3").

The primary controls are contractual and architectural — an agreement covering
the data and a boundary it doesn't cross. See Stage 38.
"""
from __future__ import annotations

import re
from dataclasses import dataclass, field

PATTERNS: dict[str, re.Pattern] = {
    "NHS_NUMBER": re.compile(r"\b\d{3}[ -]?\d{3}[ -]?\d{4}\b"),
    "MRN": re.compile(r"\bMRN[:\s]*([A-Z0-9]{6,10})\b", re.I),
    "EMAIL": re.compile(r"\b[\w.+-]+@[\w-]+\.[\w.]+\b"),
    "PHONE": re.compile(r"\b(?:0\d{4}|\+44\s?\d{4})\s?\d{6}\b"),
    "POSTCODE": re.compile(r"\b[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}\b"),
    "DOB": re.compile(r"\b\d{1,2}[/-]\d{1,2}[/-](?:19|20)\d{2}\b"),
    "PATIENT_ID": re.compile(r"\bp-\d{3,6}\b", re.I),
}


@dataclass
class Redaction:
    text: str
    mapping: dict[str, str] = field(default_factory=dict)   # kept LOCAL only
    counts: dict[str, int] = field(default_factory=dict)

    @property
    def found_any(self) -> bool:
        return bool(self.mapping)


def redact(text: str) -> Redaction:
    """Replace identifiers with stable placeholders, so the model can still
    reason about entities ('[PATIENT_ID_1] was admitted') and we can restore
    locally for an authorised user."""
    mapping: dict[str, str] = {}
    counts: dict[str, int] = {}
    out = text

    for label, pattern in PATTERNS.items():
        found = []
        for m in pattern.finditer(text):
            value = m.group(1) if m.groups() else m.group(0)
            if value not in found:
                found.append(value)
        for value in found:
            counts[label] = counts.get(label, 0) + 1
            token = f"[{label}_{counts[label]}]"
            mapping[token] = value
            out = out.replace(value, token)

    return Redaction(out, mapping, counts)


def restore(text: str, mapping: dict[str, str]) -> str:
    for token, value in mapping.items():
        text = text.replace(token, value)
    return text


def detect_identifiers(text: str) -> list[str]:
    """Which identifier types appear? Used by the output guardrail."""
    return [label for label, p in PATTERNS.items() if p.search(text)]
