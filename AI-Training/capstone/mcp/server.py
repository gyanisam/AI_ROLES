"""CareAssist MCP server — Stage 49.

Exposes the guideline corpus and the grounding checker over the Model Context
Protocol, so any MCP client can use them without importing this package.

    pip install -e '.[mcp]'
    claude mcp add --transport stdio careassist -- python mcp/server.py

Design notes worth reading before copying this:

* `search_guidelines` is a TOOL — the model decides when and with what query.
* The prompt registry is a RESOURCE — read-only, no side effects, and a client
  will often want it as context. Making the model call a tool for it would
  cost a turn and an approval prompt for nothing.
* Every docstring here is production prompt text, not documentation. The SDK
  derives the tool description the model reads from it.
* Nothing writes to stdout. On a stdio transport stdout is the JSON-RPC
  channel and a single print() corrupts the stream.
"""
from __future__ import annotations

import logging
import sys

# stderr, always. This is the single most common way to break a stdio server.
logging.basicConfig(level=logging.INFO, stream=sys.stderr,
                    format="%(levelname)s %(name)s %(message)s")
log = logging.getLogger("careassist.mcp")

try:
    from mcp.server import MCPServer
except ImportError:                                   # clear message, not a traceback
    raise SystemExit(
        "The MCP SDK isn't installed.\n"
        "  pip install -e '.[mcp]'    (needs MCP Python SDK 2.0 or higher)\n"
        "Note the import path changed at 2.0 — older tutorials show the old one."
    )

from careassist.agents.tools import Session
from careassist.guardrails.output import verify_quotes
from careassist.prompts import registry
from careassist.retrieval.hybrid import retrieve
from careassist.runtime import get_store

mcp = MCPServer("careassist")

# The server runs with one identity. It is NOT a general-purpose proxy to the
# corpus: an MCP client cannot ask it to widen its own permissions, because the
# groups come from here rather than from a tool argument. Same rule as
# agents/tools.py — authorisation is enforced against the session, never
# against what the caller supplied.
SESSION = Session(user_id="mcp", org_id="org-1", groups=["clinical"],
                  request_id="mcp-server")


# --------------------------------------------------------------------------- #
# tools — model-controlled, may have side effects
# --------------------------------------------------------------------------- #
@mcp.tool()
async def search_guidelines(query: str, max_results: int = 3) -> str:
    """Search clinical guidelines by topic.

    Use when you need current clinical guidance on a condition, medication or
    treatment. Returns up to max_results excerpts, each with its source and
    effective date so you can cite it and judge how current it is.

    Returns "no relevant guidance found" when nothing matches. In that case say
    so rather than answering from your own knowledge — the corpus is the only
    authority here.

    Do not use this for patient-specific facts; it searches guidance, not records.

    Args:
        query: Clinical topic, e.g. 'metformin renal dosing'
        max_results: How many excerpts to return, 1 to 5
    """
    k = max(1, min(max_results, 5))
    hits = retrieve(get_store(), query, user_groups=SESSION.groups, final_k=k)
    log.info("search_guidelines %r -> %d hits", query, len(hits))

    if not hits:
        return "no relevant guidance found"

    return "\n\n---\n\n".join(
        f"[{c.source_uri or c.doc_id} · effective {c.effective_date or 'undated'}]\n{c.text}"
        for c in hits
    )


@mcp.tool()
async def check_grounding(answer: str, sources: str) -> str:
    """Check whether every quoted span in an answer appears in its sources.

    Use before presenting any answer that quotes source material, and whenever
    you are asked to verify a claim against a document. This is a deterministic
    string check, not a judgement — it catches invented quotes, which is the
    highest-risk kind of hallucination and the cheapest to detect.

    Returns "grounded" or a list of the quoted spans that could not be found.
    A pass does not mean the answer is correct, only that its quotes are real.

    Args:
        answer: The answer text, with quoted spans in double quotes
        sources: The source text the answer should be grounded in
    """
    unsupported = verify_quotes(answer, sources)
    if not unsupported:
        return "grounded — every quoted span appears in the sources"

    log.warning("ungrounded quotes: %d", len(unsupported))
    return "NOT GROUNDED. These quoted spans do not appear in the sources:\n" + "\n".join(
        f"  - {q}" for q in unsupported
    )


# --------------------------------------------------------------------------- #
# resources — application-controlled, read-only
# --------------------------------------------------------------------------- #
@mcp.resource("careassist://prompts/{name}")
async def prompt_template(name: str) -> str:
    """A versioned CareAssist prompt template.

    Read-only, so it is a resource rather than a tool: a client that wants to
    inspect or reuse a prompt shouldn't have to spend a model turn asking.
    """
    template, version_id = registry.load(name)
    return f"# {version_id}\n\n{template}"


@mcp.resource("careassist://prompts")
async def prompt_index() -> str:
    """Every prompt in the registry, with its versions."""
    return "\n".join(f"{name}@{version}" for name, version in registry.all_versions())


if __name__ == "__main__":
    log.info("careassist MCP server starting on stdio")
    mcp.run(transport="stdio")
