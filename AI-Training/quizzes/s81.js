QUIZ.register("s81", [
{type:"mc",topic:"risk tiers",q:"Why is the EU AI Act risk-tier classification the highest-leverage decision in the delivery stage?",
 options:[
 {t:"Nearly every obligation scales off the tier — high-risk pulls in risk management, data governance, logging, oversight and conformity assessment; limited-risk is essentially a disclosure label.",correct:true,why:"The tier drives the whole evidence pack. Too low and you under-build required controls; too high and you smother a simple system. It's made explicitly, documented, and reviewed."},
 {t:"Because the tier determines the model's accuracy.",why:"Tier is a regulatory classification of risk and obligations, unrelated to model accuracy."},
 {t:"Because higher tiers are always more profitable.",why:"Tier reflects risk and obligation weight, not revenue. Higher tier means more compliance burden, not more profit."},
 {t:"It only affects marketing copy, not engineering.",why:"The opposite — it determines documented risk management, logging, human oversight and conformity work, all engineering deliverables."}]},
{type:"mc",topic:"AI Act tiers",q:"A clinical decision-support tool touching patient care most likely falls into which EU AI Act tier?",
 options:[
 {t:"High-risk — pulling in risk management, data governance, logging, human oversight and transparency obligations.",correct:true,why:"Medical/clinical decision contexts sit at or near high-risk, which is what pulls in the full obligation set that drives the evidence pack."},
 {t:"Minimal-risk — like a spam filter.",why:"Minimal-risk is for low-stakes systems; clinical care is exactly the high-stakes context the high-risk tier exists for."},
 {t:"Unacceptable — so it can't be built.",why:"Unacceptable covers prohibited practices like social scoring, not permitted-but-regulated clinical tools."},
 {t:"Limited-risk — it just needs an 'AI' disclosure label.",why:"A disclosure label is the limited-risk obligation (e.g. chatbots); clinical decision support carries far heavier high-risk duties."}]},
{type:"tf",topic:"continuous evidence",q:"Evidence that a control operated over the past year can generally be assembled in the week before an audit.",answer:false,
 why:"Over-time evidence — monthly access reviews, per-commit security-suite results, per-release model cards — can't be manufactured retroactively. It either accrued continuously (ideally wired into CI and scheduled jobs) or it doesn't exist. Only snapshots like the current control-map can be produced last-minute."},
{type:"multi",topic:"evidence split",q:"Which items must be collected CONTINUOUSLY rather than assembled at audit time? Select all that apply.",
 options:[
 {t:"Access-review logs showing who could reach what, reviewed monthly",correct:true,why:"An over-time record that can't be reconstructed after the fact — it had to be captured on the cadence."},
 {t:"Per-release model cards with dates",correct:true,why:"Each ties to a release moment; you can't retroactively produce the disaggregated metrics as they were at each release."},
 {t:"Red-team findings and their regression tests in repo history",correct:true,why:"The history proves the controls held over time; capturing them only at audit loses the timeline."},
 {t:"The current control-map table",why:"That's a snapshot you can write at audit time — it belongs in the at-audit-time column, not the continuous one."}]},
{type:"mc",topic:"control map",q:"What makes a control-map row credible rather than theatrical?",
 options:[
 {t:"A specific, dated, ideally machine-generated evidence reference the auditor can walk to (e.g. tests/test_security.py::authz).",correct:true,why:"An auditor's job is to walk from claim to evidence. A row citing 'see security policy' or left blank proves the control was named, not that it operates."},
 {t:"Citing as many framework clauses as possible per row.",why:"Breadth of clauses without evidence proves nothing; one control legitimately maps to several clauses, but the evidence column is what makes the row real."},
 {t:"Using formal legal language throughout.",why:"Tone doesn't establish that a control operates. Specific evidence does."},
 {t:"Marking every row 'fully compliant'.",why:"Self-assertion of compliance is exactly what the evidence is supposed to substantiate; the label without evidence is theatre."}]},
{type:"mc",topic:"disclosure",q:"When does the clock on an incident-disclosure obligation (e.g. GDPR's 72 hours) start?",
 options:[
 {t:"At detection — which is why logging, traces and canaries are also disclosure-timeline infrastructure.",correct:true,why:"You can only report within 72 hours of detecting something you can actually detect. No detection means no honest clock and no evidence — 'we didn't know' isn't a defence when logs would have shown it."},
 {t:"When you finish investigating and are ready to report.",why:"Timelines are anchored to detection, not to your convenience; waiting until you're 'ready' blows the deadline."},
 {t:"At the next scheduled quarterly review.",why:"Disclosure duties are time-bound in hours or days from detection, not tied to a review cadence."},
 {t:"Only if a regulator specifically requests it.",why:"Reporting duties are proactive and triggered by the incident, not reactive to a regulator's request."}]},
{type:"tf",topic:"compliance vs security",q:"Passing a compliance audit guarantees the system is secure against attack.",answer:false,
 why:"Compliance proves controls exist and operate in a framework's language; security is whether they stop real attacks. You can pass an audit and still be exploitable by a novel attack no clause covers, and be genuinely secure yet fail on documentation. Compliance is the legibility layer over real security work, not a substitute for it."},
{type:"mc",topic:"framework mapping",q:"Why map one control across all in-scope frameworks in a single table rather than doing each framework separately?",
 options:[
 {t:"One control usually satisfies several frameworks at once, so you map once and cite everywhere instead of re-solving per framework.",correct:true,why:"Least-privilege credentials evidence both AI-Act human-oversight boundaries and NIST's Manage function, for example. The frameworks overlap heavily; the mapping table exploits that."},
 {t:"Because only one framework is ever legally binding.",why:"Multiple can apply at once (AI Act plus sector rules plus a customer's ISO demand); the point is efficiency across all of them, not picking one."},
 {t:"Because the frameworks are identical.",why:"They overlap heavily but not perfectly — which is exactly why you map each control across all of them rather than assuming one covers the rest."},
 {t:"To make the document longer for the auditor.",why:"Length isn't the goal; a single cross-framework table is more concise and avoids re-doing the work per framework."}]},
{type:"multi",topic:"handover",q:"What belongs in a living security/compliance handover? Select all that apply.",
 options:[
 {t:"A named owner and deputy for the cadence",correct:true,why:"A cadence with no owner is a wish. Naming the person and deputy is what keeps it running after you leave."},
 {t:"A split of what operates automatically vs what needs a human, and when",correct:true,why:"Automating CI evidence and re-measurement is what keeps compliance alive under delivery pressure; the human checkpoints need explicit owners and timing."},
 {t:"An honest residual-accepted-risk section with revisit dates",correct:true,why:"Every real system has residual risk; stating it (and when you'll revisit) is what makes the rest of the pack credible to a reviewer."},
 {t:"A promise that no incidents will ever occur",correct:false,why:"That's not credible or useful. The handover plans for incidents (runbook, disclosure, detection), it doesn't pretend they won't happen."}]},
{type:"short",topic:"synthesis",q:"Your handover's residual-risk section states 'redaction recall ~0.93; differential privacy not applied.' In two or three sentences, explain why disclosing this strengthens the pack rather than weakening it.",
 model:"Every real system carries residual risk, and an experienced auditor or reviewer knows it, so a pack claiming zero residual risk reads as naive or dishonest and invites them to hunt for what was concealed. Stating the measured redaction recall, the reasoned decision not to apply differential privacy (no aggregate release, so it would be the wrong tool for the actual threat), and a revisit date demonstrates that the team measured, reasoned, and made a deliberate, documented choice. That transparency is exactly what makes the rest of the evidence pack trustworthy; concealment of residual risk is what destroys confidence in all the claims around it.",
 rubric:["Notes that all real systems have residual risk / reviewers expect it","Explains that honesty demonstrates measurement and deliberate reasoning","Ties disclosure to the credibility of the whole pack","Implies concealment would be found and would damage trust"]}
]);
