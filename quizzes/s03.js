QUIZ.register("s03", [
  {
    type: "mc",
    topic: "WHERE vs HAVING",
    q: "You want departments whose 2026 admission count exceeds 50. Where does that condition go?",
    options: [
      { t: "HAVING COUNT(*) > 50 — it filters groups after aggregation", correct: true, why: "The count only exists once rows are grouped, so the filter must run after grouping." },
      { t: "WHERE COUNT(*) > 50", why: "WHERE runs before grouping, when no count exists yet. Most databases reject this outright." },
      { t: "Either works identically", why: "They run at different stages and give different results whenever aggregation is involved." },
      { t: "In the ORDER BY clause", why: "ORDER BY sorts; it never removes rows." }
    ]
  },
  {
    type: "mc",
    topic: "Joins and row counts",
    q: "After adding a JOIN, your result went from 12,000 rows to 31,000. What happened?",
    options: [
      { t: "The join key isn't unique on the right-hand table, so rows are being duplicated", correct: true, why: "One-to-many joins multiply rows. Every downstream SUM and AVG is now wrong, silently." },
      { t: "The join added new patients to the dataset", why: "A join never invents entities — it can only match, duplicate or drop." },
      { t: "It's normal behaviour for a LEFT JOIN", why: "A LEFT JOIN preserves the left row count only when the right key is unique." },
      { t: "The WHERE clause stopped working", why: "Filters aren't affected by adding a join in this way." }
    ]
  },
  {
    type: "mc",
    topic: "Look-ahead bias in SQL",
    q: "Which window frame is safe for a feature used to predict the current row's outcome?",
    code: "AVG(close_price) OVER (PARTITION BY ticker ORDER BY trade_date ROWS BETWEEN ...)",
    options: [
      { t: "5 PRECEDING AND 1 PRECEDING", correct: true, why: "Excludes the current row, so the feature only contains information available before the prediction moment." },
      { t: "5 PRECEDING AND CURRENT ROW", why: "Includes today's price in a feature used to predict today. Classic look-ahead bias — the backtest looks brilliant and the live system loses money." },
      { t: "UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING", why: "Uses the entire future. The most extreme version of the same bug." },
      { t: "CURRENT ROW AND 5 FOLLOWING", why: "Entirely future data. You would not have this at prediction time." }
    ]
  },
  {
    type: "multi",
    topic: "Data profiling",
    q: "A profile shows: age ranges −1 to 131, 1,203 duplicate patient_ids, 34% of notes missing, and 11.4% positive class. Which are genuine problems needing resolution before modelling? (Select all that apply.)",
    options: [
      { t: "age of −1 and 131 — sentinel values or entry errors that will corrupt any model", correct: true, why: "Nobody is −1. These are almost always coded placeholders that must be handled explicitly, not averaged over." },
      { t: "1,203 duplicate patient_ids — you must establish whether the grain is one row per patient or per admission", correct: true, why: "If you don't know the row grain, every join and every count is untrustworthy." },
      { t: "34% of discharge notes missing — this may invalidate the NLP part of the business case", correct: true, why: "Better to discover in week one than month three. It can change what's worth building." },
      { t: "11.4% positive class — imbalance means accuracy will be a misleading metric", correct: true, why: "A model predicting 'never' scores 88.6%. You need precision, recall and a threshold discussion instead." },
      { t: "The dataset has 18 columns, which is too few for machine learning", why: "There's no minimum column count. Eighteen well-chosen features beat two hundred noisy ones." }
    ]
  },
  {
    type: "tf",
    topic: "NULL handling",
    q: "SQL's AVG() treats NULL values as zero, so missing data pulls the average down.",
    answer: false,
    why: "AVG() skips NULLs entirely. That's arguably worse than treating them as zero, because the average is silently computed over a self-selected subgroup — and if missingness correlates with the outcome, that number is misleading rather than merely incomplete."
  },
  {
    type: "mc",
    topic: "Target leakage",
    q: "Which feature most clearly leaks the target in a model predicting 30-day readmission at discharge time?",
    options: [
      { t: "days_to_next_admission", correct: true, why: "It's the label restated. It only exists after the outcome has happened, so it cannot be an input." },
      { t: "Number of prior admissions in the last year", why: "Known at discharge time and a legitimately strong predictor." },
      { t: "Patient age", why: "Known well before discharge." },
      { t: "Admitting department", why: "Known at admission." }
    ]
  },
  {
    type: "mc",
    topic: "ETL vs ELT",
    q: "Why did the industry largely shift from ETL to ELT?",
    options: [
      { t: "Cheap storage and fast warehouses made it practical to keep raw data and transform in SQL afterwards", correct: true, why: "Keeping the raw layer means a transformation bug is a re-run rather than a data-loss incident — which matters especially in AI work, where you often need features you didn't anticipate." },
      { t: "Transforming data before loading was found to be mathematically incorrect", why: "There's nothing incorrect about ETL; the trade-offs simply changed." },
      { t: "ELT is required for machine learning", why: "Plenty of ML runs on ETL pipelines." },
      { t: "SQL replaced Python for data transformation", why: "Both are in heavy use; this isn't the driver." }
    ]
  },
  {
    type: "mc",
    topic: "Batch vs streaming",
    q: "A stakeholder asks for real-time streaming for a nightly clinical risk report. What's the right response?",
    options: [
      { t: "Ask what breaks if the answer is an hour old — and if nothing does, build batch first", correct: true, why: "Streaming brings ordering, late events, exactly-once semantics and always-on cost. Earn it with a demonstrated need." },
      { t: "Build the streaming version, since it's strictly better", why: "It's strictly more complex and more expensive. 'Better' depends on whether the latency has value." },
      { t: "Refuse — streaming is never appropriate in healthcare", why: "Overcorrection. Deterioration alerts and monitoring genuinely need it." },
      { t: "Build both and let them choose", why: "Doubles the work and the maintenance burden to avoid one conversation." }
    ]
  },
  {
    type: "short",
    topic: "Volume thresholds",
    q: "Your readmission-rate-by-department query shows a small clinic at 33%, far worse than anywhere else. Before escalating, what do you check and why?",
    model: "The denominator. A 33% rate could be one readmission out of three admissions, which is noise rather than a signal — with numbers that small the confidence interval spans almost the entire range. I'd add a volume threshold such as HAVING COUNT(*) >= 50 and re-run, and look at the raw counts alongside every rate. The same instinct applies to any rate metric, including model evaluation: a 100% pass rate on four test cases tells you nothing. If the department genuinely has low volume, the right answer is to report it with an explicit confidence interval rather than ranking it against high-volume departments at all.",
    rubric: [
      "Identifies that the denominator / sample size is the issue",
      "Mentions adding a volume threshold or reporting raw counts",
      "Generalises to other rate metrics (e.g. evaluation results)"
    ]
  },
  {
    type: "mc",
    topic: "Project time allocation",
    q: "Which data-related activity most often gets left out of AI project plans entirely?",
    options: [
      { t: "Getting access — finding the owner, obtaining approval, passing privacy review", correct: true, why: "It's frequently the longest single item and appears on no plan, because it's organisational rather than technical." },
      { t: "Writing the SQL queries", why: "Usually estimated, usually roughly right." },
      { t: "Choosing the model architecture", why: "Always planned for, and usually a small fraction of real effort." },
      { t: "Setting up the Python environment", why: "Minutes to hours, and nobody forgets it." }
    ]
  }
]);
