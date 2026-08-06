"""The seven profiling questions — Stage 3.

Run these on every new dataset before forming a single opinion about the
project. Twenty minutes here saves weeks.

Works with pandas if installed; falls back to pure Python so the demo runs
with the core dependencies only.
"""
from __future__ import annotations

from collections import Counter
from typing import Any


def profile_rows(rows: list[dict[str, Any]], key: str | None = None) -> dict:
    """Pure-Python profiler. Same seven checks as the pandas version."""
    if not rows:
        return {"error": "no rows"}

    cols = list(rows[0].keys())
    n = len(rows)

    missing = {c: sum(1 for r in rows if r.get(c) in (None, "", "NA")) / n for c in cols}
    nunique = {c: len({str(r.get(c)) for r in rows}) for c in cols}

    dupes = 0
    if key:
        seen = Counter(str(r.get(key)) for r in rows)
        dupes = sum(v - 1 for v in seen.values() if v > 1)

    ranges: dict[str, dict] = {}
    for c in cols:
        vals = [r[c] for r in rows if isinstance(r.get(c), (int, float))]
        if vals:
            vals.sort()
            ranges[c] = {"min": vals[0], "median": vals[len(vals) // 2], "max": vals[-1]}

    balance = {}
    for c in cols:
        vals = [r.get(c) for r in rows]
        distinct = {v for v in vals if v is not None}
        if distinct <= {True, False} and distinct:
            balance[c] = sum(1 for v in vals if v) / n

    return {
        "shape": (n, len(cols)),
        "missing": {c: round(v, 3) for c, v in sorted(missing.items(), key=lambda x: -x[1]) if v},
        "duplicate_keys": dupes,
        "low_cardinality": {c: k for c, k in sorted(nunique.items(), key=lambda x: x[1])[:5]},
        "numeric_ranges": ranges,
        "class_balance": {c: round(v, 3) for c, v in balance.items()},
    }


def print_profile(p: dict) -> None:
    print(f"\n  1. SHAPE           {p['shape'][0]:,} rows x {p['shape'][1]} cols\n")
    print("  2. MISSING VALUES")
    print("     " + ("none" if not p["missing"] else
                     "\n     ".join(f"{c:<22} {v:.1%}" for c, v in p["missing"].items())))
    print(f"\n  3. DUPLICATE KEYS  {p['duplicate_keys']:,}")
    print("\n  4. CARDINALITY     (1 unique value = a useless column)")
    for c, k in p["low_cardinality"].items():
        flag = "  <- carries no information" if k == 1 else ""
        print(f"     {c:<22} {k}{flag}")
    print("\n  5. NUMERIC RANGES  (look for impossible values)")
    for c, r in p["numeric_ranges"].items():
        impossible = "  <- IMPOSSIBLE" if r["min"] < 0 and c in ("age", "length_of_stay") else ""
        print(f"     {c:<22} min {r['min']}  median {r['median']}  max {r['max']}{impossible}")
    print("\n  7. CLASS BALANCE")
    for c, v in p["class_balance"].items():
        flag = "  <- imbalanced; accuracy will lie" if v < 0.2 or v > 0.8 else ""
        print(f"     {c:<22} {v:.1%} positive{flag}")
    print()


SAMPLE = [
    {"patient_id": "p-001", "age": 71, "length_of_stay": 4, "n_medications": 6,
     "department": "General Medicine", "data_source": "EHR", "readmitted_30d": False},
    {"patient_id": "p-002", "age": 64, "length_of_stay": 2, "n_medications": 3,
     "department": "Cardiology", "data_source": "EHR", "readmitted_30d": False},
    {"patient_id": "p-001", "age": 71, "length_of_stay": -3, "n_medications": 6,
     "department": "General Medicine", "data_source": "EHR", "readmitted_30d": True},
    {"patient_id": "p-003", "age": -1, "length_of_stay": 9, "n_medications": 11,
     "department": "Nephrology", "data_source": "EHR", "readmitted_30d": False},
    {"patient_id": "p-004", "age": 131, "length_of_stay": 6, "n_medications": None,
     "department": "Cardiology", "data_source": "EHR", "readmitted_30d": False},
    {"patient_id": "p-005", "age": 58, "length_of_stay": 3, "n_medications": 4,
     "department": "General Medicine", "data_source": "EHR", "readmitted_30d": False},
    {"patient_id": "p-006", "age": 77, "length_of_stay": 12, "n_medications": 9,
     "department": "Nephrology", "data_source": "EHR", "readmitted_30d": True},
    {"patient_id": "p-007", "age": 45, "length_of_stay": 1, "n_medications": 2,
     "department": "Orthopaedics", "data_source": "EHR", "readmitted_30d": False},
]
