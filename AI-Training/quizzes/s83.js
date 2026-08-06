QUIZ.register("s83", [
{type:"mc",topic:"LoRA mechanics",q:"In LoRA, what is actually trained?",
 options:[
 {t:"Two thin matrices A and B per adapted layer, whose product forms a low-rank update added to the frozen base weight.",correct:true,why:"W′ = W + (α/r)·B·A. Only A and B get gradients — under 1% of parameters — which is where the memory and cost savings come from."},
 {t:"The full weight matrices, but at lower precision.",why:"That's just quantised full fine-tuning. LoRA freezes the base weights entirely — no gradients flow to W."},
 {t:"Only the final output layer.",why:"LoRA adapters attach across many layers, typically the attention projections and often the MLPs too."},
 {t:"The tokenizer's embedding table.",why:"Embeddings are usually frozen with the rest of the base model in a standard LoRA setup."}]},
{type:"mc",topic:"initialisation",q:"Why is the B matrix initialised to zero?",
 options:[
 {t:"So B·A starts at zero and training begins from exactly the base model's behaviour, drifting only as the data pushes it.",correct:true,why:"With both matrices random, the adapters would inject noise into every adapted layer before any learning happened — starting the model off worse than base and destabilising training."},
 {t:"Zero matrices use less memory.",why:"A zero-initialised matrix occupies the same memory as a random one."},
 {t:"It prevents overfitting.",why:"Initialisation doesn't govern overfitting — epochs, data quality and capacity do."},
 {t:"The optimiser requires it.",why:"Adam has no such requirement. It's about starting from an unmodified model."}]},
{type:"mc",topic:"memory",q:"Where does most of the memory saving in LoRA actually come from?",
 options:[
 {t:"No optimiser state or gradients are kept for the frozen base weights — Adam's per-parameter moments only exist for the tiny adapters.",correct:true,why:"Optimiser state (two moments per parameter, often fp32) is the real killer in full fine-tuning — several times the weights themselves. Freezing the base eliminates it."},
 {t:"The base weights are deleted after loading.",why:"The base weights stay in memory — they're needed for every forward pass."},
 {t:"LoRA uses a smaller vocabulary.",why:"The vocabulary and tokenizer are untouched."},
 {t:"Activations are not computed for frozen layers.",why:"Forward activations are still computed everywhere; gradients still flow through frozen layers to reach the adapters."}]},
{type:"mc",topic:"QLoRA",q:"What does QLoRA change relative to plain LoRA?",
 options:[
 {t:"The frozen base is stored in 4-bit NF4 and dequantised on the fly, while the adapters stay in higher precision.",correct:true,why:"The adapters are unchanged. Weight memory for an 8B model drops from ~16GB to ~5GB, fitting the whole job on a 24GB GPU — at the cost of slower steps and a small quality trade."},
 {t:"It trains the adapters in 4-bit too.",why:"Adapters stay bf16 — quantising the trained parameters would cripple the gradient updates."},
 {t:"It uses a different adapter architecture than LoRA.",why:"Same B·A adapters. Only the storage of the frozen base changes."},
 {t:"It removes the need for a GPU.",why:"It shrinks the GPU needed, from multi-GPU to a single consumer card. Training still wants a GPU."}]},
{type:"multi",topic:"hyperparameters",q:"Which knobs genuinely matter most in a LoRA fine-tune, per this stage? Select all that apply.",
 options:[
 {t:"Learning rate",correct:true,why:"The knob to sweep first. LoRA runs ~10× hotter than full tuning; 1e-4–3e-4 is the working range."},
 {t:"Number of epochs, governed by validation loss",correct:true,why:"Small curated sets overfit fast — 1–3 epochs, stopping where validation flattens."},
 {t:"Which modules the adapters target (all-linear vs attention-only)",correct:true,why:"A real capacity difference that changes results more than fiddling rank between 16 and 32."},
 {t:"Alpha, swept independently of learning rate",correct:false,why:"Alpha's effect is a multiplier on the adapter path and folds into LR almost directly. Set α=2r by convention and tune the LR."}]},
{type:"mc",topic:"rank",q:"Your r=16 LoRA isn't learning the task. The most likely productive fix?",
 options:[
 {t:"Look at the dataset — quality, formatting, loss masking — before touching rank.",correct:true,why:"Results plateau early in rank; the LoRA paper found even r=1–4 competitive on many tasks. If 16 can't learn it, 256 will memorise it, not learn it."},
 {t:"Raise rank to 256.",why:"More capacity applied to a data problem produces memorisation, not learning."},
 {t:"Lower the dropout.",why:"Folklore territory — dropout at 0.05 is not why a task fails to train."},
 {t:"Switch the scheduler from cosine to linear.",why:"Scheduler shape is a second-order effect; it doesn't rescue a run that isn't learning."}]},
{type:"mc",topic:"loss curves",q:"Train loss keeps falling; validation loss fell for 150 steps and is now rising steadily. What is happening and what ships?",
 options:[
 {t:"Overfitting — the model is memorising the training set; ship the checkpoint at the validation minimum.",correct:true,why:"The classic signature. load_best_model_at_end automates keeping the val-minimum checkpoint; next run, fewer epochs or better data."},
 {t:"Healthy convergence — ship the final checkpoint.",why:"Rising validation loss means later checkpoints are worse on unseen data. The final checkpoint is the most memorised one."},
 {t:"Learning rate too low — restart hotter.",why:"Too-low LR shows as neither curve moving. These curves show fast learning followed by memorisation."},
 {t:"The validation set is broken.",why:"Possible in general, but a smooth fall-then-rise is textbook overfitting, not a data bug."}]},
{type:"tf",topic:"loss vs eval",q:"A good validation loss curve is sufficient evidence to announce the fine-tune succeeded.",answer:false,
 why:"Loss picks checkpoints; it doesn't prove task quality. A model can hit lovely loss by matching surface format while failing the task — and loss says nothing about regression on general capability. The judge is Stage 84's eval: tuned vs base+prompting on the golden set."},
{type:"tf",topic:"leakage",q:"An unusually low validation loss should prompt a check for train/validation leakage rather than a celebration.",answer:true,
 why:"Near-duplicates straddling the split, or entities present on both sides, make validation partly memorised. Suspiciously good numbers are a bug signature in tuning — verify the Stage 82 dedupe and entity-split discipline held."},
{type:"mc",topic:"hosted vs self",q:"When does a hosted fine-tuning API typically beat self-hosted LoRA on serving economics?",
 options:[
 {t:"At low or spiky volume — you pay per token and nothing idles, while a rented GPU would sit mostly unused.",correct:true,why:"The crossover sits where monthly token spend passes GPU rent. Above it, self-hosting wins on compute — if you price the ops burden honestly."},
 {t:"At sustained high volume.",why:"That's where self-hosting wins — per-token charges scale with volume while the GPU cost is flat."},
 {t:"When training data cannot leave your security boundary.",why:"That's a hard argument for self-hosting — hosted tuning sends your data to the provider."},
 {t:"Never — hosted is always more expensive.",why:"At trickle volume, hosted is usually cheaper: an idle dedicated GPU costs the same as a busy one."}]},
{type:"mc",topic:"adapter artifact",q:"After training, trainer.save_model on a PEFT model saves roughly what?",
 options:[
 {t:"Only the adapter weights — a file in the tens-to-hundreds of megabytes, not the multi-gigabyte base model.",correct:true,why:"The base is unchanged and referenced by name. This small artifact is what makes Stage 85's adapter versioning and hot-swapping practical."},
 {t:"A full copy of the fine-tuned 16GB model.",why:"Only if you explicitly merge and save. The PEFT save is the adapter alone."},
 {t:"Just the training configuration.",why:"Config is saved alongside, but the trained A and B matrices are the artifact."},
 {t:"The optimizer state for resuming.",why:"Checkpoints can include it, but the final save_model artifact is the adapter weights."}]},
{type:"short",topic:"judgement",q:"A teammate's LoRA run shows both loss curves nearly flat from step one at a low value, and they want to ship it because 'it converged instantly'. What do you check, and what do you tell them?",
 model:"Instant convergence is a bug signature, not a triumph — real learning shows a falling curve. First check what tokens the loss is computed on: if completion-only masking is off, easy-to-predict user/boilerplate tokens dominate and the loss is trivially low while teaching little. Second, decode a few collated batches by hand to catch template bugs — every target rendered near-identical, or the model effectively predicting padding. Third, confirm the chat template matches the model (Stage 82's discipline). Tell them: nothing ships on a loss curve anyway — the gate is the Stage 84 eval of tuned vs base+prompting, and a model that learned nothing will lose that comparison, which is exactly what the gate is for.",
 rubric:["Recognises flat-from-start low loss as a probable formatting/masking bug","Proposes concrete checks: loss masking, decoding collated batches, chat template","States that loss curves never justify shipping — the eval comparison does","Communicates the finding without shipping the broken run"]}
]);
