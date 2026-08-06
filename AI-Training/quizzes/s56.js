QUIZ.register("s56", [
{type:"mc",topic:"the order",q:"You're asked to walk through your background. What should the first sentence be about?",
 options:[
 {t:"Why AI projects fail — data access, evaluation, adoption — before any of your biography.",correct:true,why:"It's true, it's the claim your experience is evidence for, and it reframes you from career changer to specialist in the failure modes. Biography first makes your experience the thing to excuse."},
 {t:"How many years you've been a program manager.",why:"Leads with the thing they're worried about, and invites 'but have you done this professionally?'"},
 {t:"That you've been studying AI in your own time.",why:"Reads as effort rather than capability. Nobody hires the studying."},
 {t:"The technologies you've learned.",why:"A list, unfalsifiable, and identical to every other applicant's."}]},
{type:"mc",topic:"role targeting",q:"Which AI role is closest to a program manager's existing skill set?",
 options:[
 {t:"AI Program / Delivery Manager (TPM) — dependencies, governance and stage gates, with AI literacy added.",correct:true,why:"Least change and immediately credible. Track 8 is essentially program management applied to AI, which is why switchers often find it the easiest track in the course."},
 {t:"ML Engineer.",why:"Years of modelling depth, and it isn't what your existing experience is worth. Poor fit."},
 {t:"AI Solution Engineer.",why:"Reachable in four to six months of genuine work, but it's the slowest of the good options — and it's the one people default to because it sounds hardest."},
 {t:"AI Researcher.",why:"A different career with a different entry path."}]},
{type:"multi",topic:"what transfers",q:"Which parts of program management experience genuinely map to the JD? Select all that apply.",
 options:[
 {t:"Getting data access approved across business units",correct:true,why:"Usually the longest lead time in an AI project and it appears on no plan. It's organisational, not technical."},
 {t:"Handover and adoption — getting another team to own something",correct:true,why:"This is precisely the POC-to-production metric the role is measured on."},
 {t:"Vendor evaluation and total cost of ownership",correct:true,why:"Maps directly onto 'evaluate emerging frameworks for enterprise adoption' and the technology scorecard."},
 {t:"Knowing which technical problems are actually hard",why:"This is the thing that doesn't transfer, and it's the credibility killer. You can only get the calibration by building something."}]},
{type:"tf",topic:"CV",q:"'Completed a comprehensive AI engineering course covering RAG, agents and evaluation' is a strong CV line.",answer:false,
 why:"It's unfalsifiable, undifferentiated — the market is full of people who have — and it carries no information. Replace it with what the course produced: the system, the users, the measured before-and-after. The course is how you got the evidence; the evidence is what gets read."},
{type:"mc",topic:"proving it",q:"An interviewer asks how they know you can actually code. What's the right move?",
 options:[
 {t:"Answer with an object — a repo that runs from a clone, then walk through one non-obvious decision in it.",correct:true,why:"A claim invites scrutiny you can't win with words. An artefact makes the argument you can't credibly make about yourself, and one technical decision explained well settles it."},
 {t:"List the languages and frameworks you've used.",why:"A list is a claim. It doesn't distinguish you from anyone who read the same documentation."},
 {t:"Explain how much of the course you completed.",why:"Effort, not capability."},
 {t:"Offer to take a take-home test.",why:"Fine as a fallback, but you already have the artefact — lead with it rather than deferring."}]},
{type:"mc",topic:"honesty",q:"Why is overclaiming technical depth worse than failing the interview?",
 options:[
 {t:"The worst outcome is passing into a job you can't do.",correct:true,why:"Expensive for you and for them, and recoverable for neither. Naming the gap and showing the work that closed it is both more honest and more persuasive."},
 {t:"Interviewers always detect it.",why:"They often do, but that's not the strongest reason."},
 {t:"It's against most companies' policies.",why:"Not a policy question."},
 {t:"You'd have to keep up the pretence.",why:"True and secondary to simply not being able to do the work."}]},
{type:"multi",topic:"internal moves",q:"Which moves can a program manager start this month with no new technical skill? Select all that apply.",
 options:[
 {t:"Own the AI intake and stage-gate review process",correct:true,why:"Almost no organisation has one, it's visibly needed, and it makes you the person who knows every AI initiative in the company."},
 {t:"Build the model inventory",correct:true,why:"A spreadsheet plus conversations — your native format — and everyone needs one."},
 {t:"Build the golden eval set the team never built",correct:true,why:"Mostly domain judgement and organisation rather than coding, and it's the highest-leverage artefact in the course."},
 {t:"Rewrite the retrieval pipeline to use hybrid search",why:"Genuinely requires the technical skill. Not a this-month move."}]},
{type:"mc",topic:"the 90-day plan",q:"What makes the third month of a 90-day plan the important one for a switcher?",
 options:[
 {t:"It's the contribution the engineers on the team probably wouldn't make — where your background stops being a caveat.",correct:true,why:"The first two months should look like what a strong engineer would also do, which proves you belong. The third proves you add something they don't have."},
 {t:"It's when you'd ship your biggest technical change.",why:"Ambitious and the wrong signal — a large change at 90 days reads as not having learned the system."},
 {t:"It's when probation typically ends.",why:"Administrative, not a design principle for the plan."},
 {t:"It's when you'd start managing people.",why:"You've moved to a hands-on role. This would undercut the whole positioning."}]},
{type:"tf",topic:"seniority",q:"If the honest answer to 'won't you miss managing?' is yes, you should avoid saying so.",answer:false,
 why:"It's information rather than a weakness — it means the TPM or product route is a better target. Saying so raises your credibility even if it costs you that specific job, because a hiring manager who has watched a senior hire disengage after eight months will take you more seriously for having thought about it."},
{type:"short",topic:"positioning",q:"Give the strongest thing a switcher can say that an experienced engineer usually can't — and say why it works.",
 model:"Something like: 'the reason your last three AI pilots didn't ship probably wasn't technical, and I've spent years on the part that was.' It works because it's true and because most engineers have never had to get data access approved across business units, chair a steering committee, or kill a project at a gate — so it isn't a claim they can match. Crucially it only lands paired with a working artefact: without one it's a PM explaining why technical skill matters less than it does, which reads as an excuse. With one, it reframes me from a candidate with a gap into a candidate with a rare combination.",
 rubric:["States the failure-modes claim concretely","Explains why engineers can't match it","Notes the artefact is required for it to land","Avoids disparaging engineering skill"]}
]);
