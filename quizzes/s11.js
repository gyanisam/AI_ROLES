QUIZ.register("s11", [
  {
    type: "mc",
    topic: "Time-series validation",
    q: "Why is standard K-fold cross-validation invalid on time-ordered data?",
    options: [
      { t: "Test folds scattered through time mean the model trains on the future to predict the past", correct: true, why: "Scores look excellent and the live system fails. Every test period must come strictly after its training data — that's what deployment actually looks like." },
      { t: "K-fold is too slow on large datasets", why: "Speed isn't the issue; validity is." },
      { t: "Time-series data has too many rows for K-fold", why: "Row count is irrelevant." },
      { t: "It is valid as long as you use enough folds", why: "More folds means more future-leaking test periods, not fewer." }
    ]
  },
  {
    type: "mc",
    topic: "Lag features",
    q: "Which produces an honest feature for predicting today's value?",
    options: [
      { t: "g.shift(1).rolling(7).mean()", correct: true, why: "Shift first, then roll — the window ends yesterday, so it contains only information you'd actually have had." },
      { t: "g.rolling(7).mean()", why: "The window includes today, so the feature contains the value you're predicting. One character of difference, and it's the most common bug in applied time-series work." },
      { t: "g.rolling(7).mean().shift(-1)", why: "Shifting backwards pulls in even more future data." },
      { t: "g.expanding().mean()", why: "Also includes the current row unless shifted." }
    ]
  },
  {
    type: "mc",
    topic: "Baselines",
    q: "Your model achieves MAE 4.04. What must you report alongside it?",
    options: [
      { t: "The naive or seasonal-naive baseline MAE, as a ratio", correct: true, why: "An absolute error means nothing on its own. 'MAE 4.04 against a seasonal-naive 5.80 — a 30% improvement' is a result; 4.04 alone is a number." },
      { t: "The training MAE", why: "Useful for spotting overfitting, but it doesn't tell anyone whether the model is worth having." },
      { t: "The number of features used", why: "Not a performance measure." },
      { t: "The model's training time", why: "Operationally relevant, not a quality measure." }
    ]
  },
  {
    type: "mc",
    topic: "Reading fold results",
    q: "Walk-forward MAE by fold: 3.41, 3.28, 4.02, 3.87, 5.61. What's the most important observation?",
    options: [
      { t: "Error is rising over time — that's drift, and it tells you the retraining cadence before you deploy", correct: true, why: "The mean of 4.04 hides it completely. The fold sequence is often the most useful thing in the output." },
      { t: "The mean of 4.04 is acceptable", why: "It averages away the trend that matters." },
      { t: "Fold 5 is an outlier that should be excluded", why: "Fold 5 is the most recent data — the closest thing you have to production conditions. It's the one you should trust most." },
      { t: "The variance is low, so the model is stable", why: "It rose 65% from first fold to last. That's not stability." }
    ]
  },
  {
    type: "tf",
    topic: "Tree extrapolation",
    q: "A gradient-boosted model will correctly forecast continued growth on a series with a strong upward trend.",
    answer: false,
    why: "Tree models predict by averaging training examples, so they cannot output a value higher than anything they've seen. The forecast flattens and systematically under-predicts. Model the difference rather than the level, or de-trend first."
  },
  {
    type: "multi",
    topic: "Anomaly baselines",
    q: "Which design choices make a streaming anomaly monitor actually usable? (Select all that apply.)",
    options: [
      { t: "A separate baseline per entity and per hour-of-week", correct: true, why: "Tuesday 3am and Friday 6pm have completely different normals. A global baseline fires constantly at quiet times." },
      { t: "Median and MAD rather than mean and standard deviation", correct: true, why: "One huge spike inflates a standard deviation enough to hide the next three anomalies." },
      { t: "Debouncing so the same entity doesn't re-alert within N minutes", correct: true, why: "One incident produced 23 alerts without it. Alert volume is what decides whether the monitor survives." },
      { t: "Not updating the baseline on extreme values", correct: true, why: "Otherwise a sustained incident quietly becomes the new normal and alerting silently stops." },
      { t: "Running an LLM on every event to judge whether it's anomalous", why: "Detection must be fast, cheap and deterministic. The LLM belongs on the handful of events that fired, never in the hot path." }
    ]
  },
  {
    type: "mc",
    topic: "Alert volume",
    q: "Your monitor detects 95% of true anomalies but fires 200 times a day. What's the problem?",
    options: [
      { t: "It will be switched off within a week — design backwards from how many alerts a human can action per shift", correct: true, why: "An unused monitor has zero value regardless of its detection rate. Alert volume is the binding constraint, not sensitivity." },
      { t: "95% recall is too low for production", why: "Recall isn't the failing here." },
      { t: "The detection algorithm needs to be more sophisticated", why: "Sophistication doesn't reduce volume; thresholds, debouncing and deduplication do." },
      { t: "Nothing — high sensitivity is always preferable", why: "Not when it destroys the human process the alerts feed into." }
    ]
  },
  {
    type: "mc",
    topic: "Drift types",
    q: "A new clinical protocol makes a previously strong predictor irrelevant. What kind of drift is this?",
    options: [
      { t: "Concept drift — the relationship between inputs and outcome changed", correct: true, why: "The inputs may look identical; what changed is what they mean. Detected by monitoring prediction quality against outcomes, once they arrive." },
      { t: "Data drift", why: "Data drift is the inputs themselves changing distribution — a new patient mix or payer." },
      { t: "Label delay", why: "That's the lag before ground truth arrives, a separate operational problem." },
      { t: "Seasonality", why: "A repeating cycle, not a structural change." }
    ]
  },
  {
    type: "short",
    topic: "Label delay",
    q: "Your 30-day readmission model can't be evaluated for 30 days. How do you monitor it in the meantime?",
    model: "By monitoring what I can see immediately and treating shifts in it as an early warning. Three things: the input feature distributions compared against the training set, which catches a changed patient mix or a new payer; the distribution of predicted scores, since a sudden shift in how many patients are being flagged usually means something upstream changed; and the alert or referral rate, which the operational team feels directly. None of those tell me the model is still accurate, and I'd be explicit about that rather than presenting them as if they did — they tell me whether anything has changed enough to be worth investigating. Then a rolling evaluation as labels mature, so I get a proper accuracy read 30 days behind. Deciding all this before deployment is part of the solution brief, because the alternative is discovering at month three that nobody knows whether it's still working.",
    rubric: [
      "Monitors input distributions and predicted-score distribution immediately",
      "Tracks the operational rate the team experiences",
      "Explicitly states these are proxies, not accuracy",
      "Rolling evaluation as labels mature",
      "Notes this belongs in the plan up front"
    ]
  },
  {
    type: "mc",
    topic: "LLMs and time series",
    q: "What's the appropriate role for an LLM in a time-series system?",
    options: [
      { t: "Explaining an anomaly in readable language and pulling in surrounding context — after cheap deterministic detection has fired", correct: true, why: "Right tool per job. Statistics detects; the LLM narrates on the rare events, where two seconds and two cents buys a genuinely useful explanation." },
      { t: "Producing the numeric forecast", why: "The wrong tool. Classical methods and gradient boosting do this far better, faster and cheaper." },
      { t: "Scoring every event for anomalousness", why: "Puts a slow expensive non-deterministic component in the hot path of a streaming system." },
      { t: "Replacing the baseline calculation", why: "A median and MAD calculation costs microseconds and is exactly right." }
    ]
  }
]);
