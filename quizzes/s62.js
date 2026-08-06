QUIZ.register("s62", [
{type:"mc",topic:"intake",q:"Which intake question does the most filtering, and why?",
 options:[
 {t:"\"Which decision changes, and what would the person do differently?\" — if nothing changes there is nothing to measure and no benefit to realise.",correct:true,why:"The cheapest possible kill, and it filters the largest category of bad requests. It also reframes the conversation: a requester asking for a chatbot has to describe a decision and a person, and often the answer is a missing report."},
 {t:"\"Why now?\"",why:"Useful context — deadline, regulation, competitor or enthusiasm all need different handling — but it doesn't filter."},
 {t:"\"What is your budget?\"",why:"Tells you about appetite, not viability. A funded bad idea is still a bad idea."},
 {t:"\"Which model should we use?\"",why:"Far too early, and not a question the requester can answer meaningfully."}]},
{type:"multi",topic:"business case",q:"Which lines are usually missing from an AI business case? Select all that apply.",
 options:[
 {t:"The cost of false positives",correct:true,why:"Benefit calculations routinely assume the system is always right. The reviewer time spent on false alarms is a real cost."},
 {t:"An explicit refusal to claim benefit for the cases still missed",correct:true,why:"If the operating point catches 70%, claiming benefit on 100% of cases is the most common overstatement in these documents."},
 {t:"The ongoing cost to operate, monitor and re-evaluate",correct:true,why:"Inference and monitoring are a run rate, not a one-off — and unlike software, success increases the bill."},
 {t:"The build cost in person-weeks",why:"This one is nearly always present. It's the smallest of the four numbers and gets the most attention."}]},
{type:"mc",topic:"status reporting",q:"Your report says \"answer quality is now 84%, up from 79%.\" What is the most important omission?",
 options:[
 {t:"The baseline, and whether the movement came from the system or from the test set changing.",correct:true,why:"84% against a 61% manual baseline means something; 84% alone doesn't. And five points on a different set of cases is not an improvement — only you know which it was, so only you can state it."},
 {t:"The name of the model used.",why:"Tooling detail. It doesn't change what the number means."},
 {t:"The training time.",why:"Irrelevant to whether the system should progress."},
 {t:"The number of engineers on the team.",why:"A resourcing fact, not a quality one."}]},
{type:"mc",topic:"escalation",q:"The engineering lead asks you to choose the refusal threshold — refuse more and be right more often, or answer more and be wrong more often. What's the right response?",
 options:[
 {t:"Get it decided by the business or clinical owner who can price the two harms against each other, and refuse to let a library default settle it.",correct:true,why:"It's a trade between an unhelpful refusal and a confident wrong answer. An engineer can describe the trade-off at every operating point and genuinely cannot price the two harms — and shouldn't be asked to carry that."},
 {t:"Let engineering decide — they understand the model best.",why:"Understanding the curve is not the same as being able to price a patient harm against a clinician's wasted minute. This is how a default becomes policy by silence."},
 {t:"Choose it yourself, since governance is your accountability.",why:"Closer, but on a clinical-risk trade the right decider is usually the clinical lead. Your job is making sure it's decided by the right person."},
 {t:"Defer it until after launch and tune with real data.",why:"Launching means the threshold is already in force. Deferring the decision doesn't avoid making one."}]},
{type:"mc",topic:"estimating",q:"A sponsor wants a fixed date and cost for the whole initiative. What's the right structure?",
 options:[
 {t:"Fund framing and feasibility as a time-boxed option, build and evaluation as a range with a re-forecast at the baseline gate, transition as a conventional estimate, and monitoring as a standing run rate.",correct:true,why:"You cannot estimate a phase whose possible output is “the signal isn't there”, so change the funding instrument rather than inventing a date. Transition genuinely can be estimated — and should be, because it's usually the biggest phase."},
 {t:"Give a single date with a large contingency.",why:"Contingency hides the real problem: you're committing to proceed regardless of what feasibility finds."},
 {t:"Refuse to estimate anything until the POC is complete.",why:"Not viable in a funded organisation, and it isn't necessary — three of the four phases can be committed to in some form."},
 {t:"Estimate from the vendor's implementation timeline.",why:"It excludes your data access, your integration and your evaluation, which is where the time actually goes."}]},
{type:"tf",topic:"artefacts",q:"The model inventory is the artefact a new AI program manager should usually build first.",answer:true,
 why:"It's the fastest route to being obviously useful: in most organisations nobody can currently list what's running, who owns each system and when it was last evaluated — and the blank “last evaluated” column becomes the evidence for every governance change proposed later. It's also an inventory rather than a process, which matters in week one: it gathers evidence without imposing structure you haven't yet earned the standing to impose, and it steps on nobody's existing job."},
{type:"multi",topic:"AI RAID rows",q:"Which risks belong in an AI RAID log but not in a typical software one? Select all that apply.",
 options:[
 {t:"The label isn't available at decision time",correct:true,why:"Invalidates the initiative rather than delaying it. Closed by the gate 2 assessment, after which it's a fact rather than a risk."},
 {t:"A vendor changes the model behind the API",correct:true,why:"Your system's behaviour changes with no commit of yours. Mitigated by a prompt regression suite in CI."},
 {t:"Cost scales with usage rather than with build",correct:true,why:"Success increases the bill — unlike software, where success is nearly free. Needs spend caps and cost-per-request tracking from day one."},
 {t:"A key developer leaves the team",why:"A real risk and a standard one. It appears on every software RAID log already."}]},
{type:"mc",topic:"stakeholders",q:"When should security and privacy be engaged on an AI initiative?",
 options:[
 {t:"Before the vendor is chosen — prompts and traces are a new data path their existing controls don't cover.",correct:true,why:"Discovering at gate 7 that the vendor's data-use terms are unacceptable means a rebuild. Late engagement here is one of the most expensive sequencing errors available."},
 {t:"At the production gate, as part of the launch checklist.",why:"By then the vendor, the architecture and the data flows are committed."},
 {t:"Only if PHI or PII is involved.",why:"You often don't know what will end up in a prompt or a log until you look — and that determination is itself something to do early."},
 {t:"After the POC proves value, to avoid wasting their time.",why:"A common and costly instinct. The POC usually establishes the data path that then can't be changed."}]},
{type:"mc",topic:"adoption",q:"What's the expectation-setting move that most protects adoption?",
 options:[
 {t:"Saying, before launch and repeatedly, \"this will be wrong sometimes — here is how often, the kind of wrong, and what to do when it happens.\"",correct:true,why:"Oversold systems get abandoned after the first visible error; systems whose failure mode was described in advance survive it. It's an adoption intervention entirely within your control."},
 {t:"Emphasising the accuracy figure in the launch communication.",why:"Sets up exactly the surprise that destroys trust, and an unqualified figure invites the wrong mental model."},
 {t:"Waiting until the system is reliable enough not to need caveats.",why:"That state doesn't arrive. Probabilistic systems are wrong sometimes by nature."},
 {t:"Routing all errors to a support team so users don't see them.",why:"Users see the output. Hiding the error channel removes your best source of golden-set cases."}]},
{type:"short",topic:"first month",q:"Describe what you'd do in your first month as an AI program manager, and one thing you'd deliberately not do.",
 model:"Two inventories and no new process. First the model inventory: what's running, who owns it, what it's for, when it was last evaluated, what it costs per month. In most organisations nobody can currently produce that, the last-evaluated column comes back blank, and that single artefact makes me useful immediately while becoming the evidence for every governance change I propose later. It's also an inventory rather than a process, so it steps on nobody's job. Second, the intake register, because until I can see the whole demand I'm governing a subset and there are almost always initiatives in flight nobody official knows about. I'd also read the actual evaluation numbers for the two furthest-along initiatives rather than the decks. What I'd deliberately not do is introduce a gate model, even though designing them is my core skill. In week two I'd have the skill and not the standing, and a correct process imposed early gets complied with rather than adopted. By month three the proposal is “two of our six initiatives can't state a baseline” — an argument from our own evidence, rather than an appeal to best practice.",
 rubric:["Starts with inventories rather than process","Explains why the inventory is both useful and low-friction","Explicitly declines to impose a gate model early","Gives the standing-versus-skill reason","Shows the evidence-then-proposal sequence"]}
]);
