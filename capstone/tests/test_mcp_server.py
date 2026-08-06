"""MCP server tests — Stage 49.

The SDK is an optional extra, so these tests exercise the logic the server
wraps and assert the contract the server depends on. That way the suite still
runs offline with the core dependencies, and a change that would break the
server is caught here rather than at connect time.
"""
import re
from pathlib import Path

import pytest

SERVER = Path(__file__).resolve().parents[1] / "mcp" / "server.py"


@pytest.fixture(scope="module")
def source() -> str:
    return SERVER.read_text()


def test_server_file_exists(source):
    assert "MCPServer" in source


def test_no_print_to_stdout(source):
    """The single most common way to break a stdio server: stdout is the
    JSON-RPC channel, so any write to it corrupts the message stream."""
    offenders = [ln.strip() for ln in source.splitlines()
                 if re.match(r"^\s*print\(", ln)]
    assert not offenders, f"print() in a stdio server: {offenders}"


def test_logging_is_configured_to_stderr(source):
    assert "stream=sys.stderr" in source


def test_uses_the_2_0_import_path(source):
    """Pre-2.0 tutorials show a different path; pinning this catches a silent
    downgrade of the optional extra."""
    assert "from mcp.server import MCPServer" in source


def test_every_tool_has_a_substantial_docstring(source):
    """The docstring IS the tool description the model reads — it is prompt
    text, not documentation."""
    tools = re.findall(r'@mcp\.tool\(\)\s*\nasync def (\w+)\([^)]*\)[^:]*:\s*\n\s*"""(.*?)"""',
                       source, re.S)
    assert tools, "no tools found — did the decorator change?"
    for name, doc in tools:
        assert len(doc.split()) > 30, f"{name} has a thin description"
        assert "Args:" in doc, f"{name} documents no arguments"


def test_tool_descriptions_say_what_an_empty_result_means(source):
    """Otherwise the model treats 'no results' as a glitch and either retries
    or answers from its own knowledge."""
    assert "no relevant guidance found" in source


def test_session_is_fixed_in_the_server_not_taken_from_arguments(source):
    """Authorisation is enforced against the server's own session. A client
    must not be able to widen its groups by passing an argument."""
    assert "SESSION = Session(" in source
    assert "user_groups=SESSION.groups" in source
    # no tool should accept a groups/user parameter
    signatures = re.findall(r"async def \w+\(([^)]*)\)", source)
    for sig in signatures:
        assert "groups" not in sig, f"tool takes groups as an argument: {sig}"
        assert "user_id" not in sig, f"tool takes user_id as an argument: {sig}"


# ---- the logic the tools wrap, tested directly ----
def test_search_logic_returns_hits_for_a_known_topic():
    from careassist.retrieval.hybrid import retrieve
    from careassist.runtime import get_store
    hits = retrieve(get_store(), "metformin renal dosing",
                    user_groups=["clinical"], final_k=3)
    assert hits and any("Metformin" in c.text for c in hits)


def test_search_logic_respects_acls():
    """The server exposes the clinical corpus; the HR document must not leak
    through it any more than through the RAG path."""
    from careassist.retrieval.hybrid import retrieve
    from careassist.runtime import get_store
    hits = retrieve(get_store(), "annual leave entitlement",
                    user_groups=["clinical"], final_k=5)
    assert all("27 days" not in c.text for c in hits)


def test_grounding_check_logic():
    from careassist.guardrails.output import verify_quotes
    sources = "Metformin may be continued at a reduced dose when eGFR is 30-45."
    assert verify_quotes('It says "Metformin may be continued at a reduced dose"', sources) == []
    assert verify_quotes('It says "Metformin is always safe in renal failure"', sources)


def test_prompt_resource_logic():
    from careassist.prompts import registry
    template, version_id = registry.load("rag_answer")
    assert version_id == "rag_answer@v1"
    assert template.strip()
    assert registry.all_versions()
