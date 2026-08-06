QUIZ.register("s10", [
  {
    type: "mc",
    topic: "Accuracy on imbalanced data",
    q: "Your readmission model scores 90% accuracy on data with an 11.4% positive rate. What's the first thing to say?",
    options: [
      { t: "A model predicting 'nobody is readmitted' scores 88.6%, so 90% is barely above doing nothing", correct: true, why: "Always state the always-negative baseline alongside accuracy. Without it the number is meaningless — and quoting it approvingly is the clearest signal someone hasn't done this before." },
      { t: "That's a strong result for a healthcare model", why: "It's 1.4 points above a model that makes no predictions at all." },
      { t: "We should aim for 95% before deploying", why: "Chasing a higher number on the wrong metric." },
      { t: "Accuracy is fine here because the classes are close to balanced", why: "11.4% versus 88.6% is severely imbalanced." }
    ]
  },
  {
    type: "mc",
    topic: "Choosing a metric",
    q: "For a rare positive class, why prefer PR-AUC over ROC-AUC?",
    options: [
      { t: "ROC-AUC is dominated by the majority class and stays flattering even when the model finds few real positives", correct: true, why: "PR-AUC focuses on the positive class. On an 11.4% base rate, random guessing gives PR-AUC ≈ 0.114, so the number is interpretable against a meaningful floor." },
      { t: "PR-AUC is always higher, which looks better in reports", why: "It's usually much lower — that's the point. It's more honest, not more flattering." },
      { t: "ROC-AUC can't be computed on imbalanced data", why: "It computes fine; it just misleads." },
      { t: "PR-AUC doesn't depend on the threshold", why: "Neither does ROC-AUC — both summarise across thresholds." }
    ]
  },
  {
    type: "mc",
    topic: "Data leakage",
    q: "Which is the leakage almost everyone causes at some point, by accident?",
    options: [
      { t: "Fitting a scaler or imputer on the full dataset before splitting", correct: true, why: "The training data has now seen the test set's statistics. Put every preprocessing step inside a Pipeline so it's fitted on training folds only." },
      { t: "Using too many features", why: "Can cause overfitting, but isn't leakage." },
      { t: "Training for too many epochs", why: "Overfitting again, not leakage." },
      { t: "Using a random seed", why: "Seeds aid reproducibility and cause no leakage." }
    ]
  },
  {
    type: "mc",
    topic: "The threshold",
    q: "A follow-up call costs £8; a missed readmission costs £3,200. What does that imply?",
    options: [
      { t: "Lower the threshold to favour recall — accepting more false positives is cheap relative to a miss", correct: true, why: "The threshold is a business decision derived from error costs, and the arithmetic gives you the answer rather than intuition." },
      { t: "Raise the threshold to maximise precision", why: "You'd be optimising to avoid the cheap error while allowing the expensive one." },
      { t: "Keep the default 0.5, which is statistically optimal", why: "0.5 is a default, not an optimum — it implicitly assumes both errors cost the same." },
      { t: "Maximise F1, which balances both", why: "F1 assumes equal error costs. Here they differ by a factor of 400." }
    ]
  },
  {
    type: "tf",
    topic: "Model selection",
    q: "For ordinary tabular business data, a neural network will usually outperform gradient boosting.",
    answer: false,
    why: "Gradient boosting usually wins on tabular data, trains in seconds, handles missing values and mixed types natively, needs far less tuning, and explains itself better. Reaching for deep learning on a spreadsheet is a reliable signal of inexperience."
  },
  {
    type: "multi",
    topic: "Suspicious results",
    q: "Your first readmission model scores 0.97 ROC-AUC. What should you check? (Select all that apply.)",
    options: [
      { t: "Whether any feature would have been unavailable at prediction time", correct: true, why: "Target leakage — post-discharge billing, a days-to-next-admission column, a status field updated by the outcome." },
      { t: "Whether preprocessing was fitted before the split", correct: true, why: "The accidental leakage route." },
      { t: "Whether the same patient appears in both train and test", correct: true, why: "Grouped data needs grouped splits, or the model memorises individuals rather than learning the pattern." },
      { t: "Whether the validation split respects time ordering, if the data is time-ordered", correct: true, why: "Random splits on time-ordered data train on the future to predict the past." },
      { t: "Nothing — a high score means the model is working well", why: "On a genuinely hard problem, a suspiciously good score means leakage until proven otherwise." }
    ]
  },
  {
    type: "mc",
    topic: "Overfitting diagnosis",
    q: "Training score 0.95, validation score 0.62. What's happening and what do you do?",
    options: [
      { t: "Overfitting — reduce model complexity, add regularisation, get more data, or use early stopping", correct: true, why: "The gap between train and validation is the diagnostic. Both scores low would be underfitting instead." },
      { t: "Underfitting — use a more complex model", why: "Underfitting shows as both scores being poor. Here training is excellent." },
      { t: "Data leakage — check the pipeline", why: "Leakage typically inflates validation too, making it suspiciously good rather than poor." },
      { t: "Normal behaviour — ship it", why: "A 33-point gap means the model memorised the training data and will not generalise." }
    ]
  },
  {
    type: "mc",
    topic: "Explainability",
    q: "Why do SHAP values matter more than the accuracy number when presenting to clinicians?",
    options: [
      { t: "A clinician won't act on 'risk is 0.68' but will act on 'four admissions in twelve months, the last one twelve days ago'", correct: true, why: "Explainability is the adoption mechanism, not a compliance checkbox — and reviewing global importances often surfaces a leakage bug too." },
      { t: "SHAP values are more accurate than the model's prediction", why: "They explain the prediction; they don't change or improve it." },
      { t: "Regulators require SHAP specifically", why: "They require explainability in various forms; SHAP is one common approach, not a mandate." },
      { t: "They make the model faster", why: "They add computation." }
    ]
  },
  {
    type: "short",
    topic: "Honest negative results",
    q: "Your next-day price-direction model scores 51.7% accuracy and loses money after transaction costs. How do you report this?",
    model: "As a successful experiment with a negative result, clearly and without hedging. On a near-balanced problem 51.7% is indistinguishable from noise, so the honest conclusion is that these features have no usable predictive power on this data — and after realistic transaction costs the strategy is negative, which is the number that actually matters. I'd say explicitly what would change my mind: different features, a different horizon, or a different market regime, each of which is a new experiment rather than a tweak to this one. I'd also confirm I haven't accidentally made it look better than it is — checking that the windows exclude the current row, that validation was walk-forward rather than random, that the universe includes delisted names, and how many variants I tried before reporting. Being able to report a clean negative result is more valuable than producing a good-looking backtest, because the alternative is quietly overfitting until something looks positive.",
    rubric: [
      "States plainly that 51.7% is noise on a balanced problem",
      "Emphasises the after-costs result as the decisive number",
      "Names what would constitute a genuinely different experiment",
      "Double-checks for look-ahead / survivorship / random-CV / variant-count issues",
      "Frames a clean negative result as a professional outcome"
    ]
  },
  {
    type: "mc",
    topic: "Feature engineering",
    q: "Where does the biggest accuracy gain usually come from on a tabular problem?",
    options: [
      { t: "One or two domain-informed features, such as days since last admission or a polypharmacy flag", correct: true, why: "Features beat model choice and hyperparameter tuning on most tabular problems — and the best ones come from talking to the people who do the job." },
      { t: "An extensive hyperparameter search", why: "Usually worth a couple of points at most, after features are right." },
      { t: "Switching from gradient boosting to a deep neural network", why: "Typically neutral or worse on tabular data." },
      { t: "Collecting ten times more rows of the same features", why: "Helps, but far less than adding a genuinely informative feature." }
    ]
  }
]);
