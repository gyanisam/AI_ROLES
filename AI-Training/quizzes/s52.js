QUIZ.register("s52", [
{type:"mc",topic:"offline vs online",q:"Your offline eval improves 17 points; the online metric doesn't move. What's the most useful reading?",
 options:[
 {t:"That component wasn't the binding constraint on the outcome you care about.",correct:true,why:"The most informative result you can get, and it redirects the next month of work. Either the real questions were already served adequately, or the failure is downstream in the answer, interface or trust."},
 {t:"The online measurement is broken.",why:"The instinct, and usually wrong. Offline and online diverge for four structural reasons before anything is broken."},
 {t:"You need a bigger offline set.",why:"A bigger set of the questions you thought of doesn't close a distribution gap."},
 {t:"Ship it anyway — offline is the reliable measure.",why:"Offline is the fast filter. Online is the one measuring whether anyone is better off."}]},
{type:"multi",topic:"metric design",q:"Which metrics must an experiment define before launch? Select all that apply.",
 options:[
 {t:"One primary metric the change is supposed to move",correct:true,why:"One. Twenty metrics at 95% confidence guarantees a false positive somewhere."},
 {t:"Guardrail metrics that must not get worse",correct:true,why:"Latency, cost and refusal rate. Almost any quality win is purchasable by spending more, and without guardrails you don't notice you did."},
 {t:"Diagnostic metrics that explain why the primary moved",correct:true,why:"Useful for interpretation, but you don't ship or block on them."},
 {t:"The exact p-value you'll accept, chosen after seeing the data",why:"Choosing thresholds after seeing results is how you talk yourself into a win. Commit them before."}]},
{type:"mc",topic:"peeking",q:"Four days in, your primary metric is up 3% and looks significant. What's the rule?",
 options:[
 {t:"Don't stop — you committed to a sample size and an end date, and stopping early on a win manufactures significance from noise.",correct:true,why:"Peeking is the commonest source of false positives in the practice. The one exception that does justify stopping early is a guardrail breach, which is a safety decision rather than a statistical one."},
 {t:"Ship it — significance is significance.",why:"Not if you got there by looking repeatedly. Look often enough at a coin and it turns significant."},
 {t:"Extend the test until the effect is larger.",why:"Also peeking, in the other direction."},
 {t:"Add more metrics to confirm.",why:"More metrics means more chances for one to look significant by luck."}]},
{type:"mc",topic:"randomisation",q:"Why randomise by user rather than by request?",
 options:[
 {t:"A user seeing both versions experiences neither, and their requests aren't independent — which breaks both the experience and the statistics.",correct:true,why:"Consistency matters for trust too: a tool that answers differently on alternate questions reads as broken."},
 {t:"It's cheaper to compute.",why:"Both are a hash. Cost isn't the reason."},
 {t:"Request-level gives too much traffic to the variant.",why:"Both can be split evenly. The problem is contamination, not proportion."},
 {t:"Providers require user-level assignment.",why:"Nothing external requires it."}]},
{type:"tf",topic:"shadow mode",q:"Shadow mode is redundant once your offline evaluation looks good.",answer:false,
 why:"Offline covers the questions you thought to collect; shadow mode runs on the real distribution — the malformed questions, the odd payers, the scanned pages nobody mentioned — at zero risk to users because the output is hidden. It's the cheapest rung on the ladder and the one teams skip."},
{type:"mc",topic:"reading results",q:"Primary +2.6pp with a CI from −0.4 to +5.6; latency guardrail breached at +110%. Decision?",
 options:[
 {t:"Don't ship — the primary is indistinguishable from noise and a guardrail breached badly.",correct:true,why:"The CI crossing zero means you cannot claim the improvement at this traffic. And a committed guardrail threshold exists precisely so this isn't a judgement call after the fact."},
 {t:"Ship — quality improved and latency is a soft constraint.",why:"The threshold was committed before the run for exactly this reason. Renegotiating it now is why you commit it in advance."},
 {t:"Ship to 50% and keep watching.",why:"Doubling exposure to a known 110% latency regression."},
 {t:"Rerun until the CI excludes zero.",why:"Rerunning until you like the answer is peeking with extra steps."}]},
{type:"multi",topic:"the ladder",q:"Which rungs sit between offline eval and a full A/B test? Select all that apply.",
 options:[
 {t:"Shadow mode — run on live traffic with the output hidden",correct:true,why:"Real distribution, zero user risk. The most under-used rung."},
 {t:"Internal dogfood with users who tolerate breakage",correct:true,why:"Real users who report well, before real users who just leave."},
 {t:"Canary at a small percentage of traffic",correct:true,why:"Bounded blast radius with real signal and a quick rollback."},
 {t:"Increasing the offline golden set to 500 cases",why:"Still offline. More of the questions you thought of doesn't close the distribution gap."}]},
{type:"mc",topic:"small traffic",q:"Forty internal users, and you want to know whether a prompt change helped. Best approach?",
 options:[
 {t:"Shadow mode on identical real inputs, then a blind human review of a sample of the pairs.",correct:true,why:"Removes user variance entirely and gives a defensible answer at this scale. The honest claim is 'reviewers preferred the new version on 17 of 20 blind pairs', not a p-value."},
 {t:"An A/B test — it's the rigorous option.",why:"Forty users can't power anything but an enormous effect. An underpowered test presented as evidence is worse than an honest qualitative process."},
 {t:"Ship it and watch the thumbs-down rate.",why:"Too sparse at this scale to detect anything in a useful timeframe."},
 {t:"Ask the users which they prefer.",why:"Unblinded preference on a change they know about measures novelty."}]},
{type:"tf",topic:"null results",q:"An experiment showing no improvement was a wasted experiment.",answer:false,
 why:"You paid for that information and it's often the most useful kind — it tells you where the binding constraint isn't, which redirects work. Log it: a record of what didn't work is worth as much as a record of what did, and it stops the team retrying the same idea in six months."},
{type:"short",topic:"feedback loop",q:"What makes a thumbs-down button worth having, and what makes it theatre?",
 model:"It's theatre if the rating is all you capture and nothing acts on it. It's worth having when you log the question, the retrieved chunks, the prompt version and the answer alongside the rating — so the flag is reproducible — and when someone actually reads twenty of them weekly. That hour isn't automatable and it's the highest-value hour in the week. Anything reproducible becomes a categorised golden-set case, which grows the offline set toward real failures instead of imagined ones, and the distribution of categories tells you what to work on next. It's reliably different from what the team assumed.",
 rubric:["Names what must be captured beyond the rating","Includes a human review step","Closes the loop into the golden set","Notes that the category distribution redirects work"]}
]);
