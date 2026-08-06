QUIZ.register("s00", [
  {
    type: "mc",
    topic: "AI vs ML vs GenAI",
    q: "A system reads structured hospital admission records and outputs a number between 0 and 1 representing readmission risk. What is it?",
    options: [
      { t: "Classical machine learning", correct: true, why: "Structured input, a learned function, a numeric output — the textbook definition." },
      { t: "Generative AI", why: "Generative AI produces new content — text, images, audio. A risk score is a prediction, not generated content." },
      { t: "An agent", why: "There is no loop and no decision about what to do next. It's a single scoring call." },
      { t: "Deep learning, by definition", why: "It might use a neural network, but gradient boosting is more likely and equally valid. Deep learning is one way to do ML, not a synonym for it." }
    ]
  },
  {
    type: "mc",
    topic: "What makes something agentic",
    q: "What single feature most clearly makes a system 'agentic' rather than just an LLM call?",
    options: [
      { t: "It can choose actions, see the results, and decide what to do next", correct: true, why: "The loop plus the ability to act is the defining property. Everything else is detail." },
      { t: "It uses a very large model", why: "Model size is irrelevant. A small model in a tool loop is an agent; a huge model answering one question is not." },
      { t: "It has a long system prompt", why: "Prompt length says nothing about architecture." },
      { t: "It retrieves documents before answering", why: "That's RAG. Useful, but a single fixed retrieval step involves no decision-making by the model." }
    ]
  },
  {
    type: "mc",
    topic: "How the role is measured",
    q: "According to the job description this course is built from, what is the primary measure of success?",
    options: [
      { t: "The percentage of AI solutions that reach production and deliver business value", correct: true, why: "Stated explicitly in the posting. It's why production and evaluation get two whole tracks here." },
      { t: "Model accuracy on benchmark datasets", why: "Benchmarks are a means, not the goal. A model that scores well and never ships scores zero on the actual metric." },
      { t: "Number of experiments run per quarter", why: "This is the trap the posting explicitly distances itself from — 'unlike traditional data science roles focused solely on experimentation'." },
      { t: "Papers or patents produced", why: "That's a research role, which this deliberately is not." }
    ]
  },
  {
    type: "multi",
    topic: "When not to use AI",
    q: "Which of these are legitimate reasons to tell a stakeholder NOT to build an AI solution? (Select all that apply.)",
    options: [
      { t: "The rule is already known, stable, and can be written in one line of code", correct: true, why: "A deterministic rule is cheaper, faster, auditable and never hallucinates. Use it." },
      { t: "There is no agreed way to measure whether the output is correct", correct: true, why: "Without a success metric you can't distinguish improvement from noise — you'd be shipping blind." },
      { t: "The cost of a wrong answer is high and no human review is possible", correct: true, why: "Unreviewed high-stakes automation is how AI projects end up in the news for the wrong reasons." },
      { t: "The team has not used that particular framework before", why: "Unfamiliarity is a learning cost, not a reason the solution is wrong. Weak reasoning like this damages your credibility." },
      { t: "The relevant data doesn't exist yet", correct: true, why: "Correct — and the professional version is 'let's instrument this first and revisit', not a flat no." }
    ]
  },
  {
    type: "tf",
    topic: "LLM vs classical ML economics",
    q: "For a high-volume scoring task on purely structured data, an LLM is usually the better engineering choice than a gradient-boosted tree.",
    answer: false,
    why: "Almost never. The tree is typically thousands of times cheaper per call, faster, deterministic, and far easier to explain to a regulator. Reaching for an LLM on tabular data is a classic beginner tell."
  },
  {
    type: "mc",
    topic: "POC to production",
    q: "A working prototype gets great feedback in a demo. Which gap is most likely to stop it reaching production?",
    options: [
      { t: "No evaluation harness, so nobody can prove a change is an improvement", correct: true, why: "Without this, every future change is a gamble and the engineering team correctly refuses to own it. The most common blocker by a wide margin." },
      { t: "The prompt could be worded more elegantly", why: "Cosmetic. Prompts get rewritten constantly; that's not what blocks adoption." },
      { t: "It uses a slightly older model version", why: "Trivially swappable, and often the right choice for cost or stability reasons anyway." },
      { t: "The demo UI isn't polished", why: "Real, but easily fixed and rarely what kills a project." }
    ]
  },
  {
    type: "mc",
    topic: "Layered solutions",
    q: "A hospital wants to reduce readmissions. Which answer signals the most senior thinking?",
    options: [
      { t: "Layer them: rules for obvious cases, an ML model for the score, an LLM to mine the free-text notes, and a nurse approving the final plan", correct: true, why: "Right tool per sub-problem, with a human where the stakes justify one. This is the answer the role wants." },
      { t: "Build an autonomous multi-agent system that handles the whole workflow", why: "Maximum complexity, maximum cost, hardest to validate — and in a clinical setting, no human gate is a non-starter." },
      { t: "Fine-tune a large model on all the hospital's data", why: "Expensive, slow to iterate, raises serious PHI questions, and fine-tuning teaches style far better than it teaches facts." },
      { t: "Use classical ML only — LLMs aren't reliable enough for healthcare", why: "Overcorrection. It throws away the free-text notes, where much of the real signal lives. The answer is grounding and review, not abstinence." }
    ]
  },
  {
    type: "tf",
    topic: "Agentic AI definition",
    q: "Agentic AI refers to a distinct category of model that is trained differently from generative models.",
    answer: false,
    why: "It's an architecture, not a model class. You take a generative model, give it tools, and let it loop. The same model can power a one-shot chatbot or a ten-step agent depending purely on how you wire it up."
  },
  {
    type: "short",
    topic: "Framing the role",
    q: "In two or three sentences, explain to a non-technical manager why an AI solution that is 85% accurate and deployed can be worth more than one that is 94% accurate and sitting in a notebook.",
    model: "The deployed system produces value every day — catching cases, saving staff time, and generating feedback data that makes the next version better. The notebook produces nothing until someone does the substantial work of making it operable, and most never get that work. Accuracy only converts into value after deployment, so the nine extra points are worth zero until then; the right move is usually to ship the 85% version behind a human review step and improve it using real usage data.",
    rubric: [
      "Says value is only realised after deployment",
      "Mentions the feedback loop / real usage data improving the system",
      "Suggests a practical path (ship behind human review, then improve)"
    ]
  },
  {
    type: "mc",
    topic: "Study strategy",
    q: "You have four weeks before an interview for a GenAI-focused role. What's the best use of the time?",
    options: [
      { t: "Tracks 0, 1 and 3, plus one small end-to-end project you can talk about", correct: true, why: "Foundations, problem framing and prompting give you vocabulary and judgement; one real project gives you something concrete to discuss." },
      { t: "Read all ten tracks quickly without building anything", why: "Breadth without depth collapses under a single follow-up question, and you'd have nothing to demo." },
      { t: "Learn five agent frameworks in detail", why: "Framework trivia. Interviewers probe judgement — why a workflow rather than an agent — not API surface." },
      { t: "Focus entirely on the maths in Track 0.5", why: "Useful background, but almost no interview time for this kind of role is spent there." }
    ]
  }
]);
