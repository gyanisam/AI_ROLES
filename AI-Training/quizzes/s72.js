QUIZ.register("s72", [
{type:"mc",topic:"gates",q:"Why do quality gates exist, in one sentence?",
 options:[
 {t:"They convert quiet failures — schema drift, parser regressions, silent nulls — into loud ones before bad data reaches production.",correct:true,why:"Loud failures get fixed; quiet ones degrade answers until a user notices. The gate moves detection from users to machinery."},
 {t:"They prevent pipelines from crashing.",why:"Crashes are the loud mode, which already gets attention. Gates target the failures that don't crash."},
 {t:"They replace retrieval evaluation.",why:"Gates catch statistical anomalies, not semantic wrongness. Evals still needed."},
 {t:"They document the schema.",why:"Contracts document; gates enforce."}]},
{type:"mc",topic:"fail closed",q:"A batch fails the gate. What should production retrieval serve?",
 options:[
 {t:"Yesterday's promoted corpus — the failing batch stays quarantined in staging with a report, and a human decides.",correct:true,why:"Stale-but-correct beats fresh-but-poisoned. Un-promoting a bad batch after the fact is a purge under incident pressure; not promoting it costs one interval of staleness."},
 {t:"The new batch, with a warning logged.",why:"A warning in an unread log is a diary. The bad data is already answering questions."},
 {t:"Nothing — take retrieval down until fixed.",why:"An outage where a quality gate meant to prevent exactly that. Serve the last good state."},
 {t:"A merge of old and new data.",why:"Now the poison is mixed in and harder to remove."}]},
{type:"multi",topic:"checks",q:"Schema validation passes but the batch is still bad. Which checks catch what schema checks can't? Select all that apply.",
 options:[
 {t:"Volume within a historical band",correct:true,why:"A 60% row drop with perfect types means the extract broke. Cheapest check, biggest catch rate."},
 {t:"Distribution checks — e.g. p50 chunk length vs trailing history",correct:true,why:"The parser regression that halves chunk length passes every schema and null check."},
 {t:"Embedding dimension and NaN/zero-vector checks",correct:true,why:"AI-specific structural checks; a dimension mismatch means the wrong model ran."},
 {t:"Re-running the schema check twice",why:"Same check, same blind spots."}]},
{type:"mc",topic:"thresholds",q:"Where do gate thresholds come from?",
 options:[
 {t:"Observed history: run report-only for a couple of weeks, then set bands normal variation passes.",correct:true,why:"Intuition-set thresholds are too tight, cry wolf, and get bypassed — and a bypassed gate manufactures false confidence."},
 {t:"Industry-standard values.",why:"There are none; every corpus has its own distributions."},
 {t:"As tight as possible, to be safe.",why:"Alarm fatigue → bypass → worse than no gate."},
 {t:"The data contract specifies all of them.",why:"Contracts give schema and freshness bounds; distribution bands come from your own history."}]},
{type:"mc",topic:"embedding versions",q:"A query embedded with model B is scored against chunks embedded with model A. What happens?",
 options:[
 {t:"The similarity scores are meaningless — different models embed into different geometries — and nothing errors, so retrieval degrades silently.",correct:true,why:"The highest-severity quiet failure in the stage: dimensions can even match while the spaces don't. Pin versions, record them per row, assert at query time."},
 {t:"The database rejects the query.",why:"If dimensions match, everything executes happily. That's what makes it dangerous."},
 {t:"Scores are slightly less accurate.",why:"Not slightly — cross-model similarity is noise, not a degraded signal."},
 {t:"It works if both models are from the same provider.",why:"Different model versions from one provider still have incompatible spaces."}]},
{type:"mc",topic:"re-embedding",q:"What's the right decision rule for upgrading to a new embedding model?",
 options:[
 {t:"Run it on your retrieval eval set; migrate when the measured improvement justifies the migration cost (API spend, wall clock, re-tuning, cutover risk).",correct:true,why:"Benchmarks are their corpus, not yours. The eval harness turns the upgrade question into a one-day measurement instead of a debate."},
 {t:"Always upgrade — newer models are better.",why:"Even a genuinely better model costs a full-corpus re-embed, re-tuned thresholds, and a dual-version migration. 0.2 points of recall doesn't buy that."},
 {t:"Never upgrade — stability first.",why:"Some upgrades are worth points of recall. The rule is measure, not never."},
 {t:"Upgrade when the API cost of re-embedding is under budget.",why:"API cost is usually the small line. Wall clock, engineering and re-tuning dominate."}]},
{type:"multi",topic:"indexes",q:"Which statements about pgvector's HNSW and IVFFlat are true? Select all that apply.",
 options:[
 {t:"Both are approximate — they trade recall for speed vs an exact scan",correct:true,why:"That's the whole deal. Which is why recall has to be measured, not assumed."},
 {t:"IVFFlat centroids go stale as the corpus drifts, degrading recall until a reindex",correct:true,why:"Centroids are fit to the data at build time. Triple the corpus and the fixed probes cover a shrinking effective fraction."},
 {t:"HNSW builds slower and uses more memory, but handles churn more gracefully",correct:true,why:"The usual RAG trade: pay at build time, degrade slowly under inserts and deletes."},
 {t:"Building IVFFlat on an empty table is fine because the index fills as data arrives",why:"The classic trap — centroids placed on nothing, terrible recall, no error. Load first, index after."}]},
{type:"tf",topic:"monitoring",q:"If query latency is stable, the vector index is healthy.",answer:false,
 why:"An index can stay fast while quietly missing more true neighbours — recall decay from churn or stale centroids doesn't show in latency. Health is measured by comparing indexed top-k to exact-scan top-k on a fixed query set."},
{type:"tf",topic:"staleness",q:"Pipeline liveness should be measured by the last successful run, since a run that completed means data flowed.",answer:false,
 why:"Measure the last *promoted* batch. A pipeline that runs on schedule but quarantines every batch is 'up' by run-count and down in the way users experience — the corpus stops updating. Freshness monitoring watches promotion, per source, against contract-derived thresholds."},
{type:"short",topic:"migration",q:"Describe a zero-downtime migration of a 5M-chunk corpus to a new embedding model.",
 model:"Keep serving the old index untouched. Add the new vectors alongside (new column or table) tagged with the new embedding_version; backfill in the background from stored raw text — no re-fetching — in rate-limited batches with checkpointing, tracking coverage as a metric. Re-run the retrieval eval against the new vectors and re-validate tuned thresholds and chunk-size assumptions. Build the new index concurrently. When coverage is 100% and the eval passes, flip the retrieval service's query-embedding model and target index in one deploy; the query-time version assertion guarantees no mixed-version scoring. Keep the old vectors briefly for rollback, then drop them and reclaim space. Cost the whole thing up front with the tokens × price estimate.",
 rubric:["Dual-version approach with per-row version tags, never mixing versions in one searched pool","Backfill from stored raw text with checkpointing/rate limits","Eval and threshold re-validation before cutover","Atomic flip from the reader's perspective plus rollback window"]}
]);
