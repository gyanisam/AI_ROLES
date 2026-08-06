"""Structured extraction with a repair loop — Stage 15.

Ask, validate, and on failure feed the validation error back so the model can
correct itself. Capped, because an impossible schema would otherwise become an
infinite paid loop.
"""
from __future__ import annotations

import json
import logging
import re

from pydantic import BaseModel, ValidationError

from .llm import ask
from .models import Extraction
from .prompts import registry

log = logging.getLogger(__name__)

FENCE = re.compile(r"```(?:json)?\s*(.*?)```", re.S)


def strip_fences(text: str) -> str:
    """Models love wrapping JSON in markdown. Remove it before parsing."""
    m = FENCE.search(text)
    return (m.group(1) if m else text).strip()


def extract_with_repair(prompt: str, schema: type[BaseModel],
                        max_attempts: int = 3, step: str = "extract") -> BaseModel:
    conversation = prompt
    last: Exception | None = None

    for attempt in range(max_attempts):
        raw = ask(conversation, step=f"{step}:attempt{attempt}",
                  max_tokens=1500, use_cache=attempt == 0)
        try:
            return schema.model_validate_json(strip_fences(raw))
        except (ValidationError, json.JSONDecodeError) as e:
            last = e
            log.warning("%s attempt %d failed: %s", step, attempt + 1, str(e)[:200])
            if attempt == max_attempts - 1:
                break
            # The error message IS the repair instruction.
            conversation = (
                f"{prompt}\n\nYour previous response was:\n{raw}\n\n"
                f"It failed validation:\n{e}\n\n"
                "Return ONLY corrected JSON matching the schema. "
                "No explanation, no markdown fences."
            )

    raise ValueError(
        f"Could not obtain a valid {schema.__name__} after {max_attempts} attempts. "
        f"Last error: {last}"
    )


def verify_quotes_in_source(extraction: Extraction, note: str) -> list[str]:
    """A schema-valid object can still contain an invented quote. This is the
    cheapest hallucination check there is — a string search, no model call."""
    normalised = " ".join(note.lower().split())
    return [m.source_quote for m in extraction.medications
            if " ".join(m.source_quote.lower().split()) not in normalised]


def extract_medications(note: str) -> tuple[Extraction, list[str]]:
    """Returns (extraction, unsupported_quotes)."""
    prompt, _version = registry.render(
        "extract_findings",
        note=note,
        schema=json.dumps(Extraction.model_json_schema(), indent=2),
    )
    result = extract_with_repair(prompt, Extraction, step="extract_medications")
    return result, verify_quotes_in_source(result, note)
