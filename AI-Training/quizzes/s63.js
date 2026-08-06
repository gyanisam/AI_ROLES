QUIZ.register("s63", [
{type:"mc",topic:"workflow vs agent",q:"In Anthropic's framing, what actually distinguishes an agent from a workflow?",
 options:[
 {t:"Who owns control flow — in a workflow your code sequences the steps; in an agent the model directs its own process.",correct:true,why:"Not sophistication, not tool count. Control flow ownership decides who owns the failure modes, which is why the distinction drives everything downstream."},
 {t:"Agents use tools; workflows don't.",why:"Workflows use tools constantly — a routing step or a chained step can call any tool. Tool use isn't the dividing line."},
 {t:"Agents use bigger models.",why:"Model size is orthogonal. A workflow step can use the strongest model; an agent can run on a small one."},
 {t:"Workflows are single API calls.",why:"Workflows can have many calls — chaining, routing, parallelisation, orchestrator-workers are all multi-call workflows."}]},
{type:"mc",topic:"when not",q:"A stakeholder describes the task as: 'extract invoice fields, validate against the PO, post to the ERP, email exceptions to finance'. Best response?",
 options:[
 {t:"Build a workflow — the description itself enumerates the steps, so code should own the sequence.",correct:true,why:"If the request lists the steps, the request is a workflow. Cheaper, faster, debuggable, and every failure is attributable to a step."},
 {t:"Build an agent — it involves multiple systems.",why:"Touching multiple systems doesn't require model-owned control flow. The path is fixed."},
 {t:"Build an agent, but add a human gate on every step.",why:"A gate on every step means the autonomy was wrong to begin with — that's a workflow with extra latency."},
 {t:"Decline — LLMs shouldn't touch financial systems.",why:"Overcorrection. With validation steps and gated posting this is a routine, safe workflow use case."}]},
{type:"multi",topic:"when not",q:"Which are legitimate reasons NOT to build an agent? Select all that apply.",
 options:[
 {t:"The steps can be enumerated in advance",correct:true,why:"Then a workflow gives the same result with less cost, latency and failure surface."},
 {t:"Errors are expensive and hard to reverse",correct:true,why:"Per-step error rates compound — 95% per decision is ~60% over ten. If mistakes can't be undone, autonomy is unaffordable."},
 {t:"You cannot describe what a successful trajectory looks like",correct:true,why:"No eval plan means no way to validate, detect regressions, or earn more autonomy. It's the hard gate in the brief."},
 {t:"The task requires calling more than three tools",why:"Tool count is not a disqualifier in either direction. Workflows and agents can both use many tools."}]},
{type:"mc",topic:"error compounding",q:"An agent is 95% reliable per decision. Over a 10-decision trajectory, roughly how reliable is it?",
 options:[
 {t:"About 60% — 0.95 to the tenth power.",correct:true,why:"Errors compound multiplicatively across steps. This is the core math behind step limits, gates before consequences, and preferring short trajectories."},
 {t:"Still 95% — reliability is per-task.",why:"Each decision is a chance to go wrong; they multiply, not average."},
 {t:"About 85%.",why:"0.95^10 ≈ 0.599. Intuition consistently overestimates compound reliability."},
 {t:"It can't be estimated.",why:"It's an estimate, not a proof — but the multiplicative model is exactly the right first approximation."}]},
{type:"mc",topic:"autonomy",q:"Why does the track recommend shipping one autonomy level lower than you think you need?",
 options:[
 {t:"Moving up later is a small change justified by clean eval evidence; moving down happens after an incident, in public.",correct:true,why:"Autonomy is earned with evidence. The asymmetry between a routine upgrade and an emergency downgrade is the whole argument."},
 {t:"Lower levels are always cheaper to run.",why:"Sometimes true, but not the reason — a gated agent can cost more in human time than an autonomous one."},
 {t:"Models can't handle higher levels yet.",why:"Capability varies by task; the recommendation is about risk management, not a blanket capability claim."},
 {t:"Users prefer supervised systems.",why:"Users mostly prefer whatever works. The argument is operational, not preference-based."}]},
{type:"multi",topic:"design brief",q:"Which sections belong in the one-page agent design brief? Select all that apply.",
 options:[
 {t:"Stop conditions — step, cost and time budgets plus escalation behaviour",correct:true,why:"An agent without stop conditions is an unbounded liability. One of the three sections nobody wants to write and everyone needs after an incident."},
 {t:"An eval plan with a shipping bar, written before the agent is trusted",correct:true,why:"Defining success while you still can. If this section can't be filled, the project should stop."},
 {t:"A cost ceiling computed from expected p95 trajectories",correct:true,why:"Computed now, from steps × growing context — not discovered on the first invoice."},
 {t:"The full source code of each tool",why:"The brief is one page and pre-code. Tools appear as name, purpose, and risk class — implementation comes in the build stage."}]},
{type:"mc",topic:"risk classes",q:"Which tool is correctly classified as irreversible?",
 options:[
 {t:"send_email — a human has read it; deleting doesn't un-send it.",correct:true,why:"Communication to humans can't be recalled. Irreversible actions get a human gate enforced in the executor, always."},
 {t:"save_draft_summary to a review table.",why:"A reversible write — that's the point of the drafts-table design: the sandbox makes the write safe."},
 {t:"search_guidelines.",why:"Read — no state change. Its risk is on the input side: what it fetches enters context."},
 {t:"update_crm_field with the prior value recorded.",why:"With the old value logged it's undoable — a write. Without that record it drifts toward irreversible."}]},
{type:"tf",topic:"enforcement",q:"Writing 'never delete records' in the system prompt is an acceptable way to enforce a permission boundary.",answer:false,
 why:"The prompt is a request, not a control — the model can be confused or injected into ignoring it. A boundary is real only if the executor refuses the call regardless of what the model asks. Prompt guidance is UX, not security."},
{type:"tf",topic:"cost",q:"Agent cost grows roughly linearly with the number of steps, since each step is one API call.",answer:false,
 why:"The full conversation is resent every step and grows each step, so input tokens — and cost — grow roughly quadratically with trajectory length. This is why result trimming and prompt caching matter more than per-call price."},
{type:"short",topic:"judgement",q:"A director wants 'an autonomous agent handling our customer refunds end-to-end'. Sketch your response using this stage's frameworks.",
 model:"First the workflow test: refund handling is largely enumerable — verify eligibility, check amount against policy, process, notify — so most of it should be a workflow with the model doing extraction and drafting. Second, risk classes: issuing a refund is money movement, effectively irreversible, so at minimum it's gated — auto-approve within a policy bound (e.g. ≤$50) enforced in code, human approval beyond. Third, autonomy ladder: start at L2/L3 — agent investigates and drafts, human approves payment — and propose earning autonomy with evidence: an eval set including trap cases (ineligible claims, injection attempts via ticket text), an intervention-rate target, and a review after a defined period. Frame it as an upgrade path, not a refusal.",
 rubric:["Applies the enumerable-steps / workflow test","Classifies the refund as irreversible or gated with enforcement in code","Proposes starting at a lower autonomy level with an evidence-based upgrade path","Mentions an eval plan or trap cases as the gate"]}
]);
