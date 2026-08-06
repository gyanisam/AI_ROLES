QUIZ.register("s59", [
{type:"mc",topic:"role choice",q:"Why is AI Program / Delivery Manager usually a better target for a program manager than the hands-on engineering role?",
 options:[
 {t:"Roughly 70% of it is the job they already do, and the remaining gaps are a nameable, finishable list.",correct:true,why:"Dependencies, governance, gates, business cases, vendor evaluation and handover all transfer unchanged — and those are the areas AI programmes actually fail in. The gap is about eight specific things, not a second career."},
 {t:"It pays better.",why:"Varies by organisation and isn't the deciding factor. Choose on what your Tuesday looks like."},
 {t:"It requires no technical knowledge.",why:"It requires deep assessment literacy — target 3 out of 3 on lifecycle, data readiness and evaluation. What it doesn't require is building."},
 {t:"It's a stepping stone to the engineering role.",why:"It usually isn't. If you actually want to build, this route is a comfortable detour that can last years."}]},
{type:"mc",topic:"study focus",q:"You have four weeks before an interview for an AI program manager role. Which gaps do you close first?",
 options:[
 {t:"Lifecycle, data readiness and evaluation — the three you'd be doing daily.",correct:true,why:"They're the ones an interviewer probes, and being vague on them ends the conversation. Unit economics, architecture and calibration can honestly be described as in progress."},
 {t:"Architecture and unit economics.",why:"Both target 2 rather than 3 for this role. Useful, not first."},
 {t:"Learn to train a model end to end.",why:"You'll be paid to assess work, not do it. Depth on evaluation beats a shallow ability to write model code."},
 {t:"All eight equally.",why:"Four weeks spread across eight areas produces eight superficial answers. The role is deliberately deep in some places and shallow in others."}]},
{type:"multi",topic:"what transfers",q:"Which of these transfer from program management to an AI program manager role essentially unchanged? Select all that apply.",
 options:[
 {t:"Dependency and risk management",correct:true,why:"Unchanged. What changes is that the RAID log gains AI-specific rows like drift and prompt injection."},
 {t:"Stage gates and governance",correct:true,why:"The mechanism transfers; the gate questions and the sequence need modifying (Stage 60)."},
 {t:"Vendor evaluation and procurement",correct:true,why:"Directly reusable, and most engineers are worse at it than you are."},
 {t:"Judging whether an evaluation result is trustworthy",why:"This is gap 3 — one of the eight things that has to be acquired, and the one that most defines the role."}]},
{type:"mc",topic:"the credibility gap",q:"Which gap is described as the credibility gap, and why?",
 options:[
 {t:"Knowing what's genuinely hard versus what sounds hard — because it gets tested without being asked directly.",correct:true,why:"Confidently agreeing that something easy is hard, or that something hard is easy, is the clearest outsider signal, and you'll do it in the first ten minutes unless the calibration was built deliberately."},
 {t:"Unit economics, because executives always ask about cost.",why:"Important and learnable from reading. It isn't the one that exposes you."},
 {t:"Architecture, because you'll be asked to draw a diagram.",why:"Target for this role is 2 — enough to scope, not to design."},
 {t:"AI-specific risk, because governance is the job.",why:"Central to the role, but it's knowledge rather than calibration. You can study your way to a 3."}]},
{type:"tf",topic:"honest gaps",q:"With enough reading, all eight gaps can be closed without ever building anything.",answer:false,
 why:"Two resist reading. Calibration on effort comes from watching work happen — having personally waited for a re-index gives you an instinct being told never provides. And the instinct to distrust a good number comes from building something that scored 0.97 and then finding the leaked column. That's why the course keeps a capstone even for a governing role: afterwards you ask for the baseline reflexively rather than because a checklist prompted you, and the difference is visible in an interview."},
{type:"mc",topic:"evaluation literacy",q:"A delivery lead reports \"the model is 94% accurate, we're ready for the production gate.\" What's your first question?",
 options:[
 {t:"What's the baseline — what does the current rule or the majority class score?",correct:true,why:"If 91% of cases are the negative class, always answering “no” scores 91% and the model is three points over nothing. Without the comparison the number isn't a result at all."},
 {t:"Which model architecture did you use?",why:"Tooling trivia. Reveals nothing about whether the system works, and signals the opposite of depth."},
 {t:"Can we get it to 97%?",why:"Accepts the number as meaningful and asks for more of it. On an imbalanced problem accuracy is nearly blind to the thing you care about."},
 {t:"How long did training take?",why:"Irrelevant to whether the gate should pass."}]},
{type:"mc",topic:"evidence",q:"Which artefact is described as the most persuasive thing a non-engineer can bring to an interview for this role?",
 options:[
 {t:"A data readiness assessment for a real dataset, ending in a go / no-go with named owners.",correct:true,why:"Unfakeable — you can only write it if you went and looked — and it ends in a decision rather than a description, which is what the role is for. Almost no candidate brings one."},
 {t:"A certificate from a recognised AI course.",why:"Nobody is convinced by a certificate. It shows attendance rather than judgement."},
 {t:"A trained model with a high accuracy score.",why:"Competes on the dimension where your experience counts for least — and an unexamined accuracy score is the thing you're meant to be able to challenge."},
 {t:"A reading list of papers you've worked through.",why:"Input, not output. Nothing about it demonstrates you can make a call."}]},
{type:"mc",topic:"first 90 days",q:"You're 30 days into an AI program manager role and can see there's no gate model. Designing gate models is your core skill. Do you propose one?",
 options:[
 {t:"Not yet — spend those days finding the specific evidence, then propose it in month three justified by what you found.",correct:true,why:"“Two of our six initiatives can't state a baseline” is an argument; “NIST recommends” is not. Best practice proposed on arrival will be correct and resented, and you'll have spent your one arrival credit on process."},
 {t:"Yes — it's the visible contribution you were hired for and delay wastes time.",why:"The characteristic switcher mistake. Structure imposed before understanding gets complied with rather than adopted."},
 {t:"No — wait until you're technically fluent, about a year.",why:"Overcorrection. Months, not a year, and the inventory work starts on day one."},
 {t:"Escalate the absence of governance to your own manager.",why:"Makes it someone else's problem and signals you won't own things."}]},
{type:"mc",topic:"honest limits",q:"What question best reveals whether an AI program manager role has real authority or is a rubber stamp?",
 options:[
 {t:"\"When did you last stop an AI initiative, and at which gate?\"",correct:true,why:"A portfolio that has never killed anything either has extraordinary luck or gates without teeth. If the answer is never, the role is administrative and career-limiting."},
 {t:"\"How many AI initiatives are in flight?\"",why:"Tells you about volume, not authority. A large ungoverned portfolio is exactly the rubber-stamp scenario."},
 {t:"\"What's the AI budget?\"",why:"Useful context, but a large budget with no kill criteria is the problem rather than the reassurance."},
 {t:"\"Which frameworks do you follow?\"",why:"Anyone can name NIST. Whether a gate has ever fired is the behavioural evidence."}]},
{type:"short",topic:"the reframe",q:"An interviewer says: \"but you've never built an AI system.\" Give your answer.",
 model:"I'd concede it precisely first, because a candidate who won't concede it is a candidate whose other claims now need checking. Correct — and I wouldn't claim otherwise. I've built a small RAG prototype to understand where the effort actually goes, which is why I know document parsing and permissions are usually the project rather than the model. What I bring is the half that AI initiatives actually fail on: data access, success criteria nobody defined, evaluation that never happened, and handovers no team agreed to own. Those are program management failures and I've spent years on that class of problem. And I've been deliberate about the assessment skills specifically, because I'd be gating this work rather than building it — I can run a data readiness assessment, and I can read an evaluation report and ask for the baseline and the per-category breakdown. Here's an assessment I ran. Then hand over the artefact.",
 rubric:["Concedes the gap plainly before reframing","Names the organisational failures as the reason to hire them","Claims assessment literacy rather than building ability","Points to a concrete artefact","Does not overclaim technical depth"]}
]);
