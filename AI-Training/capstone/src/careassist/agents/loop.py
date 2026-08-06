"""The agent loop — Stage 27, written out rather than imported from a framework.

Frameworks add convenience, not magic. The parts that matter are the caps, the
error handling, the truncation and the trace — and none of those are automatic.
"""
from __future__ import annotations

import json
import logging
from dataclasses import dataclass, field

from ..config import settings
from ..llm import BudgetExceeded, ask, usage
from ..prompts.registry import render
from .tools import TOOLS, ApprovalRequired, Session, Tool, execute

log = logging.getLogger(__name__)

# The system prompt lives in prompts/agent_system/v1.md like every other prompt.
# It was an inline string here until verify.py pointed out that the one prompt
# steering the whole agent was the one prompt with no version id in the trace.
PROMPT = "agent_system"


@dataclass
class AgentRun:
    goal: str
    steps: list[dict] = field(default_factory=list)
    answer: str | None = None
    stopped_because: str = "running"
    cost_usd: float = 0.0
    pending_approval: dict | None = None
    prompt_version: str = ""       # e.g. 'agent_system@v1' — goes into the trace

    @property
    def completed(self) -> bool:
        return self.stopped_because == "completed"


def _repetition(steps: list[dict], window: int = 3) -> bool:
    """Same tool, same arguments, N times running = it's stuck."""
    calls = [(s.get("tool"), json.dumps(s.get("args"), sort_keys=True))
             for s in steps if s.get("tool")]
    return len(calls) >= window and len(set(calls[-window:])) == 1


def _parse(reply: str) -> tuple[str, str | None, dict]:
    line = reply.strip().splitlines()[0] if reply.strip() else ""
    if line.startswith("TOOL:"):
        rest = line[5:].strip()
        name, _, raw = rest.partition(" ")
        try:
            args = json.loads(raw) if raw.strip() else {}
        except json.JSONDecodeError:
            args = {}
        return "tool", name.strip(), args
    if reply.strip().startswith("ANSWER:"):
        return "answer", None, {"text": reply.split("ANSWER:", 1)[1].strip()}
    return "answer", None, {"text": reply.strip()}


def run_agent(goal: str, session: Session, *, tools: dict[str, Tool] | None = None,
              max_steps: int | None = None, max_usd: float | None = None) -> AgentRun:
    """Plan → act → observe, until done or a limit is hit.

    The limits are not optional. An agent that can't tell it's finished will
    loop until something stops it.
    """
    registry = tools or TOOLS
    max_steps = max_steps or settings.max_agent_steps
    max_usd = max_usd if max_usd is not None else settings.max_usd_per_run
    start_spend = usage.usd

    run = AgentRun(goal=goal)
    tool_desc = "\n".join(f"- {t.name}: {t.description}" for t in registry.values())
    transcript = f"GOAL: {goal}\n"

    for step in range(max_steps):
        if usage.usd - start_spend >= max_usd:
            run.stopped_because = "cost_cap"
            break
        if _repetition(run.steps):
            run.stopped_because = "repetition_detected"
            break

        try:
            system, run.prompt_version = render(PROMPT, tools=tool_desc)
            reply = ask(transcript, system=system,
                        step="agent", max_tokens=800, use_cache=False,
                        budget_usd=start_spend + max_usd)
        except BudgetExceeded:
            run.stopped_because = "cost_cap"
            break

        kind, name, args = _parse(reply)

        if kind == "answer":
            run.answer = args["text"]
            run.stopped_because = "completed"
            run.steps.append({"step": step, "type": "answer"})
            break

        try:
            result = execute(name, args, session, registry)
            ok = True
        except ApprovalRequired as e:
            run.pending_approval = {"tool": e.tool, "args": e.tool_args}
            run.stopped_because = "awaiting_approval"
            run.steps.append({"step": step, "tool": e.tool, "args": e.tool_args,
                              "result": "awaiting human approval"})
            break
        except Exception as e:                      # noqa: BLE001
            # Errors go BACK to the model, not up the stack. Self-correction is
            # the point of the loop.
            result, ok = {"error": str(e)}, False

        preview = str(result)[:300]
        run.steps.append({"step": step, "tool": name, "args": args,
                          "ok": ok, "result": preview})
        transcript += f"\nTOOL: {name} {json.dumps(args)}\nRESULT: {preview}\n"
    else:
        run.stopped_because = "max_steps"

    run.cost_usd = round(usage.usd - start_spend, 6)
    return run
