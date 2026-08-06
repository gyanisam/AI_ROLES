"""The classical ML baseline — Stage 10.

Before anyone spends money on an LLM, find out what a gradient-boosted tree
costing $0.000001 per prediction already achieves. Very often the answer is
"most of it", and that number is the one that makes the business case.

Needs the optional extra:  pip install -e '.[ml]'
Runs on synthetic data, so it works with no network.
"""
from __future__ import annotations

import sys

N = 4000
SEED = 42


def _require():
    try:
        import numpy, pandas, sklearn  # noqa: F401
    except ImportError:
        sys.exit("needs the ml extra:  pip install -e '.[ml]'")


def make_data():
    """Synthetic, with a real signal and one deliberate trap."""
    import numpy as np
    import pandas as pd

    rng = np.random.default_rng(SEED)
    age = rng.integers(40, 95, N)
    los = rng.poisson(4, N) + 1
    meds = rng.poisson(6, N)
    prior = rng.poisson(0.8, N)

    logit = (-4.2 + 0.025 * (age - 65) + 0.11 * los + 0.06 * meds + 0.75 * prior)
    p = 1 / (1 + np.exp(-logit))
    y = rng.binomial(1, p)

    df = pd.DataFrame({"age": age, "length_of_stay": los, "n_medications": meds,
                       "prior_admissions": prior, "readmitted_30d": y})

    # THE TRAP. This column is recorded only after the outcome is known, so it
    # is available at training time and never at prediction time. Leakage of
    # this kind is the single most common reason a model that scored 0.95 in a
    # notebook scores 0.61 in production.
    df["discharge_followup_booked"] = np.where(
        y == 1, rng.binomial(1, 0.85, N), rng.binomial(1, 0.15, N))
    return df


def evaluate(df, features: list[str], label: str) -> dict:
    import numpy as np
    from sklearn.ensemble import HistGradientBoostingClassifier
    from sklearn.metrics import average_precision_score, roc_auc_score
    from sklearn.model_selection import train_test_split

    X, y = df[features], df["readmitted_30d"]
    Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.25,
                                          random_state=SEED, stratify=y)
    model = HistGradientBoostingClassifier(max_iter=200, random_state=SEED)
    model.fit(Xtr, ytr)
    prob = model.predict_proba(Xte)[:, 1]

    base = float(np.mean(yte))
    # Precision at the top 10% — the only number an operational team can act
    # on, because they can only phone so many people a day.
    k = max(1, int(0.10 * len(yte)))
    top = np.argsort(-prob)[:k]
    return {
        "label": label,
        "roc_auc": round(roc_auc_score(yte, prob), 3),
        "pr_auc": round(average_precision_score(yte, prob), 3),
        "base_rate": round(base, 3),
        "precision_at_10pct": round(float(np.mean(np.asarray(yte)[top])), 3),
    }


def main() -> None:
    _require()
    df = make_data()

    honest = ["age", "length_of_stay", "n_medications", "prior_admissions"]
    leaky = honest + ["discharge_followup_booked"]

    a = evaluate(df, honest, "honest features")
    b = evaluate(df, leaky, "with a leaked feature")

    print(f"\n  base rate (always-no accuracy): {1 - a['base_rate']:.1%}")
    print("  — which is why accuracy is not reported here at all.\n")
    print(f"  {'':<24}{'ROC-AUC':>9}{'PR-AUC':>9}{'P@10%':>9}")
    for r in (a, b):
        print(f"  {r['label']:<24}{r['roc_auc']:>9}{r['pr_auc']:>9}{r['precision_at_10pct']:>9}")

    lift = b["roc_auc"] - a["roc_auc"]
    print(f"\n  The leaked feature adds {lift:+.3f} ROC-AUC for free.")
    print("  It will add exactly 0.000 in production, because it does not exist")
    print("  at prediction time. If a result looks too good, look for this first.\n")
    print("  Report PR-AUC, not ROC-AUC, when positives are rare: ROC-AUC is")
    print(f"  flattered by the {1 - a['base_rate']:.0%} of easy negatives.\n")


if __name__ == "__main__":
    main()
