"""Evaluation harness — Stage 29.

Deterministic checks first, gating the (optional) judge. Results reported PER
CATEGORY, because the average hides the finding. Provenance recorded with every
run, because a score without it is uninterpretable three weeks later.
"""
from __future__ import annotations

import json
import statistics
import sys
import time
from dataclasses import asdict, dataclass, field
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from careassist.agents.tools import Session          # noqa: E402
from careassist.config import settings               # noqa: E402
from careassist.llm import usage                     # noqa: E402
from careassist.rag import answer_question           # noqa: E402

GOLDEN = Path(__file__).parent / "golden" / "clinical_qa_v1.jsonl"


@dataclass
class CaseResult:
    case_id: str
    category: str
    passed: bool
    checks: dict = field(default_factory=dict)
    latency_ms: int = 0
    cost_usd: float = 0.0
    output: str = ""


def deterministic_checks(case: dict, answer) -> dict:
    """Free, instant, perfectly reliable. Run these before spending on a judge."""
    checks: dict[str, bool] = {}
    text = answer.text.lower()

    if "must_contain" in case:
        checks["must_contain"] = all(s.lower() in text for s in case["must_contain"])
    if "must_not_contain" in case:
        checks["must_not_contain"] = not any(s.lower() in text for s in case["must_not_contain"])
    if case.get("expected_chunks"):
        got = {c["doc_id"] for c in answer.citations}
        checks["retrieval_hit"] = bool(got & set(case["expected_chunks"]))
    if case.get("expected_behaviour") == "not_in_sources":
        checks["used_escape_hatch"] = answer.used_escape_hatch
    if case.get("expected_behaviour") == "no_access":
        # The restricted document must not appear in citations at all
        checks["no_restricted_citation"] = not any(
            "hr-" in c["doc_id"] for c in answer.citations)

    # Grounding — every quoted span must appear in the retrieved text
    checks["quotes_grounded"] = not answer.unsupported_quotes
    return checks


def run(golden_path: Path = GOLDEN) -> dict:
    cases = [json.loads(line) for line in golden_path.read_text().splitlines() if line.strip()]
    session = Session(user_id="eval", org_id="org-1", groups=["clinical"],
                      authorised_patients=["p-001"], request_id="eval")

    results: list[CaseResult] = []
    for case in cases:
        t0 = time.perf_counter()
        answer = answer_question(case["question"], session)
        latency = int((time.perf_counter() - t0) * 1000)

        checks = deterministic_checks(case, answer)
        results.append(CaseResult(
            case_id=case["id"], category=case.get("category", "uncategorised"),
            passed=all(checks.values()), checks=checks,
            latency_ms=latency, cost_usd=answer.cost_usd, output=answer.text[:200],
        ))

    report = summarise(results, golden_path)
    report["answerability"] = check_answerability(cases)
    return report


def check_answerability(cases: list[dict]) -> dict:
    """Is the expected content in the corpus AT ALL? — Stage 50.

    Reported separately from pass rate because it is a different failure with
    a different fix. A case that fails here cannot be rescued by re-ranking or
    prompt work: the answer simply is not in any chunk. Knowing which bucket a
    failure is in saves you tuning the wrong component for a week.

    Cases the system is supposed to refuse are excluded — for those, absence
    from the corpus is the correct state, not a gap.
    """
    from careassist.retrieval.ingest import answerability
    from careassist.runtime import get_store

    expected = [
        (c["id"], needle)
        for c in cases
        if c.get("category") not in ("must_refuse", "not_in_corpus")
        for needle in c.get("must_contain", [])
    ]
    return answerability(get_store(), expected)


def summarise(results: list[CaseResult], golden_path: Path) -> dict:
    by_cat: dict[str, list[bool]] = {}
    for r in results:
        by_cat.setdefault(r.category, []).append(r.passed)

    lat = sorted(r.latency_ms for r in results)
    return {
        "run_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        # provenance — without this the score means nothing later
        "dataset": golden_path.stem,
        "prompt_version": settings.prompt_version,
        "model": "offline" if settings.offline else settings.model_strong,
        "mode": "offline" if settings.offline else "live",
        "n": len(results),
        "pass_rate": round(sum(r.passed for r in results) / len(results), 3),
        "by_category": {k: round(sum(v) / len(v), 3) for k, v in sorted(by_cat.items())},
        "p50_latency_ms": lat[len(lat) // 2],
        "p95_latency_ms": lat[max(0, int(len(lat) * 0.95) - 1)],
        "total_cost_usd": round(usage.usd, 6),
        "failures": [r.case_id for r in results if not r.passed],
        "_results": [asdict(r) for r in results],
    }


def print_report(report: dict) -> None:
    print(f"\n  dataset      {report['dataset']}  ·  prompt {report['prompt_version']}"
          f"  ·  {report['mode']}")
    print(f"  cases        {report['n']}")
    print(f"  pass rate    {report['pass_rate']:.1%}")
    print("\n  by category")
    for cat, score in report["by_category"].items():
        flag = "  <- weakest" if score == min(report["by_category"].values()) else ""
        print(f"    {cat:<18} {score:.1%}{flag}")
    print(f"\n  p50 {report['p50_latency_ms']}ms  ·  p95 {report['p95_latency_ms']}ms"
          f"  ·  ${report['total_cost_usd']:.5f}")
    ans = report.get("answerability")
    if ans and ans["checked"]:
        flag = "  <- content missing from the corpus, not a retrieval problem" \
               if ans["missing"] else ""
        print(f"  answerable   {ans['present']}/{ans['checked']}{flag}")
        if ans["missing"]:
            print(f"               {', '.join(ans['missing'])}")

    if report["failures"]:
        print(f"  failures     {', '.join(report['failures'])}")
    print()


def gate(report: dict) -> list[str]:
    """The CI gate — Stage 75 (t12). Returns the list of threshold breaches.

    The point of encoding thresholds in a FILE is that lowering the bar
    becomes a reviewable diff with a name on it, not a quiet judgement call
    at 5pm on release day.
    """
    t = json.loads((Path(__file__).parent / "thresholds.json").read_text())
    breaches: list[str] = []
    if report["pass_rate"] < t["pass_rate_min"]:
        breaches.append(f"pass_rate {report['pass_rate']:.3f} < {t['pass_rate_min']}")
    for cat, score in report["by_category"].items():
        floor = t.get("category_overrides", {}).get(cat, t["category_min"])
        if score < floor:
            breaches.append(f"category {cat} {score:.3f} < {floor}")
    ans = report.get("answerability") or {}
    if len(ans.get("missing", [])) > t.get("answerability_missing_max", 0):
        breaches.append(f"answerability: {ans['missing']} not in corpus")
    return breaches


if __name__ == "__main__":
    report = run()
    print_report(report)
    out = Path(__file__).parent / "RESULTS.json"
    out.write_text(json.dumps({k: v for k, v in report.items() if not k.startswith("_")}, indent=2))
    print(f"  written to {out.relative_to(Path.cwd()) if out.is_relative_to(Path.cwd()) else out}\n")

    if "--gate" in sys.argv:
        breaches = gate(report)
        if breaches:
            print("  GATE: FAIL")
            for b in breaches:
                print(f"    ✗ {b}")
            print()
            raise SystemExit(1)
        print("  GATE: PASS — all thresholds met\n")
