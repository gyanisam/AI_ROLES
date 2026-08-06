QUIZ.register("s58", [
{type:"mc",topic:"baseline",q:"What must you compute before training anything at all?",
 options:[
 {t:"The majority-class baseline — the accuracy of predicting the common class every time.",correct:true,why:"Without it no later number is interpretable. On an 11.4% positive rate, always-negative scores 88.6%, so any accuracy below that is worse than doing nothing."},
 {t:"The cross-validation fold count.",why:"A setting, not a reference point."},
 {t:"The hyperparameter grid.",why:"Tuning before you know what good looks like."},
 {t:"The feature importances.",why:"Those need a trained model."}]},
{type:"mc",topic:"splitting",q:"Your dataset has several admissions per patient. Which split do you use?",
 options:[
 {t:"A grouped split on patient_id, so no patient appears in both train and test.",correct:true,why:"Otherwise the model can memorise individuals and you measure recall of people rather than of the pattern. The score looks great and doesn't transfer."},
 {t:"A stratified random split, to preserve the class balance.",why:"Stratification is right for independent rows and doesn't stop the same patient landing on both sides."},
 {t:"A plain random split — with enough rows it averages out.",why:"It doesn't. Leakage through repeated entities gets worse with more rows per entity, not better."},
 {t:"A time-based split.",why:"Right for time-ordered data; the problem here is grouping, though both can apply."}]},
{type:"multi",topic:"pipelines",q:"Why put preprocessing inside a scikit-learn Pipeline? Select all that apply.",
 options:[
 {t:"Inside cross-validation, each step is refitted on the training fold only",correct:true,why:"An imputer's median or a scaler's statistics computed over the whole dataset has already leaked the validation fold — silently, with no error and a better-looking score."},
 {t:"The saved artefact includes the preprocessing, preventing training-serving skew",correct:true,why:"Save only the classifier and someone re-implements the preprocessing at predict time slightly differently. It doesn't error, it just predicts worse forever."},
 {t:"handle_unknown='ignore' stops an unseen category crashing predict()",correct:true,why:"Without it, the first department that appears only in production takes the service down."},
 {t:"It makes the model more accurate",why:"It makes the measurement honest, which often makes the reported score lower. That's the point."}]},
{type:"tf",topic:"tuning",q:"It's fine to check the test score after each tuning change, as long as you don't train on the test set.",answer:false,
 why:"Looking at it and then changing something IS using it for training — after several rounds your reported number is optimistic. Tune on cross-validation folds inside the training set and touch the test set once, at the end. If you've already looked twenty times, hold out fresh data before claiming anything."},
{type:"mc",topic:"metrics",q:"Positives are 11% of your data. Which metric set do you report?",
 options:[
 {t:"PR-AUC with the base rate as its floor, plus precision@k for the team's actual capacity.",correct:true,why:"PR-AUC ignores the easy true negatives that flatter ROC-AUC, and precision@k is the only number an operational team with fixed capacity can act on."},
 {t:"Accuracy, since it's the most intuitive.",why:"Predicting 'no' always scores 89%. It measures the class balance, not the model."},
 {t:"ROC-AUC alone.",why:"Flattered by the large pool of easy negatives — it can look excellent while the model finds few real positives."},
 {t:"F1, because it balances precision and recall.",why:"F1 assumes the two errors cost the same, which is rarely true and definitely not when a miss costs 400x a false alarm."}]},
{type:"mc",topic:"fold spread",q:"Model A: PR-AUC 0.284 ± 0.041. Model B: 0.301 ± 0.038. Which do you ship?",
 options:[
 {t:"Either — the difference is inside the fold spread, so prefer the simpler or faster one.",correct:true,why:"0.017 is noise, not a result. Reporting it as an improvement is how teams accumulate changes that did nothing, which is why the spread belongs next to the mean."},
 {t:"B — it has the higher mean.",why:"The mean difference is well within both spreads. You haven't shown B is better."},
 {t:"B — it also has lower variance.",why:"Both differences are small relative to the spread itself."},
 {t:"Neither — both are too low to use.",why:"Against a 0.114 floor, 0.30 is roughly 2.6x better than random. That's a real result."}]},
{type:"mc",topic:"threshold",q:"A miss costs £3,200 and a false alarm £8. What follows?",
 options:[
 {t:"Push the threshold far below 0.5, and derive the exact value by sweeping it against total cost.",correct:true,why:"You'd accept ~400 unnecessary calls to avoid one miss. 0.5 implicitly assumes symmetric costs; the arithmetic gives you the number and intuition would not."},
 {t:"Raise the threshold to maximise precision.",why:"Optimises away the cheap error while permitting the expensive one."},
 {t:"Keep 0.5 — it's the statistically optimal cut.",why:"It's a default, not an optimum."},
 {t:"Maximise F1.",why:"F1 weights both errors equally. Here they differ by a factor of 400."}]},
{type:"multi",topic:"fit diagnosis",q:"Training score high, validation score much lower. Which responses are sensible? Select all that apply.",
 options:[
 {t:"More training data, if it's available",correct:true,why:"The most reliable fix for high variance — harder to memorise a larger set."},
 {t:"Reduce capacity or add regularisation",correct:true,why:"Directly targets memorisation and it's cheap to try."},
 {t:"Check whether the split leaked — same entity on both sides",correct:true,why:"Worth checking before tuning anything. A grouped split is often the actual fix."},
 {t:"Train for more epochs",why:"Widens the gap. That's the direction that produced the problem."}]},
{type:"tf",topic:"suspicious results",q:"A 0.97 ROC-AUC on your first attempt at a hard problem is good news.",answer:false,
 why:"Treat it as a hypothesis about leakage. Three checks take ten minutes: a feature unavailable at prediction time, preprocessing fitted before the split, or the same entity in both sets. If the problem were that easy somebody would have solved it already."},
{type:"short",topic:"persistence",q:"What do you save alongside the model, and why does saving only the classifier cause a production bug?",
 model:"Save the whole Pipeline, not the classifier — the preprocessing is part of the model, and saving only the estimator means someone re-implements imputation, encoding or column order at predict time slightly differently. That's training-serving skew: it doesn't error, it just predicts worse permanently while the offline metrics still look fine. Alongside it I'd save a metadata sidecar: the feature list in order, the threshold, the base rate, the test score, the library version and a hash of the training data — because the threshold and the model are one artefact, and in six months '0.30 PR-AUC' means nothing without knowing what produced it. And the prediction path should raise on a missing feature rather than quietly predicting from an imputed default.",
 rubric:["Save the Pipeline, not just the estimator","Names training-serving skew and that it's silent","Threshold shipped with the model","Metadata for later interpretability","Fail loudly on missing features"]}
]);
