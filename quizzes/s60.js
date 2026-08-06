QUIZ.register("s60", [
{type:"mc",topic:"sequence",q:"Why must data feasibility come before design in an AI initiative, when the equivalent work comes after in software?",
 options:[
 {t:"In software the requirement determines the design; in AI the data determines what is achievable at all, so a design committed first may be undeliverable at any budget.",correct:true,why:"No amount of effort creates signal that isn't there. Moving this gate earlier prevents more waste in a typical portfolio than every other governance change combined."},
 {t:"Because data engineers are usually the bottleneck resource.",why:"Often true and irrelevant to the ordering argument — that's a scheduling issue, not a feasibility one."},
 {t:"Because regulators require a data assessment before design.",why:"Some do, but the reason to do it is that the design is otherwise unfounded."},
 {t:"It doesn't have to — it can run in parallel with design.",why:"Parallel means the design proceeds on an assumption. When feasibility fails, the design is wasted."}]},
{type:"mc",topic:"gate evidence",q:"Your existing quality gate says \"all tests pass.\" What replaces it for AI work?",
 options:[
 {t:"Probabilistic acceptance criteria against a named golden set, plus the per-category breakdown and a failure catalogue.",correct:true,why:"There is no pass/fail — the system is right 87% of the time and the interesting question is which 13%. An average can hide a category at zero, so the breakdown is the gate, not the headline."},
 {t:"A single agreed accuracy threshold.",why:"A single number hides the distribution. A system averaging 94% can be at zero on the highest-risk category."},
 {t:"Business UAT sign-off on a demo.",why:"A good demo and a 60% real-world hit rate look identical for twenty minutes. Shadow mode is the honest version."},
 {t:"The engineering team's own confidence rating.",why:"Not evidence, and the people closest to it are the least able to see its blind spots."}]},
{type:"multi",topic:"gate 1",q:"What belongs in the gate 1 (framing) deliverable? Select all that apply.",
 options:[
 {t:"The decision this changes, and who makes it today",correct:true,why:"If no decision changes, there is nothing to measure and the cheapest kill is available right here."},
 {t:"The current baseline number — or an explicit statement that it's unknown",correct:true,why:"Without a baseline no later number means anything. If it's unknown, establishing it IS the gate 1 deliverable."},
 {t:"The kill criteria, with numeric triggers",correct:true,why:"Written now or never. After six months the conversation is about sunk cost and the honest answer becomes unsayable."},
 {t:"The model architecture and framework choice",why:"Far too early, and not a governance concern. You don't yet know whether the data supports any model."}]},
{type:"mc",topic:"baseline gate",q:"At gate 4 a three-rule heuristic already catches 71% of the cases you care about. What's the right response?",
 options:[
 {t:"Treat it as a success, ship it if it's sufficient, and re-set the bar — the question is now whether a model beats 71% by enough to justify its cost and operational burden.",correct:true,why:"Often it doesn't. The heuristic is cheaper, explainable, doesn't drift, and it's also your rollback path at gate 7. The failure mode is treating “we didn't need AI” as an embarrassment, because then nobody reports it."},
 {t:"Discard it — a heuristic isn't a real solution and the initiative is about AI.",why:"This is how organisations build models they don't need. The mandate is the decision, not the technique."},
 {t:"Use it as a feature inside the model.",why:"Sometimes sensible technically, but it dodges the governance question of whether the model is needed at all."},
 {t:"Skip to gate 6 since the problem is clearly tractable.",why:"The baseline being strong makes evaluation more important, not less — the margin is now what's under scrutiny."}]},
{type:"tf",topic:"production transition",q:"Moving an AI POC to production is best planned as a hardening phase at the end of the build.",answer:false,
 why:"It's usually the largest single phase — permissions, monitoring, cost, operability, rollback, integration. Estimating it as a 20% tail is precisely why AI programmes have a reputation for late surprises, and it makes gate 7 the most expensive place to discover a blocker. Fund it as a phase in its own right."},
{type:"mc",topic:"no permanent done",q:"Why is closing the programme at go-live worse for AI than for conventional software?",
 options:[
 {t:"Performance degrades with no code change and the failure is silent — nothing throws an error when a model gets quietly worse.",correct:true,why:"Distribution shift, user adaptation, an upstream format change or a vendor model update all change behaviour without a commit. So monitoring needs an owner, a cadence and funding as delivery."},
 {t:"AI code has more bugs than conventional code.",why:"Not the argument. The problem is degradation without any change, which testing cannot catch."},
 {t:"Because AI systems are always experimental.",why:"Too vague to act on, and it isn't true of a well-governed production system."},
 {t:"Because the vendor contract requires ongoing review.",why:"Sometimes, but the reason is technical rather than contractual."}]},
{type:"mc",topic:"kill criteria",q:"Which kill criterion is described as the one people argue with hardest?",
 options:[
 {t:"Adoption fails in the pilot — the intended users don't use it, even though every technical number is good.",correct:true,why:"Because the technical evidence all looks positive, so the failure feels unfair. It's still a kill signal: a system nobody uses delivers nothing regardless of its score."},
 {t:"Data readiness fails with no owner for remediation.",why:"A genuine criterion, and easier to accept because the blocker is concrete and visible."},
 {t:"The model can't beat the baseline.",why:"Uncomfortable, but the evidence is unambiguous once the baseline exists."},
 {t:"Unit economics don't close.",why:"Argued about, but arithmetic tends to settle it."}]},
{type:"mc",topic:"scaling governance",q:"A two-week prompt improvement to an internal summarisation tool needs governing. How many of the eight gates apply?",
 options:[
 {t:"About three — framing, evaluation, production — but never drop the baseline or the per-category breakdown.",correct:true,why:"Governance disproportionate to risk gets routed around, and then you have less control than if you'd asked for less. The two things that stay at any size are cheap and are the difference between knowing and believing."},
 {t:"All eight — consistency is what makes governance credible.",why:"This is how governance becomes a tax. Scale ceremony to risk and reversibility."},
 {t:"None — small changes should be ungoverned.",why:"Then nobody knows whether the change helped, and prompt changes can move behaviour substantially."},
 {t:"Only the production gate.",why:"Skips the evaluation, which is the one that tells you whether the change was an improvement at all."}]},
{type:"mc",topic:"change control",q:"A vendor updates the model version behind your API. From a governance standpoint, what has happened?",
 options:[
 {t:"Your system's behaviour changed without a commit, so it requires re-evaluation like any other change.",correct:true,why:"Conventional change control watches code. In AI, behaviour also changes when the prompt changes, when the model version moves under you, or when the data shifts — none of which appear in a repository."},
 {t:"Nothing — the interface is unchanged, so it's not a change.",why:"The interface is unchanged and the outputs may not be. This is exactly the blind spot."},
 {t:"It's the vendor's risk under the contract.",why:"Contractually arguable, operationally irrelevant — your users get the new behaviour either way."},
 {t:"It's an improvement by definition, so no action is needed.",why:"Newer is not automatically better for your specific task and prompt. That's an empirical question."}]},
{type:"short",topic:"lifecycle",q:"Name the two structural differences between the AI lifecycle and the SDLC that most change how you govern, and say what each one changes.",
 model:"First, data feasibility comes before design rather than after. In software the requirement determines the design and you build the data model to serve it; in AI the data determines what is achievable at all, so a design committed before feasibility can be undeliverable at any budget — and you typically find out a quarter or two later. The governance change is a data readiness gate before design, funded as a time-boxed option with an explicit right to stop, asking whether we can access it, whether it is labelled, and whether the answer is present at all. Second, there is no permanent done. An AI system degrades with no code change — distribution shift, user adaptation, an upstream format change, a vendor model update — and the failure is silent because nothing raises an error. The governance change is that monitoring and re-evaluation become a funded delivery obligation with a named owner and a cadence, rather than support, and that the recurring review asks for drift, cost against forecast, and the date of the last real re-evaluation.",
 rubric:["Names data feasibility before design and explains the causal reason","Names the absence of a permanent done state","Gives the governance consequence for each, not just the observation","Mentions silent failure or the lack of an error signal"]}
]);
