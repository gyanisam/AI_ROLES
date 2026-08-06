"""Prompt registry — Stage 16.

Prompts live in versioned files, never inline strings. The returned version
string goes into cache keys, eval records and traces, so any output can be
traced back to the exact prompt that produced it.
"""
from __future__ import annotations

import re
from functools import lru_cache
from pathlib import Path

PROMPTS = Path(__file__).parent
PLACEHOLDER = re.compile(r"\{(\w+)\}")

# Every prompt must give the model a legitimate way to decline (Stage 13).
ESCAPE_HATCHES = ("NOT IN SOURCES", "UNCLEAR", "INSUFFICIENT", "NOT_STATED",
                  "CANNOT_ANSWER", "null", "None documented")


class PromptError(RuntimeError):
    pass


@lru_cache(maxsize=None)
def load(name: str, version: str = "latest") -> tuple[str, str]:
    """Return (template, version_id). version_id looks like 'rag_answer@v1'."""
    folder = PROMPTS / name
    if not folder.is_dir():
        raise PromptError(f"no prompt folder: {name}")
    if version == "latest":
        versions = sorted(p.stem for p in folder.glob("v*.md"))
        if not versions:
            raise PromptError(f"no versions in {folder}")
        version = versions[-1]
    path = folder / f"{version}.md"
    if not path.exists():
        raise PromptError(f"no such version: {name}@{version}")
    return path.read_text(), f"{name}@{version}"


def placeholders(template: str) -> set[str]:
    return set(PLACEHOLDER.findall(template))


def render(name: str, version: str = "latest", **kwargs) -> tuple[str, str]:
    """Render a prompt. Fails loudly on a missing placeholder — a silently
    unfilled {slot} is a genuinely nasty production bug."""
    template, vid = load(name, version)
    missing = placeholders(template) - set(kwargs)
    if missing:
        raise PromptError(f"{vid} missing placeholders: {sorted(missing)}")
    return template.format(**kwargs), vid


def all_versions() -> list[tuple[str, str]]:
    out = []
    for folder in sorted(PROMPTS.iterdir()):
        if folder.is_dir() and not folder.name.startswith("_"):
            for p in sorted(folder.glob("v*.md")):
                out.append((folder.name, p.stem))
    return out
