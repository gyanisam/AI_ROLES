QUIZ.register("s29", [
  {
    type: "mc",
    topic: "Why evaluation matters",
    q: "What's the most consequential thing you lose without an evaluation suite?",
    options: [
      { t: "The ability to tell an improvement from a regression — so you can't improve, and no team will own the system", correct: true, why: "Prompt changes routinely trade one failure mode for another. Without a suite the loss is invisible, and 'can I tell if I broke it' is the third gate an engineering team applies before adopting anything." },
      { t: "A number to put in the project report", why: "The number is a by-product; the decision-making ability is the point." },
      { t: "Compliance with AI regulations", why: "Sometimes relevant, but not the primary engineering reason." },
      { t: "The ability to compare against competitors' benchmarks", why: "Public benchmarks tell you about someone else's task." }
    ]
  },
  {
    type: "multi",
    topic: "Golden dataset design",
    q: "Which case categories should a clinical QA golden set include? (Select all that apply.)",
    options: [
      { t: "Common-path questions", correct: true, why: "The baseline everything else is measured against." },
      { t: "Known edge cases, such as negation", correct: true, why: "These are where the measured failures actually cluster." },
      { t: "Questions the system must REFUSE to answer", correct: true, why: "Without these you measure only helpfulness and never appropriate restraint — which in healthcare matters at least as much." },
      { t: "Questions with no answer in the corpus", correct: true, why: "Tests the escape hatch. A system that scores well elsewhere while fabricating here is dangerous." },
      { t: "Questions you invented that sound plausible", why: "Invented cases are systematically easier than real ones and give a flattering, useless number. Use real user questions wherever they exist." }
    ]
  },
  {
    type: "mc",
    topic: "Reading results",
    q: "Overall pass rate 84.7%. Categories: common 96.2%, negation 61.1%, must_refuse 92.3%. What's the finding?",
    options: [
      { t: "Negation handling at 61% — the overall average hides it completely", correct: true, why: "Per-category breakdown is where the actionable finding lives. An average-based CI gate would let a negation regression ship." },
      { t: "84.7% overall is a solid result", why: "It's an aggregate that conceals a category performing at little better than chance." },
      { t: "must_refuse at 92.3% needs urgent work", why: "The weakest category by a wide margin is negation, not refusal." },
      { t: "Not enough information to say anything", why: "The category split gives you exactly what you need." }
    ]
  },
  {
    type: "mc",
    topic: "Judge calibration",
    q: "Your LLM judge agrees with human labels 62% of the time. What do you do?",
    options: [
      { t: "Don't use its scores — sharpen the rubric with concrete anchors for each score level, then re-measure", correct: true, why: "Below roughly 80% agreement the judge produces confident wrong metrics, which is worse than no metrics because you'll act on them." },
      { t: "Use the scores but note the uncertainty in the report", why: "You'd be making decisions on numbers you know are unreliable." },
      { t: "Increase the sample size to improve agreement", why: "More samples measure the disagreement more precisely; they don't reduce it." },
      { t: "Switch to a larger judge model and use it without re-checking", why: "Might help, but you'd still have to re-measure agreement before trusting it." }
    ]
  },
  {
    type: "tf",
    topic: "Evals in CI",
    q: "The full LLM evaluation suite should run on every push, like unit tests.",
    answer: false,
    why: "Evals cost real money and take minutes. Run fast structural prompt tests on every push, and the full eval nightly, on demand, and on pull requests touching prompts or retrieval. Wiring paid API calls into every commit is how CI gets disabled."
  },
  {
    type: "mc",
    topic: "Benchmarking",
    q: "Benchmarking two models, you find 4 cases only the cheap model fails and 2 cases both fail. Which insight matters more?",
    options: [
      { t: "Both — the cheap-only failures tell you what to route, and the both-fail cases tell you it's not a model problem at all", correct: true, why: "The second set is a prompt, retrieval or task-definition problem. Spending more on a bigger model won't fix them, and separating the two sets is the most useful thing a benchmark produces." },
      { t: "Only the cheap-only failures, since they determine which model to buy", why: "That's half the value, and it misses the cases where more money changes nothing." },
      { t: "Only the both-fail cases", why: "Then you'd miss the routing opportunity entirely." },
      { t: "Neither — the overall pass rates are what matter", why: "Averages tell you what to pick; failure sets tell you how to build." }
    ]
  },
  {
    type: "mc",
    topic: "Harness design",
    q: "Why run deterministic checks before calling the LLM judge?",
    options: [
      { t: "They're free and perfectly reliable, and there's no point paying a model to rate an answer that already failed a keyword check", correct: true, why: "Gating the judge on the cheap checks keeps eval cost manageable and puts as much measurement as possible into the reliable layer." },
      { t: "The judge requires deterministic scores as input", why: "It doesn't — they're independent." },
      { t: "Deterministic checks are more accurate at assessing faithfulness", why: "Faithfulness is exactly what deterministic checks can't assess, which is why you need a judge." },
      { t: "It's a requirement of the RAGAS framework", why: "No such requirement." }
    ]
  },
  {
    type: "mc",
    topic: "Online evaluation",
    q: "Your offline eval scores are excellent but users complain. What's the most likely explanation?",
    options: [
      { t: "Offline evaluation only covers the questions you thought to collect — real users ask stranger ones", correct: true, why: "This is why online signals matter, and why every production failure should become a new golden-set case." },
      { t: "The golden set is too large", why: "Size isn't the issue; representativeness is." },
      { t: "Users don't understand how to use the system", why: "Occasionally true and usually a way of blaming users for a design problem." },
      { t: "The judge model is broken", why: "Possible, but a distribution mismatch between test and real questions is far more common." }
    ]
  },
  {
    type: "short",
    topic: "Starting from nothing",
    q: "You've inherited an AI system with no evaluation at all. What do you do in week one?",
    model: "Build fifty cases in an hour rather than planning a perfect dataset. I'd pull real questions from wherever they exist — a support inbox, pilot logs, whatever the team has — because invented cases are systematically easier and give a flattering number. I'd cover four categories deliberately: common path, known edge cases, questions the system must refuse, and questions with no answer in the corpus. Then a minimal harness that runs them and reports per category, using deterministic checks first — required keywords, retrieval hit, quoted spans present in the source — since a surprising amount is measurable that way for free. That gives a baseline within a day, and the baseline is what makes every subsequent change assessable. After that I'd get domain experts labelling properly, add a judge only for the subjective dimensions and calibrate it before trusting it, and set up the loop where every production failure becomes a new case. The instinct to wait for a proper dataset is what leaves teams with nothing six months later.",
    rubric: [
      "Starts small and fast — 50 real cases, not a perfect dataset",
      "Uses real questions rather than invented ones, and says why",
      "Covers refuse / not-in-corpus categories, not just happy path",
      "Deterministic checks first; judge added later and calibrated",
      "Sets up the loop turning production failures into new cases"
    ]
  },
  {
    type: "mc",
    topic: "Provenance",
    q: "Why record dataset version, prompt version and model with every eval run?",
    options: [
      { t: "A score is uninterpretable later without knowing what produced it — otherwise you can't compare two runs or explain a change", correct: true, why: "Same reason prompt versioning matters. Three weeks on, '87%' means nothing without knowing which dataset, prompt and model." },
      { t: "It's required for regulatory compliance", why: "Sometimes helpful for audit, but the engineering reason is comparability." },
      { t: "It makes the results file larger and more thorough", why: "Volume isn't value." },
      { t: "The judge needs it to score correctly", why: "The judge doesn't see it." }
    ]
  }
]);
