QUIZ.register("s85", [
{type:"mc",topic:"serving choice",q:"One tuned model serving very heavy traffic, no other variants planned. Best serving choice?",
 options:[
 {t:"Merge the adapter into the base weights and serve a standard checkpoint.",correct:true,why:"merge_and_unload folds (α/r)BA into W permanently — zero adapter overhead per token, which matters at volume, and one simple artifact. Hot-swap's advantages (many variants, instant canary) aren't being used."},
 {t:"Hot-swap the adapter per request in vLLM.",why:"Fine, but you pay a small per-token adapter overhead for flexibility this workload doesn't need."},
 {t:"Keep the model in 4-bit training configuration.",why:"The QLoRA training setup is a training configuration, not a serving recommendation."},
 {t:"Serve the base model and apply the adapter client-side.",why:"Adapters modify server-side weights; there's no client-side application."}]},
{type:"mc",topic:"multi-tenant",q:"Thirty per-tenant tunes, each at modest traffic. Why does adapter hot-swap win here?",
 options:[
 {t:"One base model in GPU memory serves all thirty adapters of tens of MB each, with per-request selection — versus thirty full-size merged deployments.",correct:true,why:"This is the economics multi-LoRA serving exists for. Caveat: measure batching degradation at high adapter concurrency rather than extrapolating."},
 {t:"Merged models can't be deployed more than once.",why:"They can — it's just thirty GPU footprints for traffic that doesn't justify them."},
 {t:"Adapters are more accurate than merged weights.",why:"Accuracy is essentially equivalent; the argument is memory and cost."},
 {t:"Hot-swap avoids needing a GPU.",why:"The shared base still runs on a GPU. It's one GPU instead of thirty."}]},
{type:"tf",topic:"merged eval",q:"If the adapter setup passed the Stage 84 eval, the merged artifact can ship without re-scoring.",answer:false,
 why:"The merged artifact is a different serving configuration — especially after QLoRA, where the merge happens against dequantised weights. Re-run the harness on the artifact you actually serve; 'evaluated something similar' is not 'evaluated the release'."},
{type:"multi",topic:"versioning",q:"What belongs in a tuned model's release manifest? Select all that apply.",
 options:[
 {t:"The adapter hash and the pinned exact base-model revision",correct:true,why:"Together they make the served behaviour reproducible — 'the base model' without a revision pin is a moving target."},
 {t:"Frozen dataset hashes for the exact train/val snapshots used",correct:true,why:"'The training data' must never mean 'whatever is in the data directory now'. The snapshot freezes at training time."},
 {t:"The frozen eval results and the shipping decision that justified release",correct:true,why:"How you knew it was fit for purpose at the time — the audit answer, bound to the version it measured."},
 {t:"Nothing — the adapter file is self-describing",correct:false,why:"Weights answer 'what runs', never 'what trained it' or 'what was measured'. An artifact without a manifest is a future audit finding."}]},
{type:"mc",topic:"trace labels",q:"Why must every production trace carry the model/adapter version label?",
 options:[
 {t:"Without it, a drift investigation cannot distinguish 'v2 regressed' from 'traffic shifted between versions'.",correct:true,why:"Version labels turn monitoring data into attributable evidence. They're also the first link in the audit chain from an output back to its manifest."},
 {t:"It makes responses faster.",why:"Labels are metadata; latency is unaffected."},
 {t:"vLLM refuses to run without them.",why:"No server enforces trace labelling — that's exactly why teams forget it."},
 {t:"It encrypts the trace.",why:"Labelling and encryption are unrelated."}]},
{type:"multi",topic:"drift monitoring",q:"Which monitors are specifically important for tuned models, beyond generic health metrics? Select all that apply.",
 options:[
 {t:"Input drift relative to the training distribution — length, vocabulary novelty, source mix, embedding distance",correct:true,why:"The tune specialised in a frozen snapshot; inputs moving off it degrade the specialist faster than the generalist base."},
 {t:"Production-measured format fidelity, e.g. section-presence or parse rates",correct:true,why:"Format is often the very thing the tune bought — cheap, code-graded, and the canary for deeper degradation."},
 {t:"Behavioural rates like escalation-flag frequency, tracked against training-time expectation",correct:true,why:"A falling flag rate can mean confident confabulation on drifted inputs — as alarming as a rise."},
 {t:"GPU temperature",correct:false,why:"Infrastructure health, worth having, but it says nothing about model behaviour drift."}]},
{type:"mc",topic:"falling flag rate",q:"The escalation-flag rate drops from 11% to 4% while latency and format metrics stay green. Best first interpretation?",
 options:[
 {t:"Possible input drift with confident confabulation — the model may be producing confident summaries where it should flag; investigate drift metrics and shadow-grade recent cases.",correct:true,why:"Also check the benign hypothesis (upstream data genuinely improved). But green generic metrics are exactly why behavioural-rate monitors exist — this is their alarm."},
 {t:"The model improved — fewer escalations means better summaries.",why:"Maybe — but assuming the flattering interpretation without checking is how confabulation ships. The rate change is a signal to investigate, not a win to report."},
 {t:"A monitoring bug — ignore until other metrics move.",why:"Other metrics measuring different things staying green is expected, not exculpatory."},
 {t:"Restart the serving process.",why:"There's no evidence of an infrastructure fault; this is a behaviour question."}]},
{type:"mc",topic:"retraining loop",q:"A drift-triggered refresh uses the same recipe with new production data. What must still happen before it serves?",
 options:[
 {t:"The full pipeline: curation with dedupe/decontamination/entity splits, then the four-cell eval against the current best base+prompt, then canary.",correct:true,why:"New data means new behaviour — refreshes earn no exemption from the eval gate, and new data earns no exemption from Stage 82's curation discipline."},
 {t:"Nothing — same recipe, so same quality.",why:"The recipe is the same; the data, and therefore the learned behaviour, is not."},
 {t:"Just a loss-curve check.",why:"Stage 83's lesson: loss picks checkpoints; it never justifies shipping."},
 {t:"A bigger rank, since there's more data.",why:"Rank isn't a function of dataset freshness, and raising it isn't a shipping gate."}]},
{type:"mc",topic:"base-model treadmill",q:"A stronger base model generation ships. Why can't you 'port the adapter over'?",
 options:[
 {t:"A and B were learned as an update to the old base's specific weights — against a different base the learned update is meaningless, so it's a retrain or nothing.",correct:true,why:"And before retraining: re-run the Stage 84 comparison, because the new base + prompting may beat the old tune outright — making deprecation, not migration, the honest move."},
 {t:"File formats differ between model generations.",why:"Format conversion would be trivial. The problem is mathematical: the update only means something relative to the weights it adapted."},
 {t:"Licences forbid it.",why:"Licensing varies but isn't the fundamental barrier."},
 {t:"You can port it, it just needs re-quantisation.",why:"No — the adapter is an adaptation of specific weight values, not a standalone capability module."}]},
{type:"tf",topic:"deprecation",q:"When a tuned model is deprecated, its artifact, manifest, and eval records should be deleted to save storage.",answer:false,
 why:"Archive, never delete: audits and incidents ask what the model said and why it was trusted at a past date, which requires the artifact, the pinned base, the frozen dataset hashes, and the eval records. Storage is cheap; an unanswerable audit question is not."},
{type:"mc",topic:"economics",q:"What is typically the dominant cost of each retraining loop pass?",
 options:[
 {t:"Human curation of new outcome-verified examples — engineer/expert hours, not GPU hours.",correct:true,why:"GPU or API spend for a LoRA pass is tens of dollars; curation, review and eval work is engineer-weeks. Annual owning cost ≈ passes/year × weeks/pass, held against the tune's measured savings."},
 {t:"GPU compute for training.",why:"A 7–8B LoRA pass on 1–2k examples is hours on one card — the minor term."},
 {t:"Storage for adapter files.",why:"Tens of megabytes. Negligible."},
 {t:"The vLLM licence.",why:"vLLM is open source."}]},
{type:"short",topic:"judgement",q:"Eighteen months from now, an auditor asks: 'For the summary your system produced on March 3rd, show what produced it and how you knew it was fit for purpose at the time.' Describe the chain of artifacts that answers this, and name the delivery-time decisions that make the chain exist.",
 model:"The March 3rd trace carries a version label — say sbar-lora-v2 — because every production trace is version-labelled at delivery time. That label resolves to v2's MANIFEST.yaml, which pins: the adapter hash and exact base-model revision (the output is reproducible at temperature 0), the frozen train/val dataset hashes plus PROVENANCE.md (what trained it and under what rights), the training config, and the frozen Stage 84 eval results with EVAL.md recording the pre-committed shipping bar and decision — the contemporaneous evidence of fitness for purpose. If v2 has since been deprecated, the chain still works because deprecation archives rather than deletes artifacts and manifests. The enabling decisions, all made at delivery time: no artifact serves without a manifest; dataset snapshots freeze at training; eval results bind to the version they measured; traces carry version labels; archive-don't-delete on retirement. Any missing link is an audit finding — which is why they're delivery requirements, not documentation niceties.",
 rubric:["Starts from the version label on the trace and resolves it to a manifest","Names the manifest's contents: adapter hash, pinned base revision, frozen dataset hashes/provenance, frozen eval results and shipping decision","Notes archive-not-delete as what keeps the chain alive after deprecation","Frames these as delivery-time policies (no manifest, no serving; labels on every trace) rather than after-the-fact documentation"]}
]);
