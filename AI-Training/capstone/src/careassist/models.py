"""Pydantic models — Stage 2 and 15.

These do double duty: they validate what comes back from the model, and their
JSON Schema is what we hand the model as the required output format.
"""
from __future__ import annotations

import re
from typing import Literal

from pydantic import BaseModel, Field, field_validator

ICD10 = re.compile(r"[A-Z]\d{2}(\.\d{1,2})?")


class Medication(BaseModel):
    name: str = Field(description="Generic or brand name exactly as written")
    dose: str | None = Field(None, description="Dose with units, or null if absent")
    status: Literal["current", "stopped", "unclear"]
    source_quote: str = Field(
        min_length=3,
        description="Exact text from the note supporting this — checked against the input",
    )


class Extraction(BaseModel):
    medications: list[Medication]
    note_contains_medications: bool = Field(
        description="False if the note mentions no medications at all — "
                    "distinguishes 'none found' from 'extraction failed'"
    )


class ClinicalFinding(BaseModel):
    condition: str
    icd10_code: str | None = None
    severity: Literal["mild", "moderate", "severe"]
    confidence: float = Field(ge=0.0, le=1.0)
    source_quote: str = Field(min_length=5)

    @field_validator("icd10_code")
    @classmethod
    def check_code_shape(cls, v: str | None) -> str | None:
        if v and not ICD10.fullmatch(v):
            raise ValueError(f"{v!r} is not a valid ICD-10 code")
        return v


class Triage(BaseModel):
    """Field order matters: reasoning is generated BEFORE the verdict, so it
    informs it. Reverse them and you lose the chain-of-thought effect."""
    key_findings: list[str]
    reasoning: str
    urgency: Literal["routine", "urgent", "emergency", "unclear"]


class Chunk(BaseModel):
    id: str
    doc_id: str
    text: str
    heading_path: str = ""
    source_uri: str = ""
    page: int | None = None
    effective_date: str | None = None
    superseded_by: str | None = None
    acl_groups: list[str] = Field(default_factory=list)

    def as_citation(self, index: int) -> dict:
        return {"index": index, "id": self.id, "doc_id": self.doc_id,
                "source_uri": self.source_uri, "page": self.page,
                "effective_date": self.effective_date,
                "heading_path": self.heading_path}


class Answer(BaseModel):
    text: str
    citations: list[dict] = Field(default_factory=list)
    unsupported_quotes: list[str] = Field(default_factory=list)
    used_escape_hatch: bool = False
    cost_usd: float = 0.0
    escalated: bool = False
