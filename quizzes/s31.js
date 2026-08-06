QUIZ.register("s31", [
  {
    type: "multi",
    topic: "Reproducibility",
    q: "Beyond code and dependencies, what must be recorded for an AI experiment to be reproducible? (Select all that apply.)",
    options: [
      { t: "Model identifier including version", correct: true, why: "Providers update models. An unpinned model changes behaviour with no deploy on your side." },
      { t: "Prompt version from the registry", correct: true, why: "The most frequently changed input, and the one most likely to explain a moved number." },
      { t: "Retrieval index version and the embedding model that built it", correct: true, why: "A re-chunk or embedding change is as behaviour-changing as a prompt change." },
      { t: "Eval dataset version", correct: true, why: "A score is meaningless without knowing what it was measured against." },
      { t: "The developer's operating system", why: "Almost never material when the heavy lifting happens in a hosted API." }
    ]
  },
  {
    type: "mc",
    topic: "Experiment discipline",
    q: "Why change only one thing per experiment?",
    options: [
      { t: "Otherwise you can't attribute the result to a cause, and you've learned nothing you can reuse", correct: true, why: "Two changes producing a 3-point gain might be +5 and −2. You'd keep both, including the one that hurt." },
      { t: "Because API rate limits prevent running multiple variants", why: "Not a constraint." },
      { t: "Because eval suites can only measure one variable", why: "They measure the outcome; attribution is the issue." },
      { t: "It isn't necessary if the overall score improves", why: "That's exactly how a harmful change gets shipped inside a net gain." }
    ]
  },
  {
    type: "mc",
    topic: "Logging failures",
    q: "Why log experiments that you reverted?",
    options: [
      { t: "It stops the team retrying the same idea in six months, and \"HyDE cost 43% more for 0.2 points on our corpus\" is genuinely useful", correct: true, why: "A log of what didn't work is worth as much as a log of what did — and it's the part almost everyone omits." },
      { t: "For regulatory audit trails", why: "Occasionally relevant; the engineering value is avoiding repeated work." },
      { t: "To show how much work was done", why: "Volume isn't the point." },
      { t: "Because the eval framework requires it", why: "No framework requires it — it's a discipline." }
    ]
  },
  {
    type: "mc",
    topic: "Fine-tuning decision",
    q: "Your model doesn't know your company's product catalogue. What's the right approach?",
    options: [
      { t: "RAG — it's missing facts, and retrieval also gives citations and lets the catalogue change without retraining", correct: true, why: "Fine-tuning imitates the behavioural training stage, so it changes how the model responds far better than what it knows. Using it to install facts is the classic expensive mistake." },
      { t: "Fine-tune on the product catalogue", why: "Wrong training stage, frozen at training time, no citations, and it needs redoing whenever the catalogue changes." },
      { t: "A longer system prompt containing the whole catalogue", why: "Works only for a small catalogue, and you pay for those tokens on every single call." },
      { t: "A larger model", why: "It was never trained on your private catalogue, at any size." }
    ]
  },
  {
    type: "tf",
    topic: "Fine-tuning cost",
    q: "With LoRA making training cheap, the main cost of fine-tuning is the training run itself.",
    answer: false,
    why: "The dataset is the work — hundreds of curated, maintained examples. Then iteration slows from seconds to hours, the model is frozen so new requirements mean re-tuning, and you now own a model with versioning, evaluation, rollback and a deprecation story. LoRA moved the break-even point; it didn't remove the maintenance."
  },
  {
    type: "mc",
    topic: "Cost monitoring",
    q: "Your cascade's escalation rate has drifted from 18% to 47%. Why does this need an alert rather than a weekly report?",
    options: [
      { t: "The saving has collapsed — escalated requests pay for both calls, so the cascade is barely beating always-strong", correct: true, why: "At a 3x price ratio, 18% escalation saves ~49% and 47% saves only ~20%. It has not yet inverted (break-even is ~67%) but the trend is the alert, and it looks fine in every dashboard except billing." },
      { t: "High escalation means the cheap model has been deprecated", why: "Nothing to do with deprecation." },
      { t: "It indicates a security problem", why: "It's an economics problem." },
      { t: "It doesn't matter — quality improves when more requests escalate", why: "Quality may improve, but you're now paying more than the simpler always-strong design." }
    ]
  },
  {
    type: "mc",
    topic: "Tracing vs tracking",
    q: "What does request tracing give you that experiment tracking doesn't?",
    options: [
      { t: "What happened on one specific request — the chunks retrieved, the prompt version used, where the time and cost went", correct: true, why: "Experiment tracking answers 'which configuration was better'. Tracing answers a user complaint about a particular answer. You need both." },
      { t: "Higher accuracy", why: "Observability doesn't change quality directly." },
      { t: "Lower cost", why: "It reveals where cost is, but adds a small overhead itself." },
      { t: "Reproducible experiments", why: "That's what experiment tracking is for." }
    ]
  },
  {
    type: "mc",
    topic: "Reading a run log",
    q: "Run r-020 dropped overall pass rate by only 4.6 points but was reverted. Why?",
    options: [
      { t: "The negation category collapsed — per-category discipline caught what an average would have hidden", correct: true, why: "This is exactly the Stage 29 point in action. An average-based decision ships regressions in the categories that matter most for safety." },
      { t: "Any drop in pass rate should be reverted", why: "r-019 was kept at minus 0.7 points because it cut cost by 66%. Trade-offs are allowed when they're visible." },
      { t: "It increased cost", why: "It reduced cost — that was the point of the change." },
      { t: "The hypothesis was poorly written", why: "The hypothesis was fine; it was simply wrong, which is a valid outcome." }
    ]
  },
  {
    type: "short",
    topic: "Presenting AIDLC practice",
    q: "An interviewer asks how you approach improving an AI system. What do you describe?",
    model: "A loop, and I'd make it concrete rather than abstract. One change at a time, each with a written hypothesis before I start, measured against the same golden set and reported per category rather than as a single average, then a recorded decision — keep, revert or investigate — including for the ones I revert. I'd walk through my actual run log: hybrid search kept, re-ranking kept, HyDE reverted at 43% more cost for 0.2 points, contextual retrieval kept, cascade kept at minus 0.7 points for minus 66% cost. And one I reverted specifically because of the per-category view, where routing negation questions to the cheap model looked like a small overall drop but collapsed the negation category entirely. Every run records the model version, prompt version, index version and dataset version, because any of those moving changes the number with no code change. The reverted experiments matter as much as the kept ones — they're what stops the team retrying the same idea next year.",
    rubric: [
      "Describes the loop: hypothesis → one change → measure → decide → record",
      "Per-category reporting, not just an average",
      "Gives concrete examples including reverted experiments with numbers",
      "Mentions provenance fields needed for the result to mean anything",
      "Explains why failures are logged"
    ]
  },
  {
    type: "mc",
    topic: "Model pinning",
    q: "Why pin model versions and run the eval suite on a schedule rather than only on deploy?",
    options: [
      { t: "A provider-side model update can change behaviour with no deploy on your side — pinning prevents it, and scheduled evals catch what pinning can't", correct: true, why: "Belt and braces for the one input you don't control. Without it your eval history also becomes incomparable over time." },
      { t: "Scheduled evals are cheaper than on-deploy evals", why: "Same cost per run." },
      { t: "Providers require pinning for production use", why: "Not generally a requirement." },
      { t: "It improves latency", why: "No performance effect." }
    ]
  }
]);
