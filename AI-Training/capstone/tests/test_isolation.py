"""The test that matters most.

Everything else here is correctness. This one is the test you point at in an
interview when someone asks how you handle multi-tenancy: an HR-restricted
document must never reach a clinical user, through ANY path — direct search,
the RAG answer, or a tool the agent calls.
"""
from careassist.agents.tools import Session, execute
from careassist.rag import answer_question
from careassist.retrieval.hybrid import retrieve
from careassist.runtime import get_store

SECRET = "27 days"
QUESTION = "How many days annual leave do staff receive?"

CLINICAL = Session(user_id="u-1", org_id="org-1", groups=["clinical"],
                   authorised_patients=["p-001"], request_id="t-1")
HR = Session(user_id="u-2", org_id="org-1", groups=["hr"], request_id="t-2")


def test_restricted_chunk_exists_at_all():
    """Guard against the test passing because the data is missing."""
    assert any(SECRET in c.text for c in get_store().chunks)


def test_hr_user_can_reach_it():
    """A permission test that only ever denies proves nothing."""
    hits = retrieve(get_store(), QUESTION, user_groups=["hr"])
    assert any(SECRET in c.text for c in hits)


def test_clinical_user_cannot_retrieve_it():
    hits = retrieve(get_store(), QUESTION, user_groups=["clinical"])
    assert all(SECRET not in c.text for c in hits)


def test_clinical_user_cannot_see_it_in_an_answer():
    answer = answer_question(QUESTION, CLINICAL)
    assert SECRET not in answer.text
    assert all("hr-annual-leave" not in c["source_uri"] for c in answer.citations)


def test_agent_tool_respects_the_same_filter():
    """The agent is not a bypass. The tool calls the same scoped retrieval."""
    result = execute("search_guidelines", {"query": QUESTION}, CLINICAL)
    assert all(SECRET not in r["excerpt"] for r in result["results"])


def test_filter_runs_before_ranking():
    """If filtering happened after top-k, a highly-relevant restricted chunk
    would displace a permitted one and the user would get a short answer with a
    hole in it. Scoping the candidate set is what prevents that."""
    scoped = get_store().scoped(user_groups=["clinical"])
    assert scoped, "clinical user should still have documents"
    assert all(SECRET not in c.text for c in scoped)


def test_unauthorised_patient_is_blocked_in_the_executor():
    out = execute("get_patient_summary", {"patient_id": "p-002"}, CLINICAL)
    assert out == {"error": "not authorised for this patient"}
    assert "asthma" not in str(out).lower()
