QUIZ.register("s57", [
{type:"mc",topic:"what changes",q:"What is an engineering manager accountable for that a program manager isn't?",
 options:[
 {t:"People growing, and technical outcomes being sound.",correct:true,why:"Delivery mechanics look identical; the accountability underneath is different. Failure looks like quiet attrition and technical decisions nobody challenged, not slipped dates."},
 {t:"Delivery dates.",why:"You were already accountable for those. That's the part that transfers."},
 {t:"Stakeholder communication.",why:"Also transfers — and delegating it is how your seniors get visible."},
 {t:"Reporting and governance.",why:"Your existing strength, and part of the comfortable 70%."}]},
{type:"mc",topic:"the 70% trap",q:"You arrive able to run the roadmap, standups, reporting and stakeholder comms from week one. Why is that a risk?",
 options:[
 {t:"Doing the 70% you're already good at feels like doing the job, so the 30% that decides whether you're good never gets built.",correct:true,why:"Technical judgement and people development are the difference between a competent coordinator with a manager title and an engineering manager. Spend the first months on the part you can't yet do."},
 {t:"It makes the team think you're overqualified.",why:"Not the failure mode."},
 {t:"It duplicates the previous manager's work.",why:"Possibly, but incidental."},
 {t:"It leaves no time for coding.",why:"Most good engineering managers write little code. That isn't the gap."}]},
{type:"mc",topic:"technical bar",q:"What's the right target for an engineering manager's technical depth?",
 options:[
 {t:"Un-bluffable — you can read a PR and ask a question that lands, run the eval and challenge the number, and tell what's genuinely hard.",correct:true,why:"You don't need to be the best engineer in the room. You need to be unable to be fooled by a confident argument, because otherwise decisions get made by whoever is most assertive."},
 {t:"Strongest engineer on the team.",why:"Leads to the bottleneck failure — reviewing every PR, keeping the interesting problems, nothing shipping while you're away."},
 {t:"Enough to follow the standup.",why:"That's the non-technical-manager failure. The team will route around you on anything that matters."},
 {t:"None — management is a people discipline.",why:"On an AI team especially, a manager who can't challenge an eval number is a manager whose team can ship a regression for a quarter."}]},
{type:"multi",topic:"un-bluffable",q:"Which questions demonstrate un-bluffable depth on an AI team? Select all that apply.",
 options:[
 {t:"\"What's the base rate?\" when someone reports accuracy",correct:true,why:"On an imbalanced problem the base rate IS the accuracy. First check on any such number."},
 {t:"\"Does the ACL filter run inside the retrieval query or after top-k?\"",correct:true,why:"The answer decides whether you have a silent data-leak bug. Very few managers ask it."},
 {t:"\"Can I see the per-category breakdown rather than the average?\"",correct:true,why:"An average of 91% can hide a refusal category at zero — a dangerous system reported as working."},
 {t:"\"Which framework are we using?\"",why:"Tooling trivia. It reveals nothing about whether the system works and signals the opposite of depth."}]},
{type:"tf",topic:"1:1s",q:"A 1:1 is the right place to get a detailed project status update.",answer:false,
 why:"The characteristic program manager failure. Status is available in writing or in the team meeting; the 1:1 is the only channel that reliably surfaces what doesn't appear in a report — someone quietly job-hunting, an unspoken technical disagreement, boredom. Fill it with updates and you've kept the meeting and deleted its function."},
{type:"mc",topic:"technical feedback",q:"You suspect an engineer's design has a problem but you're not certain. Best move?",
 options:[
 {t:"Ask a question — \"what happens if the provider returns a 429 here?\" — rather than assert.",correct:true,why:"Honest about your position and it does the same work. If they have a good answer you learned something; if not, they found it themselves, which is a better outcome."},
 {t:"Assert that it's wrong and name the fix.",why:"If you can't defend it under follow-up, this costs more credibility than the gap it hides."},
 {t:"Say nothing and check with a senior engineer afterwards.",why:"Reasonable as a supplement, but it teaches the team you don't engage — and delays the finding."},
 {t:"Approve it and monitor in production.",why:"Using users as the test set for a concern you already have."}]},
{type:"mc",topic:"first 30 days",q:"Two weeks in, you can see the sprint process is inefficient. What should you do?",
 options:[
 {t:"Ask about it in 1:1s and find out why it's like that — then sponsor the team's fix rather than imposing yours.",correct:true,why:"You have the skill and not yet the standing. A correct process imposed in week two gets complied with rather than adopted, and often the team already knows the fix and lacks the authority."},
 {t:"Fix it — process improvement is your strength and it's a quick win.",why:"The characteristic switcher mistake. Structure imposed before understanding is how you lose a team in a month."},
 {t:"Wait a year until you're fully technical.",why:"Overcorrection. Months, not a year, and the 1:1 conversations start immediately."},
 {t:"Escalate it to your own manager.",why:"Makes it someone else's problem and signals you won't own things."}]},
{type:"mc",topic:"hard conversations",q:"What makes a performance conversation land properly?",
 options:[
 {t:"It's specific and behavioural, it's not a surprise, and it says what good looks like by when.",correct:true,why:"\"Three of the last four estimates were out by more than double and you didn't flag either slip\" — not \"your delivery has been disappointing\". If it's a surprise, you failed in the preceding months rather than in the meeting."},
 {t:"It's softened so the person doesn't become defensive.",why:"Softened into ambiguity is a failure with extra steps — a conversation they leave thinking it went fine. The kindest version is the clearest one."},
 {t:"It's saved for the formal performance review.",why:"Too late to change anything and impossible to argue with. Feedback belongs close to the event."},
 {t:"It focuses on attitude rather than specific incidents.",why:"Unactionable and unfair. Behaviour is arguable; character isn't."}]},
{type:"mc",topic:"sequencing",q:"Which route into engineering management is most likely to succeed for a program manager?",
 options:[
 {t:"Become EM of a team you already work with — the function is new, but domain, people and context are known.",correct:true,why:"You have the relationships, and the team's judgement of your technical growth is based on having watched it happen."},
 {t:"EM of an AI team at a new company, having not worked in AI before.",why:"Function, domain, people and company all new at once. You'd spend a year unable to tell a good technical argument from a confident one, on a team that can tell."},
 {t:"EM of any team, as long as the salary is right.",why:"The variable that predicts success is how many unknowns you take on simultaneously."},
 {t:"Stay a program manager and wait to be promoted into it.",why:"Management isn't a promotion from program management — it's sideways into a different job. Waiting to be given it doesn't build the 30%."}]},
{type:"short",topic:"honest limits",q:"Give two honest reasons a program manager might decide NOT to move into engineering management.",
 model:"First, it's a career change rather than a promotion — sideways into a different job with a different skill set and a smaller market. Expect to be worse at your job for six months than you were at the last one, and if what you actually like is delivery, staying and going deeper is a legitimate and often better choice. Second, you may simply not enjoy it: a significant share of the job is other people's difficulties, with little visible output of your own, and the worst day is telling someone their performance isn't good enough. Worth finding that out before optimising a year of study around it. I'd add that some teams won't accept a manager who hasn't been an engineer, which is sometimes a reasonable position rather than prejudice.",
 rubric:["Frames it as lateral, not a promotion","Names the enjoyment question honestly","Mentions the temporary competence dip or the market","Avoids treating the move as automatically desirable"]}
]);
