QUIZ.register("s02", [
  {
    type: "mc",
    topic: "Pydantic's role",
    q: "Why is Pydantic described as the most important library for AI application code?",
    options: [
      { t: "It turns unreliable model text into validated data, and its schema can be handed to the model as the required output format", correct: true, why: "Both halves matter: it defines the contract the model must follow, and it enforces the contract when the response comes back." },
      { t: "It makes API calls faster", why: "It does nothing to network speed. That's what async is for." },
      { t: "It stops the model hallucinating", why: "A perfectly valid object can contain invented content. Pydantic validates shape, never truth." },
      { t: "It's required by the Anthropic and OpenAI SDKs", why: "Both work fine without it. It's a choice, made because the alternative — parsing strings by hand — breaks." }
    ]
  },
  {
    type: "mc",
    topic: "Async concurrency",
    q: "You need to send 500 requests. Why add asyncio.Semaphore(10) rather than firing all 500 at once?",
    options: [
      { t: "Unbounded concurrency hits provider rate limits, and the resulting failures and retries make the whole batch slower", correct: true, why: "Being polite is genuinely faster. It also keeps memory and connection counts sane." },
      { t: "Python cannot run more than 10 coroutines", why: "It can run thousands. The limit is the provider's, not Python's." },
      { t: "It makes each individual request faster", why: "Each request takes exactly as long. Concurrency changes total wall-clock time, not per-request latency." },
      { t: "Semaphores are required by asyncio.gather", why: "gather works fine without one — which is exactly the trap." }
    ]
  },
  {
    type: "tf",
    topic: "When async helps",
    q: "Converting code to async will speed up a CPU-heavy task such as running a model locally on your own machine.",
    answer: false,
    why: "Async only helps I/O-bound work — time spent waiting on the network or disk. CPU-bound work needs multiprocessing. Nearly all AI application code is I/O-bound, which is why async is worth learning, but the distinction matters."
  },
  {
    type: "mc",
    topic: "Testing AI code",
    q: "Which is an appropriate unit test for a function that extracts findings from a clinical note using an LLM?",
    options: [
      { t: "Mock the model to return malformed JSON and assert the function raises a clear, specific error", correct: true, why: "Deterministic, fast, and it tests the thing you actually control: your handling of model output." },
      { t: "Call the real model and assert the summary contains the word 'diabetes'", why: "Flaky by construction, costs money on every CI run, and tests the model rather than your code. This belongs in evaluation." },
      { t: "Call the real model twice and assert both responses are identical", why: "Even at temperature 0 this is not guaranteed, and it tells you nothing useful about correctness." },
      { t: "Assert the function completes in under one second", why: "You'd be testing the provider's latency, which you don't control and which varies constantly." }
    ]
  },
  {
    type: "mc",
    topic: "Look-ahead bias",
    q: "In pandas, df['close'].rolling(3).mean() is used as a feature to predict the same row's price direction. What's wrong?",
    options: [
      { t: "The window includes the current row, so the feature contains information you wouldn't have had at prediction time", correct: true, why: "Look-ahead bias. The backtest looks excellent and the live system loses money. Shift the feature by one period." },
      { t: "Nothing — rolling averages are a standard feature", why: "They are standard, and standard-but-unshifted is precisely the bug. The technique isn't wrong; the alignment is." },
      { t: "Three periods is too short a window", why: "Window length is a tuning choice, not a correctness bug." },
      { t: "rolling() cannot be used on price data", why: "It can and constantly is." }
    ]
  },
  {
    type: "multi",
    topic: "Error handling in batches",
    q: "You're running asyncio.gather over 500 documents. Which choices make it production-worthy? (Select all that apply.)",
    options: [
      { t: "return_exceptions=True so one failure doesn't discard the whole batch", correct: true, why: "Ten minutes of work shouldn't be lost to one bad input." },
      { t: "A semaphore limiting in-flight requests", correct: true, why: "Keeps you inside the rate limit and inside your connection budget." },
      { t: "Retry with backoff on 429 and 5xx responses", correct: true, why: "These are normal operating conditions at volume, not exceptional events." },
      { t: "except Exception: pass around each call", why: "This hides the exact failure you need to diagnose and turns a loud problem into a silent one." },
      { t: "Logging each failure with the input identifier", correct: true, why: "Otherwise you know 12 failed but not which 12, and you can't reprocess them." }
    ]
  },
  {
    type: "mc",
    topic: "Cosine similarity",
    q: "Two embeddings have a cosine similarity of 0.98. What does that tell you?",
    options: [
      { t: "The two pieces of text point in almost the same direction in embedding space — they're semantically very similar", correct: true, why: "Cosine measures angle, which is the standard proxy for 'related in meaning'." },
      { t: "The two texts share 98% of their words", why: "Cosine similarity is about meaning, not overlap. 'Heart attack' and 'myocardial infarction' share no words and score high." },
      { t: "One text is 98% as long as the other", why: "Cosine deliberately ignores magnitude, which is part of why it's used." },
      { t: "The model is 98% confident in its answer", why: "Nothing to do with confidence — no model produced a judgement here." }
    ]
  },
  {
    type: "tf",
    topic: "Logging",
    q: "Using print() rather than the logging module is fine as long as the messages are clear.",
    answer: false,
    why: "Prints have no level, no timestamp, no source, can't be filtered, and can't be shipped to a log system. In production they either vanish or drown you. Switching costs nothing now and saves a rewrite later."
  },
  {
    type: "short",
    topic: "Structure vs truth",
    q: "Your extraction pipeline validates every response with Pydantic and none fail. A colleague says 'so the output is correct'. What's wrong with that conclusion?",
    model: "Pydantic checks shape, not truth. A response can be a perfectly formed ClinicalFinding whose condition was never mentioned in the note, whose ICD-10 code is well-formed but wrong, and whose source_quote was invented. Validation eliminates a whole class of parsing bugs, which is valuable, but says nothing about whether the content is accurate. Establishing that needs evaluation against a golden dataset — comparing extractions to human-checked answers — plus a grounding check that the source_quote actually appears in the input text.",
    rubric: [
      "Distinguishes shape validation from factual correctness",
      "Gives a concrete example of a valid-but-wrong output",
      "Names evaluation against known-good answers (and/or grounding checks) as the real answer"
    ]
  },
  {
    type: "mc",
    topic: "Type hints",
    q: "What is the practical benefit of annotating a function as returning 'str | None' rather than just 'str'?",
    options: [
      { t: "It forces the caller to handle the missing case, and type checkers will flag them if they don't", correct: true, why: "Optional citations, optional codes and optional matches are everywhere in AI code; making absence explicit prevents a category of runtime crashes." },
      { t: "It makes Python raise an error if None is returned", why: "Python doesn't enforce hints at runtime at all — the benefit is tooling and readability." },
      { t: "It speeds up the function", why: "Type hints have no runtime performance effect." },
      { t: "It's required for Pydantic to work", why: "Pydantic uses annotations on model fields, but ordinary functions need no hints for it to work." }
    ]
  }
]);
