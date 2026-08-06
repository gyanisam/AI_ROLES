"""Output guardrail — Stage 30.

Four actions, not two. Redact lets a mostly-good answer through safely;
escalate routes to a human rather than throwing the work away. Proportionate
guardrails don't get switched off.
"""
from __future__ import annotations

import logging
import re
from dataclasses import dataclass, field
from enum import Enum

from .redact import detect_identifiers, redact

log = logging.getLogger(__name__)

QUOTE = re.compile(r'"([^"]{10,})"')

# The system supports clinical decisions; it never makes them.
PROHIBITED_SCOPE = [
    re.compile(r"\byou should (take|administer|prescribe|give)\b", re.I),
    re.compile(r"\bI recommend (a )?(dose|dosage) of\b", re.I),
    re.compile(r"\badminister \d+\s*(mg|ml|mcg|units)\b", re.I),
]


class Action(str, Enum):
    ALLOW = "allow"
    REDACT = "redact"
    BLOCK = "block"
    ESCALATE = "escalate"


@dataclass
class GuardResult:
    action: Action
    text: str
    reasons: list[str] = field(default_factory=list)
    unsupported_quotes: list[str] = field(default_factory=list)

    @property
    def blocked(self) -> bool:
        return self.action in (Action.BLOCK, Action.ESCALATE)


def _normalise(s: str) -> str:
    return re.sub(r"\s+", " ", s).strip().lower()


def verify_quotes(answer: str, sources_text: str) -> list[str]:
    """Every quoted span must appear in the retrieved text.

    A schema-valid answer can still contain an invented quote — this is the
    cheapest hallucination check available, and it needs no model call.
    """
    corpus = _normalise(sources_text)
    return [q for q in QUOTE.findall(answer) if _normalise(q) not in corpus]


def check_output(answer: str, sources_text: str, *, may_see_phi: bool = False,
                 request_id: str = "-") -> GuardResult:
    reasons: list[str] = []
    action = Action.ALLOW
    text = answer

    unsupported = verify_quotes(answer, sources_text)
    if unsupported:
        reasons.append("unsupported_quote")
        action = Action.ESCALATE

    leaked = detect_identifiers(answer)
    if leaked and not may_see_phi:
        reasons.append("phi_in_output:" + ",".join(leaked))
        text = redact(answer).text
        if action is Action.ALLOW:
            action = Action.REDACT

    if any(p.search(answer) for p in PROHIBITED_SCOPE):
        reasons.append("out_of_scope_clinical_direction")
        action = Action.BLOCK

    if reasons:
        log.warning("guardrail %s %s reasons=%s", request_id, action.value, reasons)

    return GuardResult(action, text, reasons, unsupported)
