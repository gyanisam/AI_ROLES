QUIZ.register("s80", [
{type:"mc",topic:"PII recall",q:"What is the honest way to describe a PII redaction pipeline's effectiveness?",
 options:[
 {t:"Report a measured recall on a labelled set and name the miss classes, e.g. '~0.93, misses non-Western names and OCR'd IDs'.",correct:true,why:"Recall is never 1.0 and the misses cluster. A measured number with its blind spots is actionable; a bare 'we redact PII' implies a certainty you don't have."},
 {t:"State that it redacts all PII, since that's the goal.",why:"Detection recall is bounded below 1 — unstructured, misformatted, or non-English identifiers slip through. Claiming completeness is the mistake the stage warns against."},
 {t:"Report only precision, since false positives annoy users most.",why:"Precision matters for utility, but recall is the privacy-relevant number: it's what survives to leak. Reporting only precision hides the risk."},
 {t:"Decline to measure, because every corpus is different.",why:"Corpora differ, which is exactly why you measure per domain rather than not at all. 'It varies' is a reason to re-measure, not to skip measurement."}]},
{type:"tf",topic:"redaction as a layer",q:"Because a redactor reaches 0.93 recall, routing raw transcripts through an external LLM is safe as long as redaction runs first.",answer:false,
 why:"0.93 recall means ~7% of PII spans survive, and the misses cluster systematically. Redaction is one risk-reduction layer, not a guarantee — pair it with minimisation (send less) and provider controls (no training, short retention), and never make it the sole barrier to an external party."},
{type:"multi",topic:"privacy stack",q:"Which controls belong in the privacy stack for a typical clinical LLM system? Select all that apply.",
 options:[
 {t:"Data minimisation — strip fields the task doesn't need at the boundary",correct:true,why:"The cheapest protection: the model never sees what it isn't given, which also shrinks the redaction problem."},
 {t:"Retention limits with hard deletion on a schedule",correct:true,why:"Data you don't keep can't leak. Explicit TTLs turn an ever-growing liability into a bounded one."},
 {t:"Access control on retrieval so an index can't return records across users",correct:true,why:"An over-scoped retrieval index is a raw-record leak — an access-control problem redaction and DP don't fix."},
 {t:"Differential privacy applied to every single-document redaction task",why:"DP protects aggregate releases and trained models, not single-document redaction. Using it here degrades utility while addressing no real threat."}]},
{type:"mc",topic:"differential privacy",q:"When does differential privacy actually earn its cost?",
 options:[
 {t:"When releasing aggregate statistics or training a shareable model on sensitive records, where re-identification/membership inference is the threat.",correct:true,why:"DP gives a provable, composable bound on what any individual's presence reveals in a released aggregate or model — that's precisely its domain."},
 {t:"Whenever any personal data is involved, as a blanket best practice.",why:"Blanket DP is overkill and often the wrong tool; for single-document redaction or access-controlled data it adds noise for no real protection."},
 {t:"To fix a retrieval index that leaks records across users.",why:"That's an access-control problem. DP noise leaves the hole open while degrading utility — the classic misapplication."},
 {t:"To improve model accuracy on minority slices.",why:"DP trades accuracy for privacy; it doesn't improve fairness or accuracy, and generally reduces both."}]},
{type:"mc",topic:"aggregate vs disaggregate",q:"A classifier has 0.82 accuracy in both group A and group B, so it's declared fair. What's the flaw?",
 options:[
 {t:"Equal aggregate accuracy can hide very different error types — one group's errors may be mostly false negatives (a safety harm), the other's false positives.",correct:true,why:"Accuracy is a blend. You must disaggregate into TPR/FPR per slice and count missed positives; equal accuracy says nothing about the asymmetry fairness cares about."},
 {t:"There's no flaw — equal accuracy across groups is the definition of fairness.",why:"It isn't. Equal accuracy is consistent with a large recall gap between groups, which is the exact harm being missed."},
 {t:"The accuracy should be higher than 0.82 before declaring fairness.",why:"Overall accuracy level is beside the point; the issue is that any aggregate hides the per-slice error distribution."},
 {t:"Accuracy can't be computed per group.",why:"It can and here it was; the problem is that per-group accuracy still hides the error-type breakdown you need."}]},
{type:"mc",topic:"person counts",q:"Group A and B each have 200 actual positives. Group A TPR is 0.85, group B TPR is 0.60. How many high-risk patients are missed in each, and why report it this way?",
 options:[
 {t:"30 missed in A, 80 in B — the raw count makes the harm concrete where a '0.25 TPR gap' stays abstract.",correct:true,why:"A catches 170/200 (miss 30); B catches 120/200 (miss 80). '80 vs 30 missed high-risk patients' is the same fact stated so a stakeholder can weigh it."},
 {t:"0 in both, since accuracy is equal.",why:"TPR differs sharply, so missed-positive counts differ. Equal accuracy wouldn't change these recall-driven miss counts."},
 {t:"85 in A, 60 in B.",why:"Those are the caught counts confused with missed. Missed = 200 minus caught: 30 and 80."},
 {t:"You can't compute counts from rates.",why:"With the slice size and actual-positive count you can: missed = actual positives times (1 minus TPR)."}]},
{type:"tf",topic:"impossibility",q:"With good enough engineering you can simultaneously equalise demographic parity, equalise odds, and keep calibration across groups when base rates differ.",answer:false,
 why:"This is a proven impossibility except in degenerate cases, not a tooling gap. Fairness work therefore means choosing the definition your context requires, hitting that one, and documenting the trade-off — not making all metrics equal."},
{type:"mc",topic:"mitigation trade-offs",q:"You close a TPR gap with per-group thresholds. Name a real cost of this specific mitigation.",
 options:[
 {t:"It raises the under-served group's false-positive rate, and using the protected attribute in the decision may be legally restricted.",correct:true,why:"You buy recall with more false alarms, and explicitly deciding on the protected attribute is prohibited in some domains — so the cleanest technical fix can be the wrong or illegal one."},
 {t:"It always lowers overall accuracy to zero.",why:"It doesn't zero out accuracy; the real trade-offs are the FPR increase and the legality of using the attribute."},
 {t:"It has no cost, which is why it's the default fix.",why:"No mitigation is free. This one trades FPR and raises legal questions; treating it as costless is the error."},
 {t:"It requires differential privacy to implement.",why:"Per-group thresholds are unrelated to DP. The trade-offs are about false positives and legality."}]},
{type:"multi",topic:"model card",q:"What makes the disaggregated performance section the load-bearing part of a model card? Select all that apply.",
 options:[
 {t:"Per-slice TPR/FPR reveal fairness gaps that aggregate numbers hide",correct:true,why:"A single aggregate is exactly what lets a 25-point recall gap stay invisible. Disaggregation is what surfaces it."},
 {t:"It forces the team to have actually measured per slice before shipping",correct:true,why:"You can't fill the table honestly without doing the disaggregated evaluation, so the artefact drives the work."},
 {t:"It's the evidence the governance function and compliance frameworks consume",correct:true,why:"It turns 'we care about fairness' into a dated, checkable claim that Stage 81's frameworks ask for directly."},
 {t:"It lets you omit intended-use and limitations sections",why:"Disaggregated performance complements those sections; it doesn't replace them. Intended use and out-of-scope use are still required."}]},
{type:"short",topic:"synthesis",q:"An interviewer asks 'is your model fair?' Give a two-to-three-sentence answer that demonstrates you understand the topic.",
 model:"I wouldn't claim it's 'fair' or 'unbiased' as a binary — fairness is a family of formal criteria that can't all hold at once when base rates differ, so I'd say which definition our context requires and show the numbers. In our clinical setting that's equalised recall (don't miss high-risk patients), and we measure it per slice: currently a 0.25 TPR gap between groups, which is 80 missed high-risk patients in the under-served group versus 30 — a known limitation we're mitigating by routing borderline cases to human review, documented in the model card. So the honest answer is 'here's the metric we chose, here's the measured gap in people, and here's what we're doing about it,' not 'yes'.",
 rubric:["Rejects 'fair' as a binary / notes the impossibility of satisfying all definitions","Names a specific metric chosen for the context (e.g. equalised recall)","Gives a measured, per-slice/person-count result rather than an assertion","Mentions documentation and/or mitigation of the residual gap"]}
]);
