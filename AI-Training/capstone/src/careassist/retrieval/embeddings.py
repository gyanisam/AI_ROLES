"""Deterministic local embeddings.

Hashing-based, so the whole retrieval pipeline runs offline with no model and
no network. Real embeddings are better; the geometry, cosine similarity and
hybrid-fusion code paths are identical.

The negation problem from Stage 24 is a property of real embedding models, not
of this stand-in — see tests/test_retrieval.py for where that's noted.
"""
from __future__ import annotations

import hashlib
import math

from .store import tokenize

DIM = 256


def embed(text: str) -> list[float]:
    """Hashed bag-of-words projected onto DIM dimensions, L2-normalised."""
    vec = [0.0] * DIM
    for term in tokenize(text):
        h = int(hashlib.md5(term.encode()).hexdigest(), 16)
        vec[h % DIM] += 1.0
        vec[(h >> 8) % DIM] += 0.5          # a second bucket reduces collisions
    norm = math.sqrt(sum(v * v for v in vec)) or 1.0
    return [v / norm for v in vec]


def cosine(a: list[float], b: list[float]) -> float:
    return sum(x * y for x, y in zip(a, b))
