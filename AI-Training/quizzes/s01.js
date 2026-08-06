QUIZ.register("s01", [
  {
    type: "mc",
    topic: "Virtual environments",
    q: "You installed a package with pip five minutes ago, but your script says ModuleNotFoundError. What's the most likely cause?",
    options: [
      { t: "The virtual environment isn't activated in this terminal", correct: true, why: "By far the most common cause. Look for (.venv) in your prompt — a new terminal tab doesn't inherit activation." },
      { t: "The package is corrupted and needs reinstalling", why: "Possible but rare. Always check the simple explanation first." },
      { t: "Python is too new for the package", why: "This produces an install-time error, not an import-time one." },
      { t: "You need to restart your machine", why: "Almost never the answer for a Python import problem." }
    ]
  },
  {
    type: "mc",
    topic: "Secret handling",
    q: "You realise you committed an API key to a public GitHub repo 20 minutes ago. What do you do FIRST?",
    options: [
      { t: "Revoke the key in the provider console", correct: true, why: "The key is already scraped — assume it's compromised. Revoking is the only action that actually stops the spending." },
      { t: "Delete the commit and force-push", why: "It's already been cloned and indexed. This makes you feel better while the key stays live." },
      { t: "Make the repository private", why: "Same problem — the exposure already happened. Bots scrape public repos within minutes." },
      { t: "Add the file to .gitignore", why: "Prevents the next mistake, does nothing about this one." }
    ]
  },
  {
    type: "mc",
    topic: "Cost risk",
    q: "Which scenario is most likely to produce a surprise four-figure API bill?",
    options: [
      { t: "An agent loop with no maximum step count", correct: true, why: "An agent that can't decide it's finished will call the model until something stops it. This is the classic expensive incident — not inefficiency, but unboundedness." },
      { t: "Using a frontier model instead of a small one for a few dozen test calls", why: "Real but bounded. A few dozen calls costs cents regardless of model." },
      { t: "Writing prompts that are slightly too verbose", why: "Adds a percentage, not an order of magnitude." },
      { t: "Forgetting to set max_tokens on a single call", why: "Caps out at the model's limit — one expensive call, not a runaway." }
    ]
  },
  {
    type: "multi",
    topic: "The LLM wrapper",
    q: "What does putting all model calls behind one small wrapper function buy you? (Select all that apply.)",
    options: [
      { t: "One place to change the model name when a version is deprecated", correct: true, why: "Otherwise a deprecation turns into archaeology across twenty files." },
      { t: "Consistent retry and backoff behaviour on transient failures", correct: true, why: "Rate limits and 5xx errors are normal operating conditions, not exceptions." },
      { t: "Automatic cost and token accounting for every call", correct: true, why: "This is what lets you answer 'what would this cost at scale?' with a number rather than a guess." },
      { t: "Better answers from the model", why: "The wrapper changes nothing about output quality — that's prompt engineering's job." },
      { t: "A single place to later add caching and tracing", correct: true, why: "Exactly why you build it early; Track 5 extends this same file." }
    ]
  },
  {
    type: "tf",
    topic: "Notebooks vs modules",
    q: "Jupyter notebooks are a good place to keep code that a production system depends on.",
    answer: false,
    why: "Cells can be run out of order, so what you see may not be reproducible from a clean start. They're also hard to test, diff and import. Explore in a notebook, then move anything the system depends on into a module with a function and a test."
  },
  {
    type: "mc",
    topic: "Temperature",
    q: "You're extracting diagnosis codes from clinical notes and need the same input to give the same output every time. What temperature do you use?",
    options: [
      { t: "0, or as close to it as the API allows", correct: true, why: "Low temperature makes the model pick the highest-probability token, which is what you want for extraction. Note it reduces variation rather than guaranteeing determinism — infrastructure can still introduce small differences." },
      { t: "0.7 — the usual default", why: "A reasonable default for conversation, wrong for extraction. You'd get different codes on different runs from identical input." },
      { t: "1.0, for the most confident answer", why: "Higher temperature means more randomness, not more confidence. This is a common misreading of the parameter." },
      { t: "Temperature doesn't affect extraction tasks", why: "It affects every generation, extraction included." }
    ]
  },
  {
    type: "mc",
    topic: "Debugging .env",
    q: "Your script runs but the key seems empty. Which check tells you the most, fastest?",
    options: [
      { t: "Print the first 8 characters of the loaded key and the current working directory", correct: true, why: "It distinguishes the two real causes at once: the key not loading at all, versus load_dotenv() looking in the wrong folder." },
      { t: "Print the entire key to the console", why: "Never do this — it lands in terminal history, logs and screen shares. The prefix is enough to confirm it loaded." },
      { t: "Reinstall python-dotenv", why: "Treating a configuration problem as a package problem." },
      { t: "Move the key into the Python file temporarily", why: "This is exactly the habit that leads to committed secrets. Never introduce it, even 'temporarily'." }
    ]
  },
  {
    type: "tf",
    topic: "Cost caps",
    q: "A usage alert in the provider console gives you the same protection as a hard spend cap.",
    answer: false,
    why: "An alert tells you after the money is gone; a cap prevents it. For a learning account with agent loops in your future, you want the cap."
  },
  {
    type: "short",
    topic: "Provider abstraction",
    q: "Why is it worth making your code able to call two different model providers, even if you only plan to use one?",
    model: "It keeps you from being locked in when pricing, availability or capability changes — and all three change often. It also makes benchmarking possible: you can only claim your model choice is right if you've measured an alternative on your own task. Practically, it forces the provider-specific details into one wrapper rather than spreading them through the codebase, which is the same discipline that makes the model name easy to change. The cost is small if you do it early and large if you retrofit it.",
    rubric: [
      "Mentions avoiding vendor lock-in as pricing/capability changes",
      "Mentions being able to benchmark or compare on your own task",
      "Notes it's cheap to do early, expensive to retrofit"
    ]
  },
  {
    type: "mc",
    topic: "Retry logic",
    q: "Your wrapper gets an HTTP 400 'invalid request' error. Should it retry?",
    options: [
      { t: "No — 4xx errors other than 429 mean the request itself is wrong, so retrying just repeats the mistake", correct: true, why: "Retry transient failures (429 rate limits, 5xx server errors). A malformed request will fail identically every time and burn your rate limit doing it." },
      { t: "Yes, three times with backoff like any other error", why: "This wastes time and rate-limit budget on a request that cannot succeed." },
      { t: "Yes, but only once", why: "Once is still once too many for a deterministic failure." },
      { t: "Only if the model name was correct", why: "An invalid model name is itself a 4xx — still not retryable." }
    ]
  }
]);
