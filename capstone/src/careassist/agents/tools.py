"""Tool definitions and the executor — Stage 27.

The security property that matters: authorisation is enforced HERE, against the
session, never against what the model asked for. Tool arguments are model
output, and model output is influenced by everything in the context including
retrieved documents. Same discipline as parameterised SQL.
"""
from __future__ import annotations

import logging
from collections.abc import Callable
from dataclasses import dataclass, field

log = logging.getLogger(__name__)


@dataclass(frozen=True)
class Session:
    """Who is asking. Carried to every layer — retrieval filters on groups, the
    output guardrail checks may_see_phi, the executor gates on autonomy."""
    user_id: str
    org_id: str
    groups: list[str] = field(default_factory=list)
    authorised_patients: list[str] = field(default_factory=list)
    may_see_phi: bool = False
    autonomy_level: int = 1          # 0 shadow · 1 suggest · 2 approve · 3 auto
    request_id: str = "-"


@dataclass
class Tool:
    name: str
    description: str
    schema: dict
    run: Callable[[dict, Session], dict]
    writes: bool = False
    max_output_chars: int = 2000


class ToolError(RuntimeError):
    pass


class ApprovalRequired(Exception):
    """A write tool was called below the autonomy threshold. Not an error —
    the run pauses and a human decides."""

    def __init__(self, tool: str, args: dict):
        super().__init__(f"approval required for {tool}")
        # NOT self.args — BaseException.args is reserved and coerces a dict to
        # a tuple of its keys, silently losing the values.
        self.tool, self.tool_args = tool, args


# --------------------------------------------------------------------------- #
def _search_guidelines(args: dict, session: Session) -> dict:
    from ..retrieval.hybrid import retrieve
    from ..runtime import get_store

    hits = retrieve(get_store(), args["query"], user_groups=session.groups, final_k=3)
    return {
        "results": [
            {"id": c.id, "excerpt": c.text[:400], "source": c.source_uri,
             "effective_date": c.effective_date}
            for c in hits
        ],
        "note": "no relevant guidance found" if not hits else None,
    }


def _get_patient_summary(args: dict, session: Session) -> dict:
    # AUTHORISATION. Against the session, not against the model's argument.
    pid = args["patient_id"]
    if pid not in session.authorised_patients:
        log.warning("blocked unauthorised patient access: %s by %s", pid, session.user_id)
        return {"error": "not authorised for this patient"}

    from ..runtime import get_patient
    patient = get_patient(pid)
    return patient or {"error": "patient not found — check the ID format p-NNN"}


def _draft_outreach_note(args: dict, session: Session) -> dict:
    return {"draft_id": f"draft-{args['patient_id']}",
            "status": "pending_approval",
            "reason": args["reason"],
            "urgency": args["urgency"],
            "note": "DRAFT ONLY — never sent without nurse approval"}


SEARCH_GUIDELINES = Tool(
    name="search_guidelines",
    description=(
        "Search clinical guidelines by topic. Use when you need current clinical "
        "guidance on a condition or treatment. Returns up to 3 excerpts with "
        "source and effective date. Returns an empty list if nothing relevant is "
        "found — in that case say so rather than answering from your own knowledge."
    ),
    schema={"type": "object",
            "properties": {"query": {"type": "string",
                                     "description": "Clinical topic, e.g. 'metformin renal dosing'"}},
            "required": ["query"]},
    run=_search_guidelines,
)

GET_PATIENT_SUMMARY = Tool(
    name="get_patient_summary",
    description=(
        "Fetch a structured summary for one patient: active problems, current "
        "medications, recent admissions. Use when you need facts about a specific "
        "patient. Returns an error if you are not authorised for that patient."
    ),
    schema={"type": "object",
            "properties": {"patient_id": {"type": "string",
                                          "description": "Internal patient ID, format p-NNN"}},
            "required": ["patient_id"]},
    run=_get_patient_summary,
)

DRAFT_OUTREACH_NOTE = Tool(
    name="draft_outreach_note",
    description=(
        "Draft a follow-up note for a patient. This creates a DRAFT only; it is "
        "never sent. A nurse must review and approve it."
    ),
    schema={"type": "object",
            "properties": {
                "patient_id": {"type": "string"},
                "reason": {"type": "string"},
                "urgency": {"type": "string", "enum": ["routine", "within_48h", "same_day"]},
            },
            "required": ["patient_id", "reason", "urgency"]},
    run=_draft_outreach_note,
    writes=True,          # ← gated
)

TOOLS: dict[str, Tool] = {t.name: t for t in
                          (SEARCH_GUIDELINES, GET_PATIENT_SUMMARY, DRAFT_OUTREACH_NOTE)}


def execute(name: str, args: dict, session: Session,
            tools: dict[str, Tool] | None = None) -> dict:
    """Run a tool. Write tools are gated by autonomy level (Stage 27)."""
    registry = tools or TOOLS
    tool = registry.get(name)
    if tool is None:
        raise ToolError(f"unknown tool: {name}")

    if tool.writes and session.autonomy_level <= 2:
        raise ApprovalRequired(name, args)

    result = tool.run(args, session)

    # Truncate. One tool returning 50,000 rows fills the context and the budget.
    text = str(result)
    if len(text) > tool.max_output_chars:
        result = {"truncated": True, "preview": text[: tool.max_output_chars]}
    return result
