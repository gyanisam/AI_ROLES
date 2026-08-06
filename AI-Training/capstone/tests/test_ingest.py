"""Ingestion tests — Stage 50.

The delete case and the boilerplate detector are the two worth having; both
are the kind of bug that never raises an error, it just quietly degrades
answers.
"""
import pytest

from careassist.retrieval.ingest import (
    ExtractionError, SourceDoc, answerability, clean, content_hash,
    extract_text, find_boilerplate, sync,
)
from careassist.retrieval.store import ChunkStore

DOC = """# Metformin

## Renal impairment
Metformin may be continued at a reduced dose when eGFR is 30 to 45.
"""


def docs(*items):
    return [SourceDoc(doc_id=i, raw=t, source_uri=f"{i}.md", acl_groups=["clinical"])
            for i, t in items]


# ---- extraction ----
def test_digital_path_is_used_for_normal_text():
    e = extract_text(DOC)
    assert e.method == "digital"
    assert e.chars_per_page > 50
    assert not e.suspect


def test_scan_is_detected_and_escalated():
    scanned = "\f".join(["  "] * 10)          # ten pages, no text layer
    e = extract_text(scanned, ocr=lambda raw: "recovered text " * 40)
    assert e.method == "ocr"
    assert e.ocr_confidence is not None


def test_failed_parse_raises_rather_than_indexing_nothing():
    """An empty string would index as a successful ingest of nothing — the
    failure you discover months later."""
    with pytest.raises(ExtractionError):
        extract_text("\f".join(["  "] * 10))       # no OCR path configured


# ---- cleaning ----
def test_boilerplate_on_most_pages_is_detected():
    pages = [f"CONFIDENTIAL\nPage {i} of 5\nReal content {i}." for i in range(1, 6)]
    found = find_boilerplate("\f".join(pages))
    assert "CONFIDENTIAL" in found
    assert not any(f.startswith("Real content") for f in found)


def test_boilerplate_is_stripped_but_content_survives():
    pages = [f"CONFIDENTIAL\nUnique sentence {i}." for i in range(1, 6)]
    out = clean("\f".join(pages))
    assert "CONFIDENTIAL" not in out
    assert "Unique sentence 3." in out


def test_too_few_pages_to_infer_boilerplate():
    """Two pages is not evidence. Guessing here would delete real content."""
    assert find_boilerplate("one page\fsecond page") == set()


def test_ligatures_are_normalised():
    """'workﬂow' must tokenise the same as 'workflow' or keyword search misses it."""
    assert "workflow" in clean("The workﬂow is documented.")


def test_content_hash_ignores_whitespace_churn():
    assert content_hash("a  b\n\nc") == content_hash("a b c")
    assert content_hash("a b c") != content_hash("a b d")


# ---- sync: add, update, delete ----
def test_add_then_unchanged_is_skipped():
    store = ChunkStore()
    r1 = sync(docs(("d1", DOC)), store)
    assert r1.added == 1 and r1.unchanged == 0

    r2 = sync(docs(("d1", DOC)), store)
    assert r2.unchanged == 1 and r2.added == 0
    assert r2.indexed == 1


def test_update_replaces_rather_than_appends():
    """Appending leaves both versions retrievable and the stale one often wins."""
    store = ChunkStore()
    sync(docs(("d1", DOC)), store)
    before = len(store.chunks)

    sync(docs(("d1", DOC.replace("30 to 45", "35 to 50"))), store)
    assert len(store.chunks) == before                       # replaced, not doubled
    text = " ".join(c.text for c in store.chunks)
    assert "35 to 50" in text and "30 to 45" not in text


def test_deleted_at_source_is_removed_from_the_index():
    """The case teams skip. A retracted policy must stop being answerable."""
    store = ChunkStore()
    sync(docs(("keep", DOC), ("retract", "# Old policy\n\nStaff may park free.")), store)
    assert "retract" in store.doc_ids()

    report = sync(docs(("keep", DOC)), store)                # 'retract' gone at source
    assert report.deleted == 1
    assert "retract" not in store.doc_ids()
    assert "park free" not in " ".join(c.text for c in store.chunks)


def test_delete_restores_document_frequencies():
    """If df doesn't come back down, IDF drifts and BM25 skews — silently."""
    store = ChunkStore()
    sync(docs(("d1", DOC), ("d2", "# Parking\n\nStaff parking is free.")), store)
    df_with = store._df.get("parking", 0)
    assert df_with > 0

    store.delete_doc("d2")
    assert store._df.get("parking", 0) == 0


def test_unparseable_document_is_excluded_not_silently_empty():
    store = ChunkStore()
    report = sync(docs(("good", DOC), ("scan", "\f".join(["  "] * 10))), store)
    assert report.excluded == 1
    assert report.indexed == 1
    assert "scan" not in store.doc_ids()


def test_report_flags_incomplete_coverage():
    store = ChunkStore()
    report = sync(docs(("good", DOC), ("scan", "\f".join(["  "] * 10))), store)
    assert "investigate" in report.render()
    assert "coverage    50.0%" in report.render()


# ---- answerability ----
def test_answerability_separates_a_missing_answer_from_bad_retrieval():
    store = ChunkStore()
    sync(docs(("d1", DOC)), store)
    result = answerability(store, [
        ("c1", "reduced dose when eGFR is 30 to 45"),
        ("c2", "annual leave entitlement"),          # genuinely not in the corpus
    ])
    assert result["present"] == 1
    assert result["missing"] == ["c2"]
    assert result["rate"] == 0.5
