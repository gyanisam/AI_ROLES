QUIZ.register("s13", [
  {
    type: "mc",
    topic: "Why hallucination happens",
    q: "What's the mechanical reason an LLM invents a plausible-sounding study that doesn't exist?",
    options: [
      { t: "It predicts plausible continuations, and there's no separate step that checks truth — so it's exactly as fluent when wrong", correct: true, why: "Fluency and accuracy come from the same mechanism. This is structural, not a bug awaiting a patch." },
      { t: "It was trained on inaccurate data about that study", why: "It usually has no data about it at all — that's precisely why it generates something plausible instead." },
      { t: "The temperature was set too high", why: "Temperature affects variety. A confident fabrication happens at temperature 0 too." },
      { t: "The context window was exceeded", why: "That causes truncation or an error, not invention." }
    ]
  },
  {
    type: "mc",
    topic: "Reducing hallucination",
    q: "Which change most reliably reduces fabricated answers?",
    options: [
      { t: "Supply sources and give an explicit permitted response like 'reply exactly NOT IN SOURCES'", correct: true, why: "It makes declining a plausible continuation. You reduce hallucination by changing what's likely, not by requesting honesty." },
      { t: "Add 'do not make anything up' to the system prompt", why: "A preference, not a constraint. It helps far less than people expect because it doesn't change what continuation is probable." },
      { t: "Lower the temperature to 0", why: "Makes the fabrication more consistent, not less likely." },
      { t: "Ask the model to double-check its answer", why: "Some benefit, but it's checking against the same flawed context. Grounding in sources is the structural fix." }
    ]
  },
  {
    type: "mc",
    topic: "Chain of thought",
    q: "Why does asking a model to 'reason step by step' improve accuracy on multi-step problems?",
    options: [
      { t: "The intermediate reasoning becomes part of the context the final answer is predicted from, making the right answer a more probable continuation", correct: true, why: "The model commits to early tokens before working anything out. Writing the reasoning gives it better inputs to predict from." },
      { t: "It makes the model allocate more computation per token", why: "Each token gets the same computation. What changes is how many tokens of useful context exist before the answer." },
      { t: "It switches the model into a different reasoning mode", why: "There's no mode switch in a standard model — it's the same next-token prediction throughout." },
      { t: "It reduces the temperature automatically", why: "No parameter changes." }
    ]
  },
  {
    type: "tf",
    topic: "Determinism",
    q: "Setting temperature to 0 guarantees the same input always produces byte-identical output.",
    answer: false,
    why: "It makes output far more consistent, and people over-claim from there. Batching, hardware and infrastructure can still introduce differences. Never build a system whose correctness depends on byte-identical output — validate structure and evaluate content instead."
  },
  {
    type: "mc",
    topic: "Tokens",
    q: "Why is 'hyperlipidemia' more expensive to process than 'high cholesterol'?",
    options: [
      { t: "Rare words split into several tokens, while common words are usually one", correct: true, why: "Tokenizers are built from frequency statistics. Medical, legal and non-English text costs more per word — worth measuring on your own data rather than assuming the ¾-of-a-word rule." },
      { t: "Longer words always cost proportionally more", why: "Length correlates, but frequency is what actually determines the split. A long common word can be one token." },
      { t: "Medical terms are charged at a premium rate", why: "Pricing is per token, with no category distinction." },
      { t: "It isn't — token count depends only on character count", why: "It genuinely doesn't. Paste both into a tokenizer and see." }
    ]
  },
  {
    type: "multi",
    topic: "Prompt anatomy",
    q: "Which parts of a prompt do the most work in practice? (Select all that apply.)",
    options: [
      { t: "Output format specification", correct: true, why: "Without it you're parsing prose, and prose changes shape between runs." },
      { t: "Explicit constraints, especially about what to do when data is absent", correct: true, why: "'Use null if not present' converts guessing into an honest gap." },
      { t: "Worked examples", correct: true, why: "Usually the single biggest quality jump for a format-sensitive task." },
      { t: "An impressive role like 'you are a world-class expert'", why: "Mostly folklore. A role that genuinely narrows the domain helps a little; superlatives don't." },
      { t: "Restating the key constraint after a long input", correct: true, why: "Cheap, and disproportionately effective on long prompts for lost-in-the-middle reasons." }
    ]
  },
  {
    type: "mc",
    topic: "Context layout",
    q: "You're passing a 40-page document plus instructions. Where should the instructions go?",
    options: [
      { t: "At the start, and restate the key constraint again at the end after the document", correct: true, why: "Beginning and end of a long context are used more reliably than the middle. Restating costs a few tokens and is one of the cheapest quality wins available." },
      { t: "Only at the very end, so they're freshest", why: "Better than the middle, but you lose the framing benefit of stating the task before the model reads the document." },
      { t: "In the middle, surrounded by the document", why: "The worst position — most likely to be under-used." },
      { t: "Position makes no difference in a large context window", why: "Window size and uniform attention are different things. Test it on your own inputs." }
    ]
  },
  {
    type: "mc",
    topic: "Making absence explicit",
    q: "A clinical summary prompt is missing this line: 'Write \"None documented\" if absent — never omit this section.' Why does adding it matter so much?",
    options: [
      { t: "Without it, a missing allergies section is indistinguishable from a patient with no allergies", correct: true, why: "It converts a dangerous silent failure into a visible statement. The highest-value prompt lines are usually the ones that make an absence explicit." },
      { t: "It makes the output shorter", why: "It makes it slightly longer, and worth it." },
      { t: "It improves the model's medical knowledge", why: "It changes the output contract, not the model." },
      { t: "It reduces token cost", why: "It adds tokens." }
    ]
  },
  {
    type: "short",
    topic: "Prompting vs engineering",
    q: "A colleague says they've 'improved the prompt' and wants to deploy. What do you ask, and why?",
    model: "I'd ask what they measured it against. Improving a prompt without an evaluation set is fiddling — you're comparing a handful of outputs you happened to look at, which is exactly the sample most likely to confirm what you already believe. So: which golden-set cases got better, which got worse, and what happened to the failure categories we care about. Prompt changes often trade one failure mode for another, and the ones that regress are invisible unless you look. I'd also want the prompt versioned so the change is reviewable as a diff and results can be traced back to it, and I'd check the token cost didn't quietly double. If there's no eval set yet, then building one is the actual next task, not the deploy.",
    rubric: [
      "Asks for measurement against a golden set, not impressions",
      "Notes that prompt changes trade failure modes and regressions hide",
      "Mentions prompt versioning / traceability",
      "Mentions cost or another guardrail"
    ]
  },
  {
    type: "mc",
    topic: "Limits of prompting",
    q: "Which problem can prompting NOT solve?",
    options: [
      { t: "The model doesn't know the contents of your company's internal policy documents", correct: true, why: "No wording retrieves information the model was never given. That's what retrieval is for." },
      { t: "The output format is inconsistent between runs", why: "A schema plus examples plus validation fixes this well." },
      { t: "The model omits a required section when the data is missing", why: "An explicit 'write None documented' rule fixes this directly." },
      { t: "The model answers questions it should decline", why: "An explicit escape hatch and a grounding requirement handle most of this." }
    ]
  }
]);
