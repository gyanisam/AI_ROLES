QUIZ.register("s61", [
{type:"mc",topic:"first question",q:"A vendor claims 96% accuracy detecting a condition that occurs in 2% of patients. What's the most important thing you notice?",
 options:[
 {t:"Always predicting \"no condition\" scores 98%, so 96% may be four points worse than doing nothing.",correct:true,why:"On a rare-event problem the base rate is the accuracy. The follow-up is recall on the positive class, which is the only number describing whether the system finds anything."},
 {t:"96% is a strong result for a hard clinical problem.",why:"It's uninterpretable without the base rate — and here the base rate beats it."},
 {t:"The remaining 4% could be a fairness problem.",why:"Worth asking later. The arithmetic problem comes first and is larger."},
 {t:"Accuracy is the wrong metric for clinical work generally.",why:"Directionally right but too vague. The specific issue is that 98% is available for free."}]},
{type:"mc",topic:"label timing",q:"Why is \"is the label populated at decision time?\" more dangerous than a bad score on any of the six quality dimensions?",
 options:[
 {t:"It's a logical problem rather than a quality one — if the field only exists after the decision, the project is impossible as scoped rather than merely difficult.",correct:true,why:"The six dimensions describe fixable problems. This one usually removes the best signal in the dataset, which is the reason the project looked feasible. And it's cheap to check: one question about when each field is written."},
 {t:"Because missing labels always mean the data can't be used.",why:"Missing labels can sometimes be obtained. The issue here is timing, not absence."},
 {t:"Because it indicates poor data governance generally.",why:"It usually indicates a normal operational process. The problem is specific to using that field as an input."},
 {t:"It isn't — representativeness is the more serious issue.",why:"Representativeness degrades a model for a group. Label timing invalidates the initiative entirely."}]},
{type:"multi",topic:"data quality",q:"Which questions belong in a data readiness assessment but are usually missing from a standard data quality scorecard? Select all that apply.",
 options:[
 {t:"Is the answer present in the data at all (answerability)?",correct:true,why:"Cheap to measure — fifty real questions checked by hand — and it's the retrieval ceiling no amount of chunking work moves."},
 {t:"When is each field populated relative to the decision?",correct:true,why:"The label-timing question. Absent from most frameworks and the most expensive omission in the lifecycle."},
 {t:"Who is missing from this data?",correct:true,why:"Representativeness is the usual casualty of a vendor scorecard because it requires judgement rather than counting."},
 {t:"What percentage of rows have null values?",why:"Completeness — this one is on every scorecard, and it's the easiest to measure."}]},
{type:"mc",topic:"reading a matrix",q:"40,000 cases, 3,600 need review. The model flags 1,320 cases of which 1,260 are correct. What's the recall, and what does it tell you?",
 options:[
 {t:"35% — it misses roughly two-thirds of the cases it exists to find, despite 94% accuracy.",correct:true,why:"1,260 / 3,600 = 35%. Precision is 95.5%, so what it flags is nearly always right, but it stays quiet on most of what matters. Both statements are true and only one is a status update."},
 {t:"95.5% — nearly everything it flags is correct.",why:"That's precision. It answers “when it speaks, is it right?” rather than “does it find them?”"},
 {t:"94% — the same as the reported accuracy.",why:"Accuracy is dominated by the 36,400 routine cases and is nearly blind to performance on the 3,600 that matter."},
 {t:"Can't be determined without the false negatives.",why:"They're implied: 3,600 actual minus 1,260 caught = 2,340 missed."}]},
{type:"mc",topic:"metric choice",q:"Lowering the threshold moves accuracy from 94.0% to 94.6% while recall goes from 35% to 70%. What does that demonstrate?",
 options:[
 {t:"On an imbalanced problem accuracy is nearly blind to the thing you care about — a change that doubled usefulness moved it six tenths of a point.",correct:true,why:"The 36,400-case dominant class dictates the accuracy figure almost entirely. If accuracy were the gate metric the two systems would look equivalent, and you'd have no reason to prefer the one that's twice as useful."},
 {t:"The lower threshold is objectively better and should always be chosen.",why:"It's a business decision: it buys 1,260 more caught cases for 1,020 more false alarms, and whether that's worth it depends on what each costs. In this example it also still fails the gate — 70% recall doesn't beat the three-rule heuristic already catching 71%."},
 {t:"That the model was undertrained at the original threshold.",why:"Nothing about the model changed. Only the cut-off between score and action moved."},
 {t:"That accuracy and recall are unrelated metrics.",why:"They're related — accuracy just weights the dominant class so heavily that changes in recall barely register."}]},
{type:"tf",topic:"thresholds",q:"Choosing the decision threshold is a technical decision best left to the engineering team.",answer:false,
 why:"The threshold is where a score becomes an action, and moving it trades false positives against false negatives — which only means something once you know what each costs. An engineer cannot price a patient delay against two minutes of a reviewer's time, and shouldn't be asked to. If you don't force that conversation, 0.5 — a library default, not a decision — silently becomes policy, and the system's operating point is an accident nobody chose."},
{type:"mc",topic:"split strategy",q:"Why does \"how was the test set drawn?\" belong in the top three questions?",
 options:[
 {t:"A random split on grouped or time-ordered data invalidates the result, and suspiciously good numbers usually die here.",correct:true,why:"If the same patient appears in both halves, or if the model trains on the future and tests on the past, the score measures leakage rather than skill. It's the standard explanation for a result that looks too good."},
 {t:"Because larger test sets are always better.",why:"Size matters less than whether the split respects the structure of the data."},
 {t:"Because the test set should be at least 30% of the data.",why:"A convention, not a correctness condition. How it was split is what determines validity."},
 {t:"Because it tells you how long training took.",why:"Unrelated, and not a gate concern."}]},
{type:"mc",topic:"assessment as artefact",q:"What makes a data readiness assessment persuasive, compared with a filled-in quality scorecard?",
 options:[
 {t:"It ends in a verdict with named owners and options — a decision rather than a description — and can only be written by someone who actually looked.",correct:true,why:"Unfakeable, and it does the governing job. A scorecard with no go/no-go and no owners is a complaint; a scorecard filled in from interviews launders an assumption into evidence."},
 {t:"It uses a numeric score for every dimension.",why:"Scores are useful presentation. A scored assumption is worse than an unscored one."},
 {t:"It's produced by an independent third party.",why:"Independence helps. Ending in an owned decision is what makes it useful."},
 {t:"It covers more dimensions than the standard frameworks.",why:"Coverage without a verdict is still a description. Though answerability and label timing are worth adding."}]},
{type:"multi",topic:"model report",q:"Which items should a model report contain before you'd sign off a production gate? Select all that apply.",
 options:[
 {t:"The baseline, stated next to the result",correct:true,why:"Never a bare number. Without the comparison the result isn't interpretable."},
 {t:"Performance disaggregated by the segments that matter",correct:true,why:"The average is where a failing category hides. Disaggregated or it isn't an assessment."},
 {t:"Explicit out-of-scope use",correct:true,why:"This is what stops a model built for triage being used for denial — the misuse governance failure, not a technical one."},
 {t:"The number of training epochs and the learning rate",why:"Reproducibility detail for the team. It tells a governing reader nothing about whether the system should ship."}]},
{type:"short",topic:"the ten questions",q:"An engineer reports 94% accuracy on a queue-prioritisation model. Give the first two questions you'd ask and why those two first.",
 model:"What's the baseline, and can I see it per category — in that order, because those two resolve most situations in about ninety seconds and neither requires anything technical from me. The baseline first: if 91% of the queue is routine, then always answering routine scores 91%, so 94% is three points over doing nothing, and I've seen the same shape where the model was actually worse than the majority class. Without that comparison the number isn't a result. Then per category, because the average is dominated by the routine cases: I've seen a 94% system that was catching 35% of the cases it existed to find, and the average reported it as working. Both statements were true and only one was a status update. If either answer is missing I don't need the other eight questions yet — I need those two answered before the conversation can usefully continue.",
 rubric:["Baseline first, with the reason it makes the number interpretable","Per-category breakdown second, with what the average hides","Explains why these two before the rest","Notes that neither requires technical ability to ask"]}
]);
