QUIZ.register("s12", [
  {
    type: "mc",
    topic: "Attention mechanism",
    q: "In attention, what role does the KEY vector play?",
    options: [
      { t: "It advertises what a token has to offer, so other tokens' queries can match against it", correct: true, why: "Library analogy: query is your request, key is the spine label, value is the contents. Matching queries to keys produces the weights." },
      { t: "It contains the token's actual content that gets passed on", why: "That's the value. The key is only used for matching." },
      { t: "It stores what the token is looking for", why: "That's the query." },
      { t: "It encodes the token's position in the sequence", why: "Position is handled separately by positional encoding." }
    ]
  },
  {
    type: "mc",
    topic: "Why attention mattered",
    q: "What made attention the breakthrough over earlier sequential architectures?",
    options: [
      { t: "It connects every token to every other directly and computes all positions in parallel, which made internet-scale training feasible", correct: true, why: "Capability came from scale, scale came from parallelism, parallelism came from attention. Earlier architectures processed left to right, so distant connections faded through a long chain." },
      { t: "It uses far fewer parameters than previous approaches", why: "Transformers are typically much larger, not smaller." },
      { t: "It removed the need for training data", why: "It needs vastly more training data, which is exactly what the parallelism enabled." },
      { t: "It guarantees the model won't hallucinate", why: "Nothing in the architecture verifies anything." }
    ]
  },
  {
    type: "mc",
    topic: "Quadratic cost",
    q: "Why does doubling the context length roughly quadruple attention cost?",
    options: [
      { t: "Every token attends to every other token, so the number of pairs grows with the square of sequence length", correct: true, why: "You can derive this from the mechanism, which is why 'just put everything in the context window' is a poor default even before quality considerations." },
      { t: "The model runs twice as many layers on longer inputs", why: "Layer count is fixed by the architecture." },
      { t: "Longer prompts require higher precision arithmetic", why: "Precision doesn't change with input length." },
      { t: "It doesn't — cost scales linearly with tokens", why: "Linear is what people assume; attention is quadratic in sequence length." }
    ]
  },
  {
    type: "mc",
    topic: "Training stages",
    q: "Which training stage is responsible for a model answering the question you asked rather than continuing your text?",
    options: [
      { t: "Instruction tuning — fine-tuning on curated instruction/response pairs", correct: true, why: "A purely pretrained model knows a great deal and follows instructions badly; ask it a question and it may continue with more questions." },
      { t: "Pretraining", why: "Pretraining installs knowledge via next-token prediction. Instruction-following comes afterwards." },
      { t: "Preference tuning (RLHF)", why: "That refines helpfulness and safety on top — and brings sycophancy with it — but instruction-following comes first." },
      { t: "Quantization", why: "A deployment optimisation, not a training stage." }
    ]
  },
  {
    type: "mc",
    topic: "Fine-tuning vs knowledge",
    q: "Using the training-stage picture, why does fine-tuning change style better than it adds facts?",
    options: [
      { t: "Knowledge came from pretraining over an enormous corpus; fine-tuning imitates the much smaller behavioural stage", correct: true, why: "You're doing a small version of instruction tuning, so you get behavioural change reliably and factual recall unreliably — and frozen at training time regardless." },
      { t: "Fine-tuning only modifies the output layer", why: "It typically adjusts many weights, or adds an adapter across layers." },
      { t: "Facts are stored in the attention layers, which fine-tuning skips", why: "Fine-tuning doesn't skip layers, and knowledge is thought to sit largely in the feed-forward layers — which is itself a hedged research finding." },
      { t: "It doesn't — fine-tuning is the correct way to add company knowledge", why: "That's the classic expensive mistake. Retrieval is the answer, and it gives you citations too." }
    ]
  },
  {
    type: "tf",
    topic: "Tokenization limits",
    q: "With a well-crafted prompt, a model can reliably count the letters in a word.",
    answer: false,
    why: "It never sees letters — text is tokenized first, so 'strawberry' might be three tokens. It's a representation boundary rather than a reasoning failure, which is why prompting doesn't fix it reliably and a code tool does."
  },
  {
    type: "multi",
    topic: "What the mechanism explains",
    q: "Which Track 3 observations follow directly from the transformer mechanism? (Select all that apply.)",
    options: [
      { t: "Chain-of-thought helps because written reasoning becomes context the answer is predicted from", correct: true, why: "One token at a time, conditioned on everything before. The model commits to token 1 before knowing token 50." },
      { t: "Hallucination is fluent and confident because fluency and accuracy share the same machinery", correct: true, why: "There is no verification step anywhere in the stack." },
      { t: "Temperature changes variety, not confidence, because it rescales logits before softmax", correct: true, why: "That's the entire mechanism — nothing about certainty changes." },
      { t: "Material in the middle of a long prompt is used less reliably", correct: true, why: "Attention is spread across far more tokens, and position handling weakens at distance." },
      { t: "Models are deterministic at temperature 0 because sampling is disabled", why: "Batching and hardware non-determinism still produce variation. Never build on byte-identical output." }
    ]
  },
  {
    type: "mc",
    topic: "Encoder vs decoder",
    q: "You have 5,000 labelled examples and need to classify high-volume text into eight fixed categories. What's likely the best choice?",
    options: [
      { t: "A fine-tuned small encoder model — often more accurate, ~1000× cheaper, and milliseconds on a CPU", correct: true, why: "Under-used, because the conversation defaults to 'which LLM?'. It's also deterministic, which matters for audit." },
      { t: "A frontier LLM with a carefully engineered prompt", why: "Works, but you're paying enormously more per call for a task where you already have the labels to train something better." },
      { t: "A decoder-only model fine-tuned on the examples", why: "Possible but heavier than necessary — you don't need generation for classification." },
      { t: "A multimodal model", why: "Irrelevant to a text classification task." }
    ]
  },
  {
    type: "short",
    topic: "Explaining attention simply",
    q: "Explain attention to a non-technical colleague in under 100 words, without using 'vector', 'matrix' or 'dot product'.",
    model: "When the model reads a sentence, each word needs to work out which other words matter to it. So every word puts out two things: a request saying what it's looking for, and a label saying what it can offer. The model matches every request against every label and scores how well they fit. Each word then updates itself by blending in the words that scored highest. So in 'the nurse gave the patient her chart', the word 'her' pays most attention to 'nurse'. Doing that repeatedly is how the model builds up an understanding of the sentence.",
    rubric: [
      "Uses a request/offer or search/label framing rather than jargon",
      "Explains that matching produces weights and weights blend information",
      "Gives a concrete example of a word attending to another",
      "Stays under ~100 words and would be understood by a non-technical listener"
    ]
  },
  {
    type: "mc",
    topic: "Sycophancy",
    q: "Why do LLMs tend to agree with the user too readily?",
    options: [
      { t: "Preference tuning optimised the model for answers humans rate highly, and people rate agreement highly", correct: true, why: "A predictable consequence of the training objective, not an oversight. You design around it — avoid leading questions when you want an honest evaluation." },
      { t: "It's a deliberate safety feature", why: "It's a side effect of the reward signal, not a designed behaviour." },
      { t: "The training data contains mostly agreeable text", why: "The pretraining corpus is full of disagreement. The effect comes from the preference stage." },
      { t: "It happens only at high temperature", why: "Unrelated to sampling temperature." }
    ]
  }
]);
