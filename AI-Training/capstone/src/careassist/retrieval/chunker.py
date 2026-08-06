"""Structure-aware chunking — Stage 25.

Split on headings first, only split long sections by size, and prefix every
chunk with its heading path. That prefix fixes a surprising share of
"the right chunk was retrieved and the model still couldn't answer".
"""
from __future__ import annotations

import re

from ..models import Chunk

HEADING = re.compile(r"^(#{1,4})\s+(.+)$", re.M)


def approx_tokens(text: str) -> int:
    """Rough count. Good enough for chunk sizing; use the real tokenizer for cost."""
    return max(1, len(text) // 4)


def split_on_headings(text: str) -> list[tuple[str, str]]:
    """-> [(heading_path, body)]"""
    matches = list(HEADING.finditer(text))
    if not matches:
        return [("", text.strip())]

    sections: list[tuple[str, str]] = []
    stack: list[str] = []
    preamble = text[: matches[0].start()].strip()
    if preamble:
        sections.append(("", preamble))

    for i, m in enumerate(matches):
        level, title = len(m.group(1)), m.group(2).strip()
        stack = stack[: level - 1] + [title]
        end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
        body = text[m.end():end].strip()
        if body:
            sections.append((" > ".join(stack), body))
    return sections


def split_by_size(body: str, target: int, overlap: int) -> list[str]:
    """Split on paragraph boundaries, never mid-sentence."""
    paras = [p.strip() for p in body.split("\n\n") if p.strip()]
    out, current, size = [], [], 0

    for para in paras:
        t = approx_tokens(para)
        if size + t > target and current:
            out.append("\n\n".join(current))
            # carry the tail forward as overlap
            carry, carried = [], 0
            for prev in reversed(current):
                pt = approx_tokens(prev)
                if carried + pt > overlap:
                    break
                carry.insert(0, prev)
                carried += pt
            current, size = carry, carried
        current.append(para)
        size += t

    if current:
        out.append("\n\n".join(current))
    return out or [body]


def chunk_document(text: str, doc_id: str, *, target_tokens: int = 600,
                   overlap_tokens: int = 80, source_uri: str = "",
                   effective_date: str | None = None,
                   acl_groups: list[str] | None = None) -> list[Chunk]:
    chunks: list[Chunk] = []
    for path, body in split_on_headings(text):
        pieces = ([body] if approx_tokens(body) <= target_tokens
                  else split_by_size(body, target_tokens, overlap_tokens))
        for piece in pieces:
            idx = len(chunks)
            # The heading prefix is what makes an orphaned chunk retrievable.
            prefixed = f"[{path}]\n{piece}" if path else piece
            chunks.append(Chunk(
                id=f"{doc_id}#{idx}", doc_id=doc_id, text=prefixed,
                heading_path=path, source_uri=source_uri, page=None,
                effective_date=effective_date,
                acl_groups=list(acl_groups or []),
            ))
    return chunks
