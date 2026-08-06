QUIZ.register("s77", [
{type:"mc",topic:"cost metric",q:"Why is cost per task the honest AI economics number, rather than cost per request?",
 options:[
 {t:"Retries and multi-step agents keep request cost flat while the cost of completing one task explodes.",correct:true,why:"An agent that retries five times shows healthy per-request numbers and tripled per-task cost. Tasks are what the business buys."},
 {t:"Requests are impossible to count.",why:"Trivial to count — that's exactly why the metric is tempting and misleading."},
 {t:"Providers only bill per task.",why:"Providers bill per token; the aggregation choice is yours."},
 {t:"Cost per task is always lower.",why:"Usually higher — that's rather the point."}]},
{type:"mc",topic:"error taxonomy",q:"What does a tagged error taxonomy (provider/*, schema/*, guardrail/*, tool/*) buy during an incident?",
 options:[
 {t:"The three big failure classes have different taxonomy signatures, so the on-call can branch in minutes.",correct:true,why:"provider/* flooding across capabilities means provider incident; schema/* on one release means bad deploy; no errors at all with sagging quality suggests drift."},
 {t:"It reduces the number of errors.",why:"Tagging doesn't prevent anything; it makes failures diagnosable."},
 {t:"It satisfies compliance requirements.",why:"Maybe incidentally, but the operational value is triage speed."},
 {t:"It makes dashboards prettier.",why:"Decoration is exactly what an undifferentiated error rate provides. The taxonomy is for diagnosis."}]},
{type:"mc",topic:"intervention rate",q:"Why is intervention rate a better quality signal than thumbs-up rate?",
 options:[
 {t:"How often humans override or edit the output is behavioural ground truth; feedback buttons are sparse and polite.",correct:true,why:"Users rarely click feedback and skew positive when they do. A reviewer correcting the AI's draft is an honest, costly signal."},
 {t:"Intervention rate is easier to collect.",why:"Usually harder — it needs review workflows instrumented."},
 {t:"Thumbs-up data is illegal to collect.",why:"It's fine to collect; it's just weak signal."},
 {t:"It isn't — they're equivalent.",why:"One is a costly behaviour, the other a cheap optional click. They differ exactly where it matters."}]},
{type:"multi",topic:"alerting",q:"Which belong as pages (wake someone) rather than tickets? Select all that apply.",
 options:[
 {t:"Spend rate at 5× the rolling baseline for 15 minutes on one tenant",correct:true,why:"The AI-specific page: a healthy-looking system burning real money right now. Pair it with a kill switch."},
 {t:"Sustained p95 SLO breach on a tier-1 capability",correct:true,why:"Actionable, urgent, user-felt — the SRE test."},
 {t:"Guardrail trigger rate step change",correct:true,why:"Attack, bad release, or drifted traffic — all three demand a look now."},
 {t:"Intervention rate trending up over two weeks",why:"Real signal, wrong urgency. Slow quality trends are tickets; paging on them trains on-call to ignore the pager."},
 {t:"Weekly re-eval score down 5 points",why:"Ticket. Nobody should be woken for a scheduled job's slow-moving finding."}]},
{type:"mc",topic:"triage",q:"Why is 'was anything promoted near the onset?' the first line of the triage runbook?",
 options:[
 {t:"It forks the entire response: aligned promotion → rollback first; no promotion → rollback is useless or harmful.",correct:true,why:"Bad deploys are mitigated by rollback; drift and provider incidents are not — rolling back a healthy release just muddies the timeline."},
 {t:"Promotions are the only cause of incidents.",why:"Drift and provider incidents arrive without any PR — that's why the check matters."},
 {t:"The registry is the fastest system to query.",why:"Speed is nice, but the reason is that the answer changes everything downstream."},
 {t:"It assigns blame early.",why:"Triage is about mitigation, not blame."}]},
{type:"tf",topic:"drift response",q:"When metrics sag gradually with no deploy and no provider errors, rolling back to last month's release is a sensible first move.",answer:false,
 why:"That's drift: the world changed, not the config. Yesterday's release faces the same today's-world — there is nothing to roll back to. The path is analysis and fix-forward: refreshed evals from current traffic, retuned prompts/retrieval, through the normal gate."},
{type:"mc",topic:"re-evaluation",q:"Why run BOTH a frozen eval suite and a refreshed suite sampled from recent traffic?",
 options:[
 {t:"The frozen suite catches the system changing under a fixed exam; the refreshed suite catches the world changing under a fixed system.",correct:true,why:"A single score can't disambiguate provider-side change from input drift. The pair can — and refreshed samples become the next suite version."},
 {t:"Two suites double the statistical power of one.",why:"They measure different things; it's disambiguation, not power."},
 {t:"The frozen suite is cheaper.",why:"Cost isn't the design reason."},
 {t:"Regulators require two suites.",why:"No such requirement — it's diagnostic design."}]},
{type:"mc",topic:"fake drift",q:"Monday's re-eval drops 6 points. What do you check first, and why?",
 options:[
 {t:"Whether the grader model or grader prompt changed — an unpinned grader manufactures fake drift across every score.",correct:true,why:"Costs nothing to check and invalidates everything downstream if true. Pin the grader id and version its prompt like any release artifact."},
 {t:"Whether users got worse at asking questions.",why:"Users don't regress in unison over a weekend."},
 {t:"The GPU temperature.",why:"Not a thing for API-served models, and not a scoring factor regardless."},
 {t:"Whether the score is in a new font.",why:"No."}]},
{type:"mc",topic:"chargeback",q:"If you move from showback to chargeback, which pricing rule protects the platform's purpose?",
 options:[
 {t:"Safety and quality machinery — eval runs, canaries, shadow traffic, guardrails — is in the flat platform fee, never billed per-use.",correct:true,why:"Bill evals per-run and you've created a financial incentive to skip the gate: the platform taxing the behaviour it exists to require."},
 {t:"Charge double for weekend usage.",why:"Arbitrary and unrelated to the incentive problem."},
 {t:"Bill everything per-use for maximum fairness.",why:"Precisely the design that makes teams skip evals to save money."},
 {t:"Make the cheapest model free.",why:"Invites volume abuse and doesn't address safety incentives."}]},
{type:"tf",topic:"handover",q:"An operational handover is complete when all the documents are written and shared.",answer:false,
 why:"The test is behavioural: the incoming team resolves a game-day incident using only the pack, with the outgoing owner out of the room. Untested runbooks are fiction; every question the newcomers ask becomes a runbook line, and a silent game day is the definition of done."},
{type:"short",topic:"incident classes",q:"Name the three AI production failure classes, one distinguishing signal for each, and the first move for each.",
 model:"Bad deploy: step-change onset aligned with a promotion in the registry, often schema or guardrail errors concentrated on one release — first move is rollback via the registry, then state decontamination, diagnosis after. Provider incident: taxonomy floods with provider/* errors across multiple capabilities and tenants simultaneously, confirmed by the provider status page — first move is engaging the degraded mode (evaluated failover, queue, or fail closed), since you can't fix their side. Drift: gradual sag in quality proxies (intervention rate, re-eval scores, cache hit rate) with no promotion and no errors — first move is analysis, not rollback, because yesterday's config faces the same changed world; confirm with frozen-vs-refreshed evals and fix forward.",
 rubric:["Correctly pairs onset shape/taxonomy with each class","Rollback + decontamination for bad deploy","Degraded mode for provider incident","Explicitly no-rollback, analyse-and-fix-forward for drift"]}
]);
