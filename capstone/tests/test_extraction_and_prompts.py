import pytest

from careassist.extraction import extract_medications, strip_fences, verify_quotes_in_source
from careassist.llm import reset_usage
from careassist.models import ClinicalFinding, Extraction, Medication
from careassist.prompts import registry


def setup_function():
    reset_usage()


def test_every_prompt_offers_an_escape_hatch():
    """A prompt with no legitimate way to decline forces the model to invent
    something. This test is the enforcement of that rule."""
    for name, version in registry.all_versions():
        template, _ = registry.load(name, version)
        assert any(h in template for h in registry.ESCAPE_HATCHES), \
            f"{name}@{version} gives the model no way to say 'I don't know'"


def test_render_fails_loudly_on_a_missing_placeholder():
    with pytest.raises(registry.PromptError):
        registry.render("rag_answer", sources="s")      # no question


def test_version_id_is_traceable():
    _, vid = registry.render("rag_answer", sources="s", question="q")
    assert vid == "rag_answer@v1"


def test_markdown_fences_are_stripped():
    assert strip_fences('```json\n{"a": 1}\n```') == '{"a": 1}'


def test_extraction_validates():
    note = "Continue ramipril 5mg OD. Stopped atenolol last month."
    result, unsupported = extract_medications(note)
    assert isinstance(result, Extraction)
    assert result.medications
    assert unsupported == [], f"invented quotes: {unsupported}"


def test_invented_quote_is_detected():
    bad = Extraction(medications=[Medication(
        name="warfarin", dose="3mg", status="current",
        source_quote="Patient takes warfarin 3mg")],
        note_contains_medications=True)
    assert verify_quotes_in_source(bad, "Continue ramipril 5mg OD.")


def test_icd10_shape_is_validated():
    ClinicalFinding(condition="T2DM", icd10_code="E11.9", severity="mild",
                    confidence=0.9, source_quote="type 2 diabetes")
    with pytest.raises(ValueError):
        ClinicalFinding(condition="T2DM", icd10_code="banana", severity="mild",
                        confidence=0.9, source_quote="type 2 diabetes")


def test_confidence_is_bounded():
    with pytest.raises(ValueError):
        ClinicalFinding(condition="x", severity="mild", confidence=1.4,
                        source_quote="something")
