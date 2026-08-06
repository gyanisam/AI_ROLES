QUIZ.register("s82", [
{type:"mc",topic:"escalation ladder",q:"A team says 'let's fine-tune the model on our product docs so it knows our product'. Best response?",
 options:[
 {t:"Redirect to RAG — the gap is knowledge, and facts in weights go stale, can't be cited, and can't be deleted.",correct:true,why:"Knowledge injection is the single most common wrong reason to tune. An index updates tonight; a tune retrains. A later tune for answer style may still make sense — trained on Q→A pairs, not the doc corpus."},
 {t:"Agree — fine-tuning is how you add domain knowledge.",why:"It's how you add style, task shape, and vocabulary. Knowledge belongs in retrieval, where it stays fresh and citable."},
 {t:"Agree, but use a bigger model.",why:"Model size doesn't change the category error. Stale, uncitable knowledge is stale and uncitable at any size."},
 {t:"Refuse — fine-tuning never works.",why:"Overcorrection. Tuning works well for its three legitimate cases; this just isn't one of them."}]},
{type:"multi",topic:"legitimate cases",q:"Which are the legitimate cases for fine-tuning from Stage 53, made operational here? Select all that apply.",
 options:[
 {t:"Style / format internalisation the prompt can't hold reliably",correct:true,why:"Real when few-shot gets you to ~90% but misses are expensive, or the examples eat half the context window per call."},
 {t:"A narrow high-volume task where a tuned small model matches frontier accuracy at a fraction of the cost and latency",correct:true,why:"The economics case — legitimate when the task is well-defined and the volume amortises the tuning work."},
 {t:"Domain vocabulary the base model reliably garbles",correct:true,why:"Vocabulary is how things are said; it lives in weights. Distinct from knowledge — what is true this week — which lives in retrieval."},
 {t:"Injecting the current contents of a changing document corpus",correct:false,why:"That's knowledge, and it's RAG's job. Baked into weights it goes stale and can't cite sources."}]},
{type:"mc",topic:"the gate",q:"What must exist before any fine-tuning work starts, according to the hard gate?",
 options:[
 {t:"An eval set, with a measured score for the base model plus your best prompt on it.",correct:true,why:"That number is the bar the tune must clear in Stage 84. Without it, the final comparison is vibes vs vibes and the tune can't even be judged."},
 {t:"At least 50,000 training examples.",why:"Backwards — the track argues 1k excellent beats 50k scraped. Scale is not the gate; measurability is."},
 {t:"A GPU cluster reservation.",why:"LoRA tunes run on a single modest GPU. Compute is the easy part; the eval baseline is the gate."},
 {t:"Sign-off from the model vendor.",why:"Not a thing for open-model tuning, and not the gate for hosted tuning either."}]},
{type:"mc",topic:"quality vs quantity",q:"Why does the track claim 1,000 excellent examples beat 50,000 scraped ones for a style/format tune?",
 options:[
 {t:"SFT teaches the model to imitate the dataset with high fidelity — including its errors — so scale amplifies quality rather than creating it.",correct:true,why:"The LIMA result is the canonical evidence. At 1–2k scale, human review, dedup and decontamination are actually feasible, which is where the quality comes from."},
 {t:"Large datasets always overfit.",why:"Overfitting relates to epochs and capacity, not raw dataset size — more data generally reduces overfitting risk."},
 {t:"Training on 50,000 examples is computationally infeasible.",why:"It's routine. The argument is about quality, not compute."},
 {t:"Small datasets train faster, and speed is what matters.",why:"Speed is a side benefit, not the argument. The point is what the model learns to imitate."}]},
{type:"multi",topic:"curation",q:"Which steps belong in the dataset curation pipeline? Select all that apply.",
 options:[
 {t:"Near-duplicate removal on normalised text or embedding similarity",correct:true,why:"Duplicates push memorisation over generalisation, and one straddling train/val makes validation loss a lie."},
 {t:"Decontamination against the eval set, checked in both directions including near-matches",correct:true,why:"If train answers eval, the score measures memorisation. Non-negotiable."},
 {t:"Deliberately including edge cases and refusal/escalation examples",correct:true,why:"A happy-path-only dataset produces a model that has never seen how to fail well — it confabulates where the base model would hedge."},
 {t:"Keeping raw PII in examples so the model learns realistic data",correct:false,why:"Models regurgitate training data under adversarial prompting. Scrub or pseudonymise before anything reaches the weights."}]},
{type:"tf",topic:"splits",q:"It's fine to use the test set to pick the best checkpoint, as long as you don't train on it.",answer:false,
 why:"The moment the test set influences a training decision — checkpoint choice, hyperparameters, stopping — it becomes a validation set and stops being an honest judge. Checkpoint selection is the validation set's job; the test set is touched once, at the end, in Stage 84."},
{type:"mc",topic:"entity splits",q:"Why split train/val/test by entity (patient id, ticket id) rather than by row?",
 options:[
 {t:"If one entity contributes examples to both sides, the model can score well by recognising the entity instead of doing the task.",correct:true,why:"The most common silent leak in applied tunes: val and test flatter, production disappoints, and nothing in the loss curves warns you."},
 {t:"Entity splits produce equal-sized partitions.",why:"They usually don't — entities vary in size. Balance isn't the reason."},
 {t:"Row-level splitting is slower to compute.",why:"Row splitting is trivially fast. The issue is leakage, not speed."},
 {t:"Regulations require it.",why:"No regulation mandates split strategy. It's a validity requirement, not a compliance one."}]},
{type:"mc",topic:"chat template",q:"A colleague builds training strings by concatenating \"User: \" + q + \"\\nAssistant: \" + a. What's the failure?",
 options:[
 {t:"The model's real chat template uses special role tokens; training on a different format than inference presents degrades outputs silently.",correct:true,why:"Training loss looks fine, so the mismatch gets misdiagnosed as 'fine-tuning doesn't work'. Always render via tokenizer.apply_chat_template."},
 {t:"String concatenation is too slow for training pipelines.",why:"Speed is irrelevant here — the problem is the token-level format mismatch."},
 {t:"Nothing — the model learns whatever format you give it.",why:"It does learn it — and then inference uses the real template, which the model was never trained to expect. That's precisely the bug."},
 {t:"It only fails for multi-turn conversations.",why:"Single-turn breaks too: role headers and delimiters differ from the template's special tokens in every turn."}]},
{type:"tf",topic:"loss masking",q:"During SFT you generally want the loss computed only over the assistant tokens, not the user turns.",answer:true,
 why:"Completion-only loss stops the model spending capacity learning to predict user questions. Whole-sequence loss looks healthy in the curves while teaching the wrong objective — verify the trainer's masking configuration rather than assuming it."},
{type:"mc",topic:"provenance",q:"A customer whose data was in your training set files a deletion request. Which preparation decision determines whether this is routine or a crisis?",
 options:[
 {t:"Whether the data was pseudonymised before training, or a written retraining policy exists — decided before training, in writing.",correct:true,why:"Weights are effectively unerasable. Either pseudonymisation takes the data out of scope, or you accept deletion means retraining. Deciding this after the request is the crisis."},
 {t:"Which GPU the model was trained on.",why:"Hardware is irrelevant to data rights."},
 {t:"Whether the model is served with vLLM or an adapter.",why:"Serving architecture doesn't change what's in the weights."},
 {t:"The learning rate used.",why:"No hyperparameter affects deletion obligations."}]},
{type:"short",topic:"judgement",q:"A PM says: 'Our support bot's answers are correct thanks to RAG, but the tone is inconsistent and the few-shot examples cost us 3,000 tokens per call at 2M calls/month. Should we fine-tune?' Walk the framework.",
 model:"This is a legitimate case — style/format internalisation. The knowledge problem is already solved by RAG (keep it; the tune must not try to absorb the docs). The prompt has demonstrably hit its ceiling: tone still inconsistent with few-shot, and there's a concrete cost case — 3,000 tokens × 2M calls/month is ~6B prompt tokens a month that a tune could largely eliminate; compute the monthly saving against the tuning cost. Before tuning: build/confirm an eval set covering tone and format plus correctness regression checks, and measure base+best-prompt as the baseline. Then curate 1–2k real transcripts with verified-good tone, dedupe, decontaminate against the eval set, split by ticket id, scrub PII, and format as chat JSONL rendered through the model's template. Ship only if Stage 84 shows the tune beats the baseline on tone/format without regressing correctness.",
 rubric:["Identifies style/format internalisation as the legitimate case and keeps RAG for knowledge","Quantifies or names the token-cost argument as evidence the prompt rung is exhausted","Requires an eval set and a measured base+prompt baseline before tuning","Mentions curation discipline: dedupe, decontamination, entity split, or PII scrubbing"]}
]);
