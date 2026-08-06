"""Document ingestion — Stage 50.

The part every RAG tutorial skips and every real project spends weeks on.
Retrieval quality has a ceiling set by extraction quality, so this runs before
chunking and gets measured on its own.

Six stages: discover, extract, clean, enrich, chunk, index. What follows
implements extract, clean and index; discovery is source-specific and chunking
lives in chunker.py.

No third-party parser is required here. `extract_text` is deliberately a small
pure-Python implementation over plain text and markdown so the pipeline runs
offline; the *shape* — cascade to an expensive path, record which path ran,
measure before indexing — is what transfers to docling or pdfplumber.
"""
from __future__ import annotations

import hashlib
import logging
import re
import unicodedata
from collections import Counter
from dataclasses import dataclass, field

from .chunker import chunk_document
from .store import ChunkStore

log = logging.getLogger(__name__)

#: Below this many characters per page there is no text layer — it's a scan.
#: A digital PDF averages several hundred.
SCAN_DENSITY_THRESHOLD = 50

#: ...but only once there are enough pages for the average to mean something.
#: Without this, a one-paragraph policy gets excluded as an unreadable scan,
#: which is a far worse error than processing a scan as text.
MIN_PAGES_FOR_DENSITY_CHECK = 3

#: A line repeated at the same position on more than this fraction of a
#: document's pages is furniture, not content.
BOILERPLATE_PAGE_FRACTION = 0.6

# Ligatures break keyword search: "workflow" tokenised from "workﬂow" doesn't
# match a user typing "workflow". Normalising costs nothing and fixes it.
LIGATURES = {"ﬁ": "fi", "ﬂ": "fl", "ﬀ": "ff", "ﬃ": "ffi", "ﬄ": "ffl"}


class ExtractionError(RuntimeError):
    """Raised when a document cannot be read at all.

    Deliberately an exception rather than an empty string: a failed parse that
    returns "" indexes as a successful ingest of nothing, and you find out
    months later.
    """


@dataclass
class Extracted:
    text: str
    method: str                     # "digital" | "ocr" — which path produced it
    page_count: int
    tables_found: int = 0
    ocr_confidence: float | None = None

    @property
    def chars_per_page(self) -> float:
        return len(self.text) / max(self.page_count, 1)

    @property
    def suspect(self) -> bool:
        """Worth a human look before trusting it.

        Same page-count guard as the scan check — a short document is not
        suspicious, it is short.
        """
        thin = (self.page_count >= MIN_PAGES_FOR_DENSITY_CHECK
                and self.chars_per_page < SCAN_DENSITY_THRESHOLD)
        low_conf = self.ocr_confidence is not None and self.ocr_confidence < 0.8
        return thin or low_conf


# --------------------------------------------------------------------------- #
# step 2 — extract
# --------------------------------------------------------------------------- #
def _page_count(text: str) -> int:
    """Form feed is the conventional page separator in extracted text."""
    return text.count("\f") + 1


def looks_like_a_scan(raw: str) -> bool:
    """Low text density ACROSS SEVERAL PAGES means no text layer.

    The page count matters. A one-page document with forty characters is a
    short document, not a scan — applying the density rule to it would exclude
    perfectly good content. Ten pages averaging forty characters is a scan.
    """
    pages = _page_count(raw)
    if pages < MIN_PAGES_FOR_DENSITY_CHECK:
        return False
    return len(raw.strip()) / pages < SCAN_DENSITY_THRESHOLD


def extract_text(raw: str, *, ocr: callable | None = None) -> Extracted:
    """Cheap deterministic path first, escalate only the tail.

    `ocr` is injected so the expensive path is testable and so this module has
    no hard dependency on an OCR engine.
    """
    pages = _page_count(raw)

    # Order matters: a scan IS near-empty text spread over pages, so test for
    # it before concluding the document is simply empty. Reversed, every scan
    # reports as "empty" and never reaches OCR.
    if looks_like_a_scan(raw):
        density = len(raw.strip()) / max(pages, 1)
        if ocr is None:
            raise ExtractionError(
                f"no text layer ({density:.0f} chars/page over {pages} pages) "
                "and no OCR path configured"
            )
        text = ocr(raw)
        log.warning("escalated to OCR: %.0f chars/page over %d pages", density, pages)
        return Extracted(text, "ocr", pages, ocr_confidence=0.85)

    if not raw.strip():
        raise ExtractionError("document is empty after extraction")

    return Extracted(raw, "digital", pages, tables_found=raw.count("\n|"))


# --------------------------------------------------------------------------- #
# step 3 — clean
# --------------------------------------------------------------------------- #
def find_boilerplate(text: str, *, fraction: float = BOILERPLATE_PAGE_FRACTION) -> set[str]:
    """Lines that appear on most pages are headers and footers.

    Positional and statistical rather than pattern-based, because the patterns
    differ per organisation and you will not enumerate them.
    """
    pages = text.split("\f")
    if len(pages) < 3:                      # too few pages to infer anything
        return set()

    counts: Counter[str] = Counter()
    for page in pages:
        lines = {ln.strip() for ln in page.splitlines() if ln.strip()}
        counts.update(lines)

    threshold = max(2, int(len(pages) * fraction))
    return {line for line, n in counts.items() if n >= threshold}


def clean(text: str) -> str:
    """Strip boilerplate, normalise ligatures and collapse runaway whitespace.

    Boilerplate matters more than it looks. A footer on every page wastes
    tokens, makes chunks near-identical so dedupe stops working, and — worst —
    makes chunks match queries about the boilerplate itself.
    """
    drop = find_boilerplate(text)
    kept = [ln for ln in text.replace("\f", "\n").splitlines()
            if ln.strip() not in drop]

    out = "\n".join(kept)
    for lig, repl in LIGATURES.items():
        out = out.replace(lig, repl)
    out = unicodedata.normalize("NFKC", out)
    out = re.sub(r"[ \t]+", " ", out)
    out = re.sub(r"\n{3,}", "\n\n", out)
    return out.strip()


# --------------------------------------------------------------------------- #
# step 4 — enrich
# --------------------------------------------------------------------------- #
def content_hash(text: str) -> str:
    """Stable across whitespace churn, so a reformat doesn't force re-embedding."""
    return hashlib.sha256(" ".join(text.split()).encode()).hexdigest()[:16]


@dataclass
class SourceDoc:
    """What a connector hands the pipeline. Metadata not captured here cannot
    be filtered on later without re-ingesting everything."""
    doc_id: str
    raw: str
    source_uri: str = ""
    effective_date: str | None = None
    acl_groups: list[str] = field(default_factory=list)


# --------------------------------------------------------------------------- #
# step 6 — index, incrementally
# --------------------------------------------------------------------------- #
@dataclass
class IngestReport:
    seen: int = 0
    added: int = 0
    updated: int = 0
    unchanged: int = 0
    deleted: int = 0
    escalated_to_ocr: int = 0
    excluded: int = 0
    rejected: int = 0     # failed the data contract before extraction (Stage 70)
    suspect: list[str] = field(default_factory=list)
    densities: list[float] = field(default_factory=list)

    @property
    def indexed(self) -> int:
        return self.added + self.updated + self.unchanged

    def render(self) -> str:
        lines = [
            f"  seen        {self.seen}",
            f"  added       {self.added}",
            f"  updated     {self.updated}",
            f"  unchanged   {self.unchanged}   (skipped — content hash matched)",
            f"  deleted     {self.deleted}",
            f"  OCR path    {self.escalated_to_ocr}",
            f"  excluded    {self.excluded}",
            f"  rejected    {self.rejected}   (data contract — producer's bug, named)",
        ]
        if self.densities:
            d = sorted(self.densities)
            lines.append(f"  chars/page  min {d[0]:.0f} · median {d[len(d)//2]:.0f} · max {d[-1]:.0f}")
        # Coverage is the number to watch: the gap is your silent-failure count.
        cov = self.indexed / self.seen if self.seen else 1.0
        flag = "  <- investigate" if cov < 1.0 else ""
        lines.append(f"  coverage    {cov:.1%}{flag}")
        if self.suspect:
            lines.append(f"  suspect     {', '.join(self.suspect)}")
        return "\n".join(lines)


def sync(docs: list[SourceDoc], store: ChunkStore, *,
         ocr: callable | None = None, contract: bool = False,
         **chunk_kwargs) -> IngestReport:
    """Add, update, delete.

    The delete case is the one that gets skipped, and in a clinical or legal
    corpus it is the most serious of the three: without it a retracted policy
    stays answerable indefinitely.

    With contract=True (Stage 70), documents are validated against the data
    contract BEFORE any extraction spends effort on them. Rejected documents
    are counted and named, and — deliberately — do NOT count as "seen" for the
    delete pass: a doc that fails the contract mid-life is retained in the
    store rather than silently deleted, because a producer bug should not
    erase previously good content.
    """
    report = IngestReport()
    seen_ids: set[str] = set()

    if contract:
        from .contract import enforce  # local import: contract depends on us
        cr = enforce(docs)
        for v in cr.rejected:
            log.error("contract rejected %s", v)
            report.rejected += 1
            report.suspect.append(f"{v.doc_id} ({v.rule})")
        # Rejected ids still count as "seen" for the delete pass below —
        # a producer bug must quarantine the update, not erase the previously
        # good version already in the store.
        seen_ids.update(v.doc_id for v in cr.rejected if v.doc_id)
        docs = cr.accepted

    for doc in docs:
        report.seen += 1
        seen_ids.add(doc.doc_id)

        try:
            extracted = extract_text(doc.raw, ocr=ocr)
        except ExtractionError as e:
            # Excluded, loudly. Reporting the exclusion is the professional
            # answer; pretending the corpus is complete is not.
            log.error("excluded %s: %s", doc.doc_id, e)
            report.excluded += 1
            continue

        if extracted.method == "ocr":
            report.escalated_to_ocr += 1
        report.densities.append(extracted.chars_per_page)
        if extracted.suspect:
            report.suspect.append(doc.doc_id)

        text = clean(extracted.text)
        h = content_hash(text)

        if store.unchanged(doc.doc_id, h):
            report.unchanged += 1
            continue

        existing = doc.doc_id in store.doc_ids()
        if existing:
            # Replace, never append. Appending leaves both versions
            # retrievable and the stale one often wins.
            store.delete_doc(doc.doc_id)
            report.updated += 1
        else:
            report.added += 1

        store.add(
            chunk_document(text, doc.doc_id, source_uri=doc.source_uri,
                           effective_date=doc.effective_date,
                           acl_groups=doc.acl_groups, **chunk_kwargs),
            content_hash=h,
        )

    for gone in store.doc_ids() - seen_ids:
        store.delete_doc(gone)
        report.deleted += 1
        log.info("deleted at source, removed from index: %s", gone)

    return report


# --------------------------------------------------------------------------- #
# measuring ingestion, separately from retrieval
# --------------------------------------------------------------------------- #
def answerability(store: ChunkStore, expected: list[tuple[str, str]]) -> dict:
    """Is the expected content present in ANY chunk?

    This is the check that splits a plateau in two. Retrieval metrics computed
    over badly extracted text look fine — they only prove you can retrieve your
    own garbage. If the answer is not in the corpus at all, no amount of
    re-ranking or prompt work can help, and knowing that stops a week of
    tuning the wrong thing.

    `expected` is [(case_id, substring)].
    """
    corpus = " ".join(" ".join(c.text.lower().split()) for c in store.chunks)
    missing = [cid for cid, needle in expected
               if " ".join(needle.lower().split()) not in corpus]
    return {
        "checked": len(expected),
        "present": len(expected) - len(missing),
        "missing": missing,
        "rate": round((len(expected) - len(missing)) / len(expected), 3) if expected else 1.0,
    }
