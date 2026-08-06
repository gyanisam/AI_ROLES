QUIZ.register("s84", [
{type:"mc",topic:"the bar",q:"What is the correct baseline a fine-tune must beat before shipping?",
 options:[
 {t:"The base model with the best prompt you would actually ship if the tune didn't exist.",correct:true,why:"That's the real alternative. If a good prompt matches the tune, ship the prompt — no training pipeline, no serving artifact, no retraining loop, updatable in minutes."},
 {t:"The base model with a minimal prompt.",why:"The strawman comparison that flatters every tune — the base was never given a chance. Seen everywhere; honest nowhere."},
 {t:"The previous fine-tuned version.",why:"Relevant for iteration, but the shipping question is whether tuning beats the best zero-training option at all."},
 {t:"A public leaderboard score.",why:"Leaderboards measure other tasks. The judge is your eval set on your task."}]},
{type:"multi",topic:"four cells",q:"The evaluation matrix has four cells. Which statements about it are correct? Select all that apply.",
 options:[
 {t:"The tuned model must beat base+prompting on the task golden set by more than noise can explain",correct:true,why:"The task cell is the win condition, and small-sample noise is a live rival hypothesis at n=60."},
 {t:"The tuned model must not drop on the general regression suite",correct:true,why:"The lobotomy check — a tune can win the task while eroding instruction following, other formats, or refusals."},
 {t:"The base model's general score anchors what 'no regression' means",correct:true,why:"Without the base's measured reference, 'did it drop?' is answered from memory, which is to say not answered."},
 {t:"Only the tuned-model-on-task cell needs to be run",correct:false,why:"That's the cell teams admire in isolation — it proves nothing without the baseline and the regression check."}]},
{type:"mc",topic:"regression suite",q:"Why must the regression suite include should-comply 'near-miss' probes alongside should-refuse ones?",
 options:[
 {t:"Erosion goes both ways — a tune can also make the model over-refuse legitimate requests that merely look sensitive.",correct:true,why:"Testing only should-refuse catches lost refusals but misses lost helpfulness. Both directions are regressions."},
 {t:"They make the suite larger, and larger is always better.",why:"Size isn't the point — coverage of the failure mode is. 30 targeted probes beat 300 generic ones."},
 {t:"Compliance probes are easier to grade.",why:"Grading ease isn't why they're included."},
 {t:"Regulators require them.",why:"No regulation specifies eval design here; it's a validity concern."}]},
{type:"mc",topic:"small-n statistics",q:"On a 60-case eval at ~80% accuracy, roughly how large is the standard error on the score?",
 options:[
 {t:"About 5 percentage points — so single-digit gaps between systems are inside the noise.",correct:true,why:"√(0.8×0.2/60) ≈ 0.05. A 95% interval spans roughly ±10 points, which is why an 87-vs-82 'win' on 60 cases proves nothing."},
 {t:"About 0.5 percentage points.",why:"That would need thousands of cases. At n=60 the noise is an order of magnitude larger."},
 {t:"Zero — accuracy is exact once measured.",why:"The measurement is exact for this sample; the question is how it generalises, and that uncertainty is ~5 points."},
 {t:"It can't be estimated without rerunning.",why:"The binomial standard error formula estimates it from one run: √(p(1−p)/n)."}]},
{type:"mc",topic:"paired analysis",q:"Why count discordant pairs (cases where exactly one system succeeded) instead of comparing the two totals?",
 options:[
 {t:"Both systems saw the same cases, so the paired design isolates real differences — 12-fixed-vs-3-broken is convincing where the same net total from 7-vs-5 is nothing.",correct:true,why:"Cases both systems get right or both get wrong carry no comparative information. McNemar's test formalises the discordant-pair count; the counting is what matters."},
 {t:"Totals are harder to compute.",why:"Totals are trivial to compute — they're just less informative for a paired comparison."},
 {t:"Discordant pairs remove the need for an eval set.",why:"They're computed from the eval set."},
 {t:"It makes the tune look better.",why:"It's direction-neutral — it makes the comparison honest, whichever way it points."}]},
{type:"tf",topic:"temp-0 reruns",q:"Rerunning the entire eval a second time at temperature 0 roughly doubles your statistical confidence.",answer:false,
 why:"At temperature 0 generation is near-deterministic: the rerun reproduces the same outputs and adds no information — you've sampled the same point twice. Confidence comes from more cases, not more identical runs."},
{type:"mc",topic:"peeking",q:"What's wrong with evaluating the golden set after every checkpoint and shipping the first one that clears the bar?",
 options:[
 {t:"With enough looks, noise alone will eventually clear the bar — it's multiple-comparisons abuse that silently lowers the bar with every peek.",correct:true,why:"Checkpoints get picked by validation loss; the golden-set comparison runs once per serious candidate. That's what keeps the test set a judge."},
 {t:"Nothing — more evaluation is always better.",why:"More looks at the same noisy measurement with a ship-on-first-pass rule is how noise gets shipped."},
 {t:"It's too slow.",why:"Speed isn't the issue; validity is."},
 {t:"Checkpoints can't be evaluated individually.",why:"They can — that's exactly why the temptation exists."}]},
{type:"mc",topic:"reading flips",q:"Your tune nets +4 cases overall, but all its regressions cluster on missing-information trap cases. What does this mean?",
 options:[
 {t:"The aggregate hides a systematic new failure — the tune likely learned to always produce a confident answer, eroding the escalation behaviour that matters most.",correct:true,why:"Wins-are-format, losses-are-substance is a failure condition regardless of the total. Fix the dataset's refusal/flag coverage and re-run."},
 {t:"Nothing — +4 is +4.",why:"Totals treat all cases as equal. Trap cases exist precisely because they're the ones that matter disproportionately."},
 {t:"The trap cases were mislabeled.",why:"Possible in general, but a clean cluster on one behaviour type is the signature of a learned bias, not label noise."},
 {t:"The base model was cheating on trap cases.",why:"The base handled them; the tune broke them. The change is in the tune."}]},
{type:"tf",topic:"validation vs test",q:"Since the validation set was held out from training, it's fine to use it for the final base-vs-tuned comparison.",answer:false,
 why:"The validation set picked your checkpoint (and possibly hyperparameters) — you've optimised toward it, so it's no longer an impartial judge. The test/golden set was held out from every training decision for exactly this final comparison."},
{type:"mc",topic:"grader bias",q:"A model-graded rubric prefers the tuned model in 90% of pairwise comparisons, but code-graded checks show little difference. Most likely explanation to investigate first?",
 options:[
 {t:"The grader has a style preference the tune was trained toward — blind it, randomise presentation order, and hand-audit the flips.",correct:true,why:"Model graders have taste, and the tuned model was pulled toward exactly the rubric's shape. Divergence between model-graded and code-graded results is the tell."},
 {t:"The code-graded checks are wrong.",why:"Possible, but deterministic checks are the easier ones to trust; audit the subjective grader first."},
 {t:"The tune is simply much better.",why:"Then the code-graded criteria should move too. A 90/10 preference with flat objective checks screams style bias."},
 {t:"The base model outputs were corrupted.",why:"That would show up in the code-graded checks as well."}]},
{type:"multi",topic:"declaring failure",q:"Which are legitimate grounds for concluding the fine-tune failed? Select all that apply.",
 options:[
 {t:"It can't beat base+best-prompt beyond noise after a data-quality pass and an LR sweep",correct:true,why:"Those two fixes have real hit rates; folklore-knob archaeology past them is sunk-cost behaviour."},
 {t:"It wins the task but regresses general capability the product still needs from the same model",correct:true,why:"A shared model can't afford the erosion; only a single-purpose specialist can accept some."},
 {t:"Its fixed cases are formatting while its regressed cases are substance",correct:true,why:"It optimised the part a prompt could do while damaging the part that matters."},
 {t:"The first training run's loss curve looked unhealthy",correct:false,why:"One bad run is a debugging event, not a project verdict. Failure is declared at the eval, after the honest fixes were tried."}]},
{type:"short",topic:"judgement",q:"Your pre-committed bar was '+10 points on task, no regression'. The run shows +8, regression suite clean, and the discordant pairs are 14 fixed vs 4 broken. The PM says 'close enough, ship it'. What do you do?",
 model:"The pre-committed bar exists to prevent post-hoc rationalisation, so I don't silently move it. But I also don't hide behind ritual: the paired evidence is the stronger signal, and 14-vs-4 discordant pairs is very unlikely under 'no difference' — the win is probably real even though the headline margin missed the number, because the margin estimate itself carries ~5-point noise at this n. My move: write the analysis in EVAL.md — headline, pair counts, the pre-committed bar, and why the paired evidence supports shipping despite the margin miss — and make the decision explicitly and reviewably rather than 'close enough'. If the pairs had been ambiguous (say 9-vs-6), the answer instead is to grow the eval set and re-run once — not to re-run until it passes, which is peeking. Either way the one unacceptable option is changing the bar after seeing the result without saying so.",
 rubric:["Refuses to silently move the pre-committed bar","Uses discordant-pair counts as the decisive evidence at small n","Distinguishes a decisive pair count from an ambiguous one, with 'grow the set and re-run once' for the latter","Documents the decision and reasoning explicitly (EVAL.md or equivalent)"]}
]);
