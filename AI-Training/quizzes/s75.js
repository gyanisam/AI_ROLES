QUIZ.register("s75", [
{type:"mc",topic:"eval gates",q:"Why should the eval gate compare against a baseline rather than an absolute threshold?",
 options:[
 {t:"Absolute bars go stale as suites and graders evolve; 'no regression vs current production' stays meaningful.",correct:true,why:"A bar set generously a year ago hides real regressions. Baseline-relative gating asks the durable question: is this better or worse than what's live?"},
 {t:"Absolute thresholds are harder to compute.",why:"They're easier to compute — that's part of why they're tempting."},
 {t:"Baselines make the gate pass more often.",why:"Not the goal, and often not true — a no-regression rule can be stricter than a stale absolute bar."},
 {t:"Providers recommend it.",why:"It's an internal rigour question, not a provider policy."}]},
{type:"mc",topic:"baseline re-run",q:"Why does the gate re-run the baseline release instead of using its stored scores?",
 options:[
 {t:"So candidate and baseline face the same graders, suite version and provider behaviour on the same day.",correct:true,why:"Everything drifts between runs — grader updates, suite edits, provider changes. Re-running controls for all of it, at the cost of doubling the run."},
 {t:"Stored scores are usually lost.",why:"They're stored in the manifest — availability isn't the issue; comparability is."},
 {t:"It's cheaper.",why:"It's roughly twice as expensive. The cost buys rigour."},
 {t:"Stored scores are rounded.",why:"Precision isn't the problem; drift in the measuring apparatus is."}]},
{type:"multi",topic:"gate design",q:"Which practices belong in an honest eval gate for LLM changes? Select all that apply.",
 options:[
 {t:"Repeated runs aggregated for high-variance metrics",correct:true,why:"Otherwise you're gambling on sampling noise, and re-running CI until it passes is p-hacking your own gate."},
 {t:"A cheap deterministic smoke tier on every push, full graded tier for promotion",correct:true,why:"Full suites cost real money; tiering keeps iteration fast and the gate rigorous."},
 {t:"Hard floors on deterministic metrics like format validity",correct:true,why:"Some things (valid JSON, refusal patterns) admit absolute bars because they're not noisy."},
 {t:"Re-running the flaky metric until it passes",why:"That's gaming the gate. Fix variance with repeats, or move the metric to the canary where sample size is real."}]},
{type:"mc",topic:"canary routing",q:"Why route canary traffic by a stable hash of session id rather than randomising per request?",
 options:[
 {t:"So a conversation stays on one version — otherwise behaviour is incoherent and metrics are contaminated.",correct:true,why:"A user flipping between prompt versions mid-conversation gets shifting style and policy, and outcomes attributed to the new version were shaped partly by the old one."},
 {t:"Hashing is faster than random number generation.",why:"Performance is negligible either way."},
 {t:"It routes more traffic to the canary.",why:"The slice size is the same; only the assignment stability differs."},
 {t:"Random routing is impossible to implement.",why:"It's trivial to implement — that's why teams do it by accident."}]},
{type:"tf",topic:"abort criteria",q:"Canary rollback criteria should be written down before the canary starts, and a tripped criterion means rollback happens before any discussion.",answer:true,
 why:"The person watching at 11 p.m. should execute a decision, not make one. Pre-agreed thresholds on error rate, p95, guardrail rate, cost and feedback turn 'it looks bad' into an automatic action."},
{type:"mc",topic:"shadow traffic",q:"What is the hard rule when shadowing a tool-using agent?",
 options:[
 {t:"Shadow calls must be side-effect free — run tools against a sandboxed or dry-run executor.",correct:true,why:"A shadowed agent executing real tool calls modifies real records: a production incident you scheduled yourself."},
 {t:"Shadow at 100% of traffic for completeness.",why:"You pay double per shadowed request; sample 10–20%."},
 {t:"Show users both answers and let them pick.",why:"That's an A/B test with exposure, not shadow mode — shadow means zero user exposure."},
 {t:"Only shadow at night.",why:"Timing doesn't remove side effects, and night traffic isn't representative."}]},
{type:"multi",topic:"shadow limits",q:"What can shadow mode NOT measure? Select all that apply.",
 options:[
 {t:"Thumbs-down rate",correct:true,why:"Users never see the candidate's answers, so there's no user reaction to measure."},
 {t:"Whether users rephrase after the candidate's answer",correct:true,why:"Any conversation-level outcome requires exposure."},
 {t:"The candidate's latency on real traffic",why:"Shadow measures this well — the request is really executed."},
 {t:"The candidate's cost per request",why:"Also measured directly; cost and latency are shadow's strengths."}]},
{type:"mc",topic:"rollback trap",q:"You roll back a bad prompt release but quality metrics don't recover. The most likely cause?",
 options:[
 {t:"State contamination — the bad release's outputs persist in caches, saved records and conversation histories.",correct:true,why:"Rollback restores future generation; it doesn't un-write the past. Semantic caches serving bad answers to similar queries are a classic culprit."},
 {t:"The rollback silently failed to change the config.",why:"Possible but easily verified in the registry; contamination is the failure that survives verification."},
 {t:"The old prompt was equally bad.",why:"Then metrics would never have been good before the bad release."},
 {t:"The provider is down.",why:"That produces errors, not a persistent quality dip after rollback."}]},
{type:"tf",topic:"cache keys",q:"Keying response caches by release version makes cache decontamination after rollback a no-op.",answer:true,
 why:"If cache entries carry the release id that generated them, repointing the release automatically stops serving the bad entries. Cheapest fix in the whole runbook — do it before you need it."},
{type:"mc",topic:"low traffic",q:"A capability gets 150 requests/day. What replaces the statistical canary?",
 options:[
 {t:"A larger eval suite plus shadow replay of historical traffic, then a supervised ramp with human review.",correct:true,why:"5% of 150 is 7 requests/day — weeks to significance. At this scale evals and replay are cheap and blast radius is small."},
 {t:"A 1% canary for six months.",why:"Technically eventually significant, practically useless — the change queue would back up for half a year."},
 {t:"Skip all gating; the traffic is too small to matter.",why:"Small traffic can still be high stakes. The eval gate costs the same regardless of traffic."},
 {t:"Force more users onto the capability first.",why:"Growing traffic to justify deployment machinery is backwards."}]},
{type:"short",topic:"feedback loop",q:"Your gate passed a release that the canary then aborted on user feedback. What one-off fix and what permanent process change do you make?",
 model:"One-off: pull the canary's negative-feedback transcripts, cluster the failures, and identify what the change actually broke; roll back stays rolled back until a fixed candidate passes. Permanent: those clustered failures become new cases in the versioned eval suite, so the gate learns the traffic it missed. Every canary abort and production complaint feeds the suite — a static suite decays into a rubber stamp, and the feedback loop is what keeps the gate predictive of production.",
 rubric:["Analyses the canary's failing transcripts","Adds failures back into the versioned eval suite","Frames it as a standing loop, not a one-time patch","Notes a static suite decays"]}
]);
