QUIZ.register("s09", [
  {
    type: "mc",
    topic: "Pattern recognition",
    q: "A fraud-detection system scores millions of structured transactions. Which pattern fits best?",
    options: [
      { t: "Classical core, LLM at the edge — statistics and ML do the detection, an LLM only writes the explanation for flagged cases", correct: true, why: "Detection must be cheap and deterministic at that volume. The LLM runs on the tiny flagged subset where a good explanation is worth two cents." },
      { t: "Retrieve → ground → cite", why: "There are no documents to retrieve. This is structured tabular data." },
      { t: "An agent with tools deciding how to investigate each transaction", why: "Millions of agent runs, each costing cents and taking seconds. The economics fail before the accuracy question even arises." },
      { t: "Map → reduce over transaction batches", why: "That's a decomposition pattern for large text inputs, not a detection pattern for tabular data." }
    ]
  },
  {
    type: "mc",
    topic: "When to use an agent",
    q: "Why is code migration a genuinely good agent use case when most business processes aren't?",
    options: [
      { t: "It has a cheap, automatic, objective success signal — the tests pass or they don't — so the agent can iterate without a human", correct: true, why: "That self-correction loop is what justifies agentic complexity. Without a success signal, an agent is just an expensive non-deterministic workflow." },
      { t: "Because code is easier for models than natural language", why: "Not the reason, and not reliably true." },
      { t: "Because there are many files to process", why: "Volume argues for parallelism, not for agency. A fixed workflow parallelises just as well." },
      { t: "Because developers are comfortable with automation", why: "Team comfort isn't an architectural justification." }
    ]
  },
  {
    type: "mc",
    topic: "Enterprise document Q&A",
    q: "What's the hardest part of enterprise-wide document Q&A?",
    options: [
      { t: "Permissions — filtering by the asker's entitlements before the similarity search", correct: true, why: "Filter after searching and you've already retrieved documents the user shouldn't see. Asking the model to be discreet is not a control. This is the failure that ends projects." },
      { t: "Getting the chunking size right", why: "Matters for quality, and is tunable. It won't leak anyone's HR file." },
      { t: "Choosing between vector databases", why: "Largely interchangeable for this. Not the hard part." },
      { t: "The model's context window", why: "Rarely the binding constraint once retrieval is working." }
    ]
  },
  {
    type: "mc",
    topic: "Market research assistant",
    q: "In a daily market-research briefing built on RAG, why is date filtering non-negotiable?",
    options: [
      { t: "Without it, retrieval can surface an old document when answering 'what changed this quarter' — producing a confidently wrong briefing", correct: true, why: "Semantic similarity has no sense of time. Filter by date first, then search within the filtered set." },
      { t: "It reduces embedding costs", why: "Filtering happens at query time; the documents are already embedded." },
      { t: "Vector databases require a date field", why: "They don't. It's a design decision you have to make." },
      { t: "It prevents prompt injection", why: "A separate and also real risk — but date filtering isn't the defence for it." }
    ]
  },
  {
    type: "tf",
    topic: "Alert fatigue",
    q: "For a real-time anomaly monitor, improving detection accuracy matters more than controlling how many alerts fire per shift.",
    answer: false,
    why: "A monitor that fires 200 times a day gets switched off within a week, however accurate it is. Design backwards from how many alerts a human can actually action, then set the threshold — debouncing and deduplication typically matter more than detection sophistication."
  },
  {
    type: "multi",
    topic: "Budget reduction",
    q: "Asked 'what if the budget were 10× smaller?', which are strong, specific answers? (Select all that apply.)",
    options: [
      { t: "Use a cheap model for the bulk per-document pass and reserve the strong model for final synthesis", correct: true, why: "Targeted cascade. Usually the single biggest saving available." },
      { t: "Drop the re-ranker and measure exactly how much recall@5 falls", correct: true, why: "Names the trade-off and how you'd verify it — that's the part interviewers want." },
      { t: "Move from real-time to overnight batch processing", correct: true, why: "Removes always-on infrastructure, often the dominant cost. Valid whenever the latency has no real value." },
      { t: "Replace the LLM with a classifier for the 80% of easy cases and escalate the rest", correct: true, why: "The highest-leverage move, and the one that shows you understand the decision tree." },
      { t: "Use a smaller model", why: "Directionally right but empty without saying which step, and what accuracy you'd expect to lose." }
    ]
  },
  {
    type: "mc",
    topic: "Clinical summarization risk",
    q: "For clinical note summarization, which failure mode deserves the most evaluation attention?",
    options: [
      { t: "Omission — a missing allergy or active problem", correct: true, why: "Most evaluation setups are tuned to catch invention, not omission. In this use case omission is the more dangerous error, which is why you evaluate against a required-elements checklist rather than general summary quality." },
      { t: "Invented details not present in the notes", why: "Genuinely serious and worth catching — but a clinician spots an odd extra sentence far more easily than a silent gap." },
      { t: "Summaries being slightly too long", why: "A usability annoyance, not a safety issue." },
      { t: "Inconsistent formatting between patients", why: "Cosmetic and easily fixed with a schema." }
    ]
  },
  {
    type: "mc",
    topic: "Support RAG",
    q: "A support RAG system tests well but gives wrong answers in production. What's the most likely cause?",
    options: [
      { t: "The knowledge base is out of date, so retrieval faithfully returns stale information", correct: true, why: "RAG amplifies whatever your content says. Freshness is a prerequisite, and discovering the gap is often the project's most valuable output." },
      { t: "The embedding model is too small", why: "Would show up in testing too, as poor retrieval rather than wrong-but-plausible answers." },
      { t: "The temperature is too high", why: "Produces variability, not systematically wrong facts." },
      { t: "The context window is too small", why: "Would cause truncation and obvious incompleteness, not confident staleness." }
    ]
  },
  {
    type: "short",
    topic: "Designing under pressure",
    q: "An interviewer says: 'A hospital wants to reduce time spent writing discharge letters. Design it.' Sketch your first two minutes of answer.",
    model: "I'd start by restating it and asking two things: walk me through what a clinician does today and how long it takes, and what happens when a discharge letter has an error — who catches it and when. Those set the baseline and the autonomy ceiling. Then I'd say where this lands: unstructured input, language output, so an LLM is right, but I'd note that a template plus structured EHR fields probably handles a large share of routine discharges without any model, and I'd want to know that fraction. For architecture: pull structured data from the record, retrieve the relevant encounter notes, generate against a required-elements template, and cite the source for each clinical claim so the clinician can verify quickly. Metric would be required-element coverage plus faithfulness, on a golden set of maybe 100 letters labelled by two clinicians, with acceptance rate tracked once live. Autonomy ceiling is draft-only — a clinician signs every letter. And the thing that actually decides adoption is whether the draft appears inside the existing workflow rather than in a separate tool.",
    rubric: [
      "Asks clarifying questions about the baseline and error cost before designing",
      "Explicitly considers the simpler non-AI option and how much it would cover",
      "Gives architecture as steps, including citations/grounding",
      "States a metric and golden set unprompted",
      "Names an autonomy ceiling and the real adoption constraint"
    ]
  },
  {
    type: "mc",
    topic: "Reading the gallery",
    q: "What's the most effective way to use a gallery of worked solution designs?",
    options: [
      { t: "Read only the problem statement, write your own full answer, then compare", correct: true, why: "Recognition and production are different skills, and only the second one gets tested. Three done this way beat twelve skimmed." },
      { t: "Read all twelve carefully end to end", why: "Builds a comfortable feeling of understanding that collapses when you have to produce an answer under pressure." },
      { t: "Memorise the architectures", why: "The architectures will be wrong for your context. The questions transfer; the answers don't." },
      { t: "Focus on the ones from your target industry", why: "The cross-domain cases are where the transferable patterns become visible — that's why they're included." }
    ]
  }
]);
