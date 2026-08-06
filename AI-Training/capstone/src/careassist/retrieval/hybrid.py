"""Hybrid retrieval with reciprocal rank fusion — Stage 25.

Vector search and BM25 fail on opposite things, which is exactly why fusing
them works. RRF uses rank positions rather than scores, so no normalisation is
needed between two incomparable scorers.
"""
from __future__ import annotations

from ..models import Chunk
from .embeddings import cosine, embed
from .store import ChunkStore


def reciprocal_rank_fusion(rankings: list[list[str]], k: int = 60) -> list[str]:
    scores: dict[str, float] = {}
    for ranking in rankings:
        for rank, cid in enumerate(ranking, start=1):
            scores[cid] = scores.get(cid, 0.0) + 1.0 / (k + rank)
    return sorted(scores, key=lambda c: -scores[c])


def vector_search(store: ChunkStore, query: str, candidates: list[Chunk],
                  k: int = 50) -> list[tuple[Chunk, float]]:
    qv = embed(query)
    scored = [(c, cosine(qv, embed(c.text))) for c in candidates]
    scored.sort(key=lambda x: -x[1])
    return [(c, s) for c, s in scored[:k] if s > 0]


def rerank(query: str, candidates: list[Chunk], top_k: int = 5) -> list[Chunk]:
    """Stand-in cross-encoder.

    A real re-ranker reads query and document together; this approximates the
    effect with term coverage plus a proximity bonus. The pipeline shape — narrow
    to ~50 fast, then rank those accurately — is what matters here.
    """
    from .store import tokenize
    q_terms = set(tokenize(query))
    scored = []
    for c in candidates:
        terms = tokenize(c.text)
        term_set = set(terms)
        coverage = len(q_terms & term_set) / (len(q_terms) or 1)
        # proximity: are the query terms close together in the chunk?
        positions = [i for i, t in enumerate(terms) if t in q_terms]
        spread = (max(positions) - min(positions)) if len(positions) > 1 else 0
        proximity = 1.0 / (1.0 + spread / 50)
        scored.append((c, coverage * 0.75 + proximity * 0.25))
    scored.sort(key=lambda x: -x[1])
    return [c for c, _ in scored[:top_k]]


def retrieve(store: ChunkStore, query: str, *, user_groups: list[str],
             on_or_after: str | None = None, candidates_k: int = 50,
             final_k: int = 5, use_rerank: bool = True) -> list[Chunk]:
    """Filter → hybrid search → fuse → re-rank. The full Stage 25 pipeline."""
    scoped = store.scoped(user_groups=user_groups, on_or_after=on_or_after)
    if not scoped:
        return []

    vec = vector_search(store, query, scoped, k=candidates_k)
    kw = store.bm25(query, scoped, k=candidates_k)

    fused_ids = reciprocal_rank_fusion(
        [[c.id for c, _ in vec], [c.id for c, _ in kw]]
    )[:candidates_k]

    by_id = {c.id: c for c in scoped}
    candidates = [by_id[i] for i in fused_ids if i in by_id]

    return rerank(query, candidates, final_k) if use_rerank else candidates[:final_k]
