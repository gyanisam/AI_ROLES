"""Synthetic corpus and patient data, loaded once.

Entirely fabricated. No real PHI has ever been in this project, and the
identifiers are deliberately in an obviously-fake format.
"""
from __future__ import annotations

from functools import lru_cache

from .retrieval.chunker import chunk_document
from .retrieval.store import ChunkStore

GUIDELINES: list[dict] = [
    dict(
        doc_id="gl-t2dm-2026", uri="guidelines/type-2-diabetes.md",
        effective_date="2026-01-15", acl=["clinical"],
        text="""# Type 2 Diabetes Management

## First-line treatment
Metformin is the first-line pharmacological treatment for adults with type 2
diabetes unless contraindicated. Start at 500mg once daily with food.

## Dose escalation
Increase to 500mg twice daily after two weeks if tolerated. The maximum
recommended dose is 2000mg daily in divided doses.

## Renal impairment
Metformin may be continued at a reduced dose when eGFR is between 30 and 45
mL/min/1.73m2. Metformin should be stopped when eGFR falls below 30.
Review renal function at least annually, and more frequently in older adults.

## Monitoring
Check HbA1c every three to six months until stable, then every six months.
An HbA1c above 58 mmol/mol on maximum tolerated therapy warrants review.
""",
    ),
    dict(
        doc_id="gl-ckd-2025", uri="guidelines/chronic-kidney-disease.md",
        effective_date="2025-06-01", acl=["clinical"],
        text="""# Chronic Kidney Disease

## Staging
CKD is staged by eGFR. Stage 3a is 45-59, stage 3b is 30-44, stage 4 is 15-29
and stage 5 is below 15 mL/min/1.73m2.

## Medication review in CKD
Review all renally-cleared medications when eGFR falls below 45. Metformin
requires dose reduction in stage 3b and should be stopped in stage 4.

## Referral
Refer to nephrology when eGFR falls below 30, or earlier if there is rapid
decline or significant proteinuria.
""",
    ),
    dict(
        doc_id="gl-asthma-2025", uri="guidelines/asthma.md",
        effective_date="2025-03-20", acl=["clinical"],
        text="""# Asthma

## Beta-blockers in asthma
Non-selective beta-blockers are contraindicated in asthma. Cardioselective
beta-blockers may be used with caution where there is a compelling indication,
under specialist supervision.

## Exacerbation red flags
Inability to complete sentences, respiratory rate above 25, or oxygen
saturation below 92% indicate a severe exacerbation requiring immediate
assessment.
""",
    ),
    dict(
        doc_id="pol-discharge-2026", uri="policy/discharge-process.md",
        effective_date="2026-02-01", acl=["clinical", "admin"],
        text="""# Discharge Process

## Required elements of a discharge summary
Every discharge summary must state the diagnosis, current medications with
doses, follow-up arrangements with a timeframe, red-flag symptoms, and any
actions required of the GP.

## Weekend discharges
Discharges on Friday afternoon or at the weekend have measurably worse
follow-up rates. Arrange proactive contact within 72 hours.
""",
    ),
    dict(
        doc_id="pol-hr-leave-2026", uri="policy/hr-annual-leave.md",
        effective_date="2026-01-01", acl=["hr"],          # ← restricted
        text="""# Annual Leave Policy

## Entitlement
Staff receive 27 days annual leave plus bank holidays, rising to 33 days
after ten years of service.
""",
    ),
]

PATIENTS = {
    "p-001": {"patient_id": "p-001", "age": 71,
              "problems": ["Type 2 diabetes", "CKD stage 3b"],
              "medications": ["metformin 500mg BD", "ramipril 5mg OD"],
              "recent_egfr": 38, "admissions_12m": 2},
    "p-002": {"patient_id": "p-002", "age": 64,
              "problems": ["Asthma", "Hypertension"],
              "medications": ["salbutamol PRN", "amlodipine 5mg OD"],
              "recent_egfr": 82, "admissions_12m": 0},
}


@lru_cache(maxsize=1)
def get_store() -> ChunkStore:
    store = ChunkStore()
    for g in GUIDELINES:
        store.add(chunk_document(
            g["text"], g["doc_id"], source_uri=g["uri"],
            effective_date=g["effective_date"], acl_groups=g["acl"],
            target_tokens=180, overlap_tokens=30,
        ))
    return store


def get_patient(patient_id: str) -> dict | None:
    return PATIENTS.get(patient_id)
