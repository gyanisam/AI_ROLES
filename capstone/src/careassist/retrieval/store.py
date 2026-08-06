"""In-memory chunk store with the SAME filter semantics as the pgvector schema
in Stage 34: ACL, effective date and supersession filtered BEFORE ranking.

Deliberately not a database. The point is that the security property lives in
the query, not in application code after the fact — swapping this for the real
SQL in migrations/001_initial.sql changes the backend, not the semantics.
"""
from __future__ import annotations

import math
import re
from collections import Counter
from dataclasses import dataclass, field

from ..models import Chunk

TOKEN = re.compile(r"[a-z0-9]+")


def tokenize(text: str) -> list[str]:
    return TOKEN.findall(text.lower())


@dataclass
class ChunkStore:
    chunks: list[Chunk] = field(default_factory=list)
    #: doc_id -> content hash, so re-ingestion can skip unchanged documents.
    doc_hashes: dict[str, str] = field(default_factory=dict)
    _df: Counter = field(default_factory=Counter)

    def add(self, chunks: list[Chunk], *, content_hash: str | None = None) -> None:
        self.chunks.extend(chunks)
        for c in chunks:
            for term in set(tokenize(c.text)):
                self._df[term] += 1
        if content_hash and chunks:
            self.doc_hashes[chunks[0].doc_id] = content_hash

    # ---- Stage 50: the delete path. Without it a retracted document stays
    # answerable forever, which is the most serious of the three sync cases.
    def delete_doc(self, doc_id: str) -> int:
        """Remove every chunk of a document. Returns how many were removed."""
        keep, dropped = [], []
        for c in self.chunks:
            (dropped if c.doc_id == doc_id else keep).append(c)

        # Document frequencies must come back down, or IDF drifts upward for
        # every term the deleted document contained and BM25 quietly skews.
        for c in dropped:
            for term in set(tokenize(c.text)):
                if self._df[term] <= 1:
                    del self._df[term]
                else:
                    self._df[term] -= 1

        self.chunks = keep
        self.doc_hashes.pop(doc_id, None)
        return len(dropped)

    def doc_ids(self) -> set[str]:
        return {c.doc_id for c in self.chunks}

    def unchanged(self, doc_id: str, content_hash: str) -> bool:
        return self.doc_hashes.get(doc_id) == content_hash

    # ---- the filter. Runs before any ranking. ----
    def scoped(self, *, user_groups: list[str], on_or_after: str | None = None,
               include_superseded: bool = False) -> list[Chunk]:
        groups = set(user_groups)
        out = []
        for c in self.chunks:
            if c.acl_groups and not (groups & set(c.acl_groups)):
                continue                                     # permission
            if not include_superseded and c.superseded_by:
                continue                                     # currency
            if on_or_after and c.effective_date and c.effective_date < on_or_after:
                continue                                     # date
            out.append(c)
        return out

    def bm25(self, query: str, candidates: list[Chunk], k: int = 50,
             k1: float = 1.5, b: float = 0.75) -> list[tuple[Chunk, float]]:
        """Keyword ranking. Catches exact codes and drug names that embeddings miss."""
        if not candidates:
            return []
        q_terms = tokenize(query)
        n = len(candidates)
        avg_len = sum(len(tokenize(c.text)) for c in candidates) / n

        scored = []
        for c in candidates:
            terms = tokenize(c.text)
            tf = Counter(terms)
            length = len(terms) or 1
            score = 0.0
            for t in q_terms:
                if t not in tf:
                    continue
                df = self._df.get(t, 1)
                idf = math.log(1 + (n - df + 0.5) / (df + 0.5))
                score += idf * (tf[t] * (k1 + 1)) / (tf[t] + k1 * (1 - b + b * length / avg_len))
            if score > 0:
                scored.append((c, score))
        scored.sort(key=lambda x: -x[1])
        return scored[:k]
