QUIZ.register("s66", [
{type:"mc",topic:"architecture",q:"Why is queue + worker the default deployment shape for agent tasks, rather than running the loop inside a web request?",
 options:[
 {t:"Agent tasks are long, failure-prone, and must not run twice — queues give timeouts, retries, backpressure and dead-lettering where they're boring and proven.",correct:true,why:"No user holds an HTTP connection for a 90-second trajectory, worker count doubles as a spend throttle, and the unhappy paths live in infrastructure rather than your loop."},
 {t:"Queues make the model respond faster.",why:"They add latency if anything. The win is reliability and control, not speed."},
 {t:"Web servers can't call the Anthropic API.",why:"They can. The problem is holding long, flaky, expensive work inside a request lifecycle."},
 {t:"It's required by API rate limits.",why:"Rate limits can be handled either way; workers just make the throttle natural."}]},
{type:"mc",topic:"idempotency",q:"A worker crashed after saving the intake draft but before marking the task done. The queue redelivers. What prevents a duplicate?",
 options:[
 {t:"Idempotent design: a result-exists check before running, writes keyed on natural ids (referral_id), and save-plus-mark-done made atomic.",correct:true,why:"At-least-once delivery makes redelivery a certainty, not an edge case. Exactly-once processing is something you build from idempotency, not something the queue provides."},
 {t:"The queue guarantees exactly-once delivery.",why:"Standard queues guarantee at-least-once. Believing otherwise is how the email gets sent twice."},
 {t:"Setting MAX_ATTEMPTS to 1.",why:"That turns every transient crash into a lost task — you've traded duplicates for data loss."},
 {t:"A shorter visibility timeout.",why:"Backwards — a shorter timeout causes MORE double-processing by redelivering while the first worker still runs."}]},
{type:"mc",topic:"timeouts",q:"The queue's visibility timeout is 60s; agent tasks take up to 150s. What happens?",
 options:[
 {t:"The queue redelivers mid-run and a second worker races the first on the same task — 'the agent did it twice', because it did.",correct:true,why:"Every outer timeout must exceed the sum of what it contains: model call &lt; tool &lt; task wall-clock &lt; visibility timeout."},
 {t:"Tasks simply fail at 60s.",why:"Visibility timeout doesn't kill the worker; it re-exposes the message while the worker keeps running."},
 {t:"Nothing — the first worker's result wins.",why:"Both workers execute side effects along the way. Even if one result 'wins', the writes happened twice."},
 {t:"The queue automatically extends the timeout.",why:"Only if you implement heartbeat extension — it's not automatic."}]},
{type:"multi",topic:"retries",q:"Which failures should NOT be retried automatically? Select all that apply.",
 options:[
 {t:"BudgetExceeded — the task blew its cost cap",correct:true,why:"It will blow the cap identically on retry; you just pay twice. Dead-letter for a human."},
 {t:"An authorisation violation",correct:true,why:"Deterministic and alarming — retrying an auth failure is repeating an attack-shaped event. DLQ plus alert."},
 {t:"A network timeout reaching the model API",why:"Classic transient failure — bounded retry with backoff is exactly right."},
 {t:"A 529 overloaded response",why:"Also transient; backoff and retry, invisible to the model and usually to the task."}]},
{type:"mc",topic:"monitoring",q:"Which metric is described as the honest measure of an agent's autonomy?",
 options:[
 {t:"Intervention rate — how often a human had to act: gate declines, edited drafts, DLQ reviews, escalations.",correct:true,why:"If clinicians rewrite 60% of drafts, you built a slow suggestion box. Its trend line is the evidence for moving autonomy up — or down."},
 {t:"Uptime.",why:"A perfectly available agent can be perfectly useless. Uptime says nothing about the work's quality."},
 {t:"Tokens per second.",why:"Throughput, not autonomy."},
 {t:"Number of tools available.",why:"Inventory size measures surface area, not trust."}]},
{type:"mc",topic:"monitoring",q:"Cost per task p95 rises 40% over three weeks while success rate stays flat. Best interpretation?",
 options:[
 {t:"An early warning: trajectories are lengthening — input drift, a degrading tool, or fatter results — and the agent is working harder to stay even.",correct:true,why:"Cost often moves before quality visibly falls, which is why it leads the dashboard. Check p95 steps by segment, result sizes by tool, and cache hit rate."},
 {t:"Nothing to act on — success is flat.",why:"Flat success with rising effort is drift's signature. Waiting means meeting the same problem later as a quality incident."},
 {t:"The provider raised prices.",why:"Possible but checkable in seconds — and it wouldn't be gradual over three weeks."},
 {t:"Users are submitting more tasks.",why:"Volume raises total spend, not cost PER task."}]},
{type:"tf",topic:"prompts as deploys",q:"Editing a production agent's system prompt is a low-risk change because no code is modified.",answer:false,
 why:"Anything the model reads is a deployable artifact — prompts, tool descriptions, model version. A prompt edit changes behaviour more than most code changes, so it goes through the gates: offline eval suite, tagged canary, rollout with the old version warm for rollback."},
{type:"mc",topic:"model pinning",q:"What's the operational argument for pinning model snapshot versions in production?",
 options:[
 {t:"A floating alias lets the provider change your agent's behaviour on their schedule — an unreviewed deploy into your system.",correct:true,why:"A model upgrade is a normal change: eval suite, judge recalibration, canary, rollout — on your timeline, with the old snapshot warm until you decide."},
 {t:"Pinned snapshots are cheaper.",why:"Pricing is generally by model tier, not by pinning."},
 {t:"Pinned snapshots never get deprecated.",why:"They do — which triggers a planned migration through the same gates, on a deadline you schedule early."},
 {t:"Aliases have higher latency.",why:"No — the argument is change control, not performance."}]},
{type:"mc",topic:"cadence",q:"Why rerun the FULL eval suite monthly even when nothing about the agent changed?",
 options:[
 {t:"The world changed around it — corpora edited, upstream systems drifting, data shifting — and an unchanged suite isolates environment drift with the agent held constant.",correct:true,why:"March's green suite is a hypothesis about September. Same test, changed world: any movement is drift, cleanly attributed."},
 {t:"Eval results expire for compliance reasons.",why:"Possibly in your org, but the engineering reason is drift detection."},
 {t:"To keep the eval infrastructure from bit-rotting.",why:"A nice side effect, not the purpose."},
 {t:"There's no reason — unchanged agents score unchanged results.",why:"Only in an unchanged world. Tools, data and users all move."}]},
{type:"short",topic:"handover",q:"You're handing the CareAssist agent to an ops team. Name the essential sections of the handover pack and the acceptance test that tells you it's complete.",
 model:"Sections: (1) the as-built design brief — goal, autonomy level, tool inventory with risk classes, budgets; (2) a runbook per alert with first diagnostic step ('pull the trace for a failing task id') and a remediation ladder ending at the breaker, grounded in real traces from the canary period; (3) the kill switch — exactly how to stop it, who may, and what happens to in-flight tasks; (4) the change process — prompt versioning, eval suite, canary, rollback; (5) the cost model and caps; (6) eval assets — how to run the suite and how to turn a production failure into a new task; (7) the data-and-access map with trace retention/redaction rules. Acceptance test: someone who didn't build the agent handles a simulated incident (e.g. 'breaker tripped at 2am') using only the pack — anything they had to ask you is a missing section.",
 rubric:["Runbook tied to alerts and grounded in real traces","Kill switch with ownership and in-flight behaviour","Change process covering prompt versioning, evals and canary","Cost model and data/access map","The simulated-incident acceptance test"]}
]);
