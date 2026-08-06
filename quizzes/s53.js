QUIZ.register("s53", [
{type:"mc",topic:"the decision",q:"What's the one-line test for whether fine-tuning is the right tool?",
 options:[
 {t:"Is the gap in what the model KNOWS, or in how it BEHAVES?",correct:true,why:"Knowledge goes to retrieval every time — facts change and you need citations. Behaviour is what the fine-tuning stage actually trains."},
 {t:"Do we have enough data?",why:"Volume is a feasibility question that comes second. Plenty of teams have 50,000 examples of the wrong thing."},
 {t:"Can we afford a GPU?",why:"The GPU is the cheapest part. The dataset is the cost."},
 {t:"Is the base model good enough?",why:"Too vague to act on, and it invites fine-tuning as a general-purpose fix."}]},
{type:"multi",topic:"legitimate cases",q:"Which are genuine cases for fine-tuning? Select all that apply.",
 options:[
 {t:"Locking a house style across thousands of calls",correct:true,why:"Style is behaviour, and a prompt buys it weakly and per-call."},
 {t:"A multi-thousand-token instruction prompt called a million times a day",correct:true,why:"An economics case: train the instructions in and the prompt shrinks to the input."},
 {t:"Getting a small fast model to match a big one on one narrow task",correct:true,why:"Routinely achievable, and it's the distillation play — a fraction of the cost and latency."},
 {t:"Teaching the model your product catalogue",why:"Knowledge. Facts change, you lose citations, and it half-works — which is worse than not working."}]},
{type:"mc",topic:"LoRA",q:"What does LoRA actually train?",
 options:[
 {t:"Two small matrices alongside the frozen original weights, whose product has the same shape.",correct:true,why:"You train a fraction of a percent of the parameters and ship an adapter measured in megabytes, while the base keeps its general ability."},
 {t:"Every weight in the model, at lower precision.",why:"That's full fine-tuning with quantisation — a different thing, needing far more hardware."},
 {t:"Only the output layer.",why:"A common misconception. LoRA adapters are typically inserted across many layers."},
 {t:"A separate small model that post-processes the output.",why:"No second model is involved; the adapter modifies the base model's own computation."}]},
{type:"tf",topic:"the real work",q:"The hardest part of fine-tuning is configuring the training run.",answer:false,
 why:"The training command is a few lines and runs in about an hour. Producing a few hundred examples that are genuinely consistent with each other is a week of expert time, and inconsistency doesn't fail loudly — it teaches the model to average your disagreements."},
{type:"mc",topic:"baselines",q:"Why must you build a prompted baseline before fine-tuning?",
 options:[
 {t:"Without it you can't claim the fine-tune helped — and you'll often find prompting got you most of the way for none of the cost.",correct:true,why:"Same principle as any baseline in this course: a number without a comparison is uninterpretable."},
 {t:"Providers require it.",why:"Nobody requires it. It's how you avoid an expensive mistake."},
 {t:"It generates the training data.",why:"A baseline isn't a labelling strategy, though a strong model's corrected outputs can be one."},
 {t:"It makes the fine-tune converge faster.",why:"No connection to training dynamics."}]},
{type:"mc",topic:"evaluation",q:"Your fine-tune improves the task metric 14 points. What else must you check?",
 options:[
 {t:"General capability, especially refusal behaviour — heavy narrow training can degrade what your guardrails assume.",correct:true,why:"Catastrophic forgetting. A model that got better at summarising and worse at declining is a net loss in a clinical setting."},
 {t:"Nothing — a 14-point gain is decisive.",why:"It's decisive about the task and silent about everything else."},
 {t:"The training loss curve.",why:"Tells you about convergence, not about capability you didn't measure."},
 {t:"Whether the adapter file is small.",why:"An operational detail, not a quality risk."}]},
{type:"tf",topic:"the durable asset",q:"Once trained, the adapter weights are the asset worth protecting most.",answer:false,
 why:"The dataset is. The adapter is tied to a base model that will be deprecated; when that happens you retrain, which is cheap if you kept the dataset and a fresh project if you didn't. The dataset also transfers to a new base, enables distillation, and doubles as an eval set. Version it in the repo and treat the weights as a build artefact."},
{type:"mc",topic:"economics",q:"The same fine-tune that pays for itself at 40,000 calls a month — what changes at 400?",
 options:[
 {t:"The economic argument disappears, and a longer prompt buys most of the quality for nothing.",correct:true,why:"You'd save single-digit dollars a month against six expert-days plus a recurring retraining obligation. At that volume the answer is prompt engineering, and saying so is the valuable contribution."},
 {t:"Nothing — the quality gain is the same.",why:"The quality gain was mostly style, which a longer prompt buys cheaply at low volume. And quality was never the argument that carried it."},
 {t:"It becomes cheaper, since you train once.",why:"The one-off cost is unchanged while the saving it's amortised against collapses."},
 {t:"You should fine-tune a bigger model instead.",why:"Increases cost in the direction the volume can't justify."}]},
{type:"multi",topic:"dataset quality",q:"What makes a fine-tuning dataset good? Select all that apply.",
 options:[
 {t:"Internal consistency — the examples agree with each other",correct:true,why:"200 consistent examples beat 2,000 inconsistent ones. Inconsistency teaches the model to average your disagreements."},
 {t:"Examples in exactly the format and voice you want at inference",correct:true,why:"The model imitates what it's shown, including the sloppiness."},
 {t:"A held-out test set decided before you start",correct:true,why:"Fine-tuning makes leakage easy and the resulting number very flattering."},
 {t:"Maximum volume, gathered as fast as possible",why:"Volume gathered without a consistency check is how you get a model that's confidently mediocre in a new way."}]},
{type:"short",topic:"pushback",q:"A director says 'train the model on our 50,000 support tickets so it knows our products'. Respond.",
 model:"I'd split what they're asking for. Knowing the products is knowledge — that's retrieval, and it gives citations and stays current when a product changes, neither of which training does. But 50,000 tickets is an excellent dataset for the other half: if the goal is also that replies sound like our support team, that's behaviour and fine-tuning is genuinely the right tool. So probably both, with retrieval first because it's days rather than weeks and may be sufficient on its own. I'd offer to build the comparison — prompted baseline against a LoRA on a sample — so we're arguing about numbers rather than opinions.",
 rubric:["Separates knowledge from behaviour","Recommends retrieval for the facts","Concedes the legitimate fine-tuning case in the same data","Proposes a measured comparison rather than a flat no"]}
]);
