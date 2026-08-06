from careassist.retrieval.chunker import chunk_document, split_on_headings
from careassist.retrieval.embeddings import cosine, embed
from careassist.retrieval.hybrid import reciprocal_rank_fusion, retrieve
from careassist.retrieval.store import ChunkStore
from careassist.runtime import get_store

DOC = """# Title

## Section A
Alpha text about metformin dosing in renal impairment.

## Section B
Beta text about asthma and beta-blockers.
"""


def test_chunks_carry_their_heading_path():
    chunks = chunk_document(DOC, "d1", source_uri="d1.md")
    assert chunks
    assert any("Section A" in c.heading_path for c in chunks)
    # the heading is prefixed into the text so the embedding sees the context
    assert any(c.text.startswith("[") for c in chunks)


def test_headings_split_cleanly():
    assert len(split_on_headings(DOC)) >= 2


def test_metadata_propagates_to_every_chunk():
    chunks = chunk_document(DOC, "d1", acl_groups=["clinical"], effective_date="2026-01-01")
    assert all(c.acl_groups == ["clinical"] for c in chunks)
    assert all(c.effective_date == "2026-01-01" for c in chunks)


def test_embeddings_are_deterministic_and_normalised():
    a, b = embed("metformin"), embed("metformin")
    assert a == b
    assert abs(cosine(a, b) - 1.0) < 1e-9
    assert cosine(embed("metformin"), embed("aircraft carrier")) < 0.9


def test_rrf_rewards_agreement():
    """A document both rankers like should beat one only the first ranker
    ranked top. That is the whole reason to fuse."""
    order = reciprocal_rank_fusion([["a", "b", "c"], ["b", "a", "d"]])
    assert order[0] in ("a", "b")
    assert set(order[:2]) == {"a", "b"}


def test_bm25_finds_exact_terms_embeddings_blur():
    store = get_store()
    scoped = store.scoped(user_groups=["clinical"])
    hits = store.bm25("eGFR 30", scoped)
    assert hits and "eGFR" in hits[0][0].text


def test_retrieval_returns_relevant_guidance():
    hits = retrieve(get_store(), "metformin renal dosing", user_groups=["clinical"], final_k=3)
    assert hits
    assert any("Metformin" in c.text for c in hits)


def test_empty_store_returns_nothing_rather_than_crashing():
    assert retrieve(ChunkStore(), "anything", user_groups=["clinical"]) == []
