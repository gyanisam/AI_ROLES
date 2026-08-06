QUIZ.register("s05", [
  {
    type: "mc",
    topic: "Secret leaks",
    q: "You notice a real API key in a commit you pushed to a public repo 10 minutes ago. First action?",
    options: [
      { t: "Revoke the key in the provider console", correct: true, why: "The only step that actually stops the damage. Public repos are scraped continuously; assume it's already taken." },
      { t: "Run git filter-repo to rewrite history", why: "Worth doing eventually, but it doesn't un-expose anything already cloned or indexed. Do it after revoking." },
      { t: "Force-push over the commit", why: "Same problem — cosmetic. The key stays valid and spendable." },
      { t: "Add gitleaks to CI", why: "Prevents the next one. Does nothing about this one." }
    ]
  },
  {
    type: "mc",
    topic: "Rebase safety",
    q: "When is it clearly wrong to rebase?",
    options: [
      { t: "On a branch other people have already pulled", correct: true, why: "Rebasing rewrites commit history. Everyone else's copy now diverges from yours, and merging becomes a mess." },
      { t: "On your own unpushed feature branch", why: "This is the ideal use — tidy your history before review." },
      { t: "Any time you have more than three commits", why: "Commit count is irrelevant; whether others depend on the history is the only question." },
      { t: "Whenever main has moved ahead", why: "That's precisely when you rebase your own branch." }
    ]
  },
  {
    type: "multi",
    topic: "AI-specific gitignore",
    q: "Which of these should normally be gitignored in an AI project? (Select all that apply.)",
    options: [
      { t: "Notebook outputs (via nbstripout)", correct: true, why: "They can contain real records, API responses and keys — and they're committed by default." },
      { t: "Embedding indexes and vector store files", correct: true, why: "Hundreds of megabytes of regenerable binary. Git keeps every version forever." },
      { t: ".env files containing real keys", correct: true, why: "Obvious, and still the most common leak." },
      { t: "Versioned prompt template files", why: "These absolutely belong in Git — diffs and history are the whole point of putting prompts in files." },
      { t: "Raw patient data files", correct: true, why: "Never in a repo, even if it looks synthetic. Repos get cloned and forked." }
    ]
  },
  {
    type: "mc",
    topic: "Prompt versioning",
    q: "Why store prompts in versioned files rather than as inline Python strings?",
    options: [
      { t: "So a result can be traced back to the exact prompt that produced it, and changes show up as reviewable diffs", correct: true, why: "Traceability plus reviewability. The version string also belongs in your cache key and every evaluation record." },
      { t: "Because Python strings have a length limit", why: "They don't." },
      { t: "Because it makes the model respond faster", why: "No runtime effect whatsoever." },
      { t: "Because inline strings can't contain variables", why: "They can. The problem is history and traceability, not templating." }
    ]
  },
  {
    type: "mc",
    topic: "Reproducibility",
    q: "You pinned every dependency and the code is at a fixed commit, but yesterday's evaluation numbers won't reproduce. What's most likely missing?",
    options: [
      { t: "The model version, prompt version, temperature, retrieval index version or eval dataset version", correct: true, why: "Any of these moves the results without a single line of code changing. Reproducing an AI run needs all of them recorded, not just the code." },
      { t: "The Python patch version", why: "Almost never the cause of a materially different score." },
      { t: "The operating system", why: "Rarely relevant when the heavy lifting happens in a hosted API." },
      { t: "Nothing — pinned code guarantees identical results", why: "It doesn't. This is the central reproducibility difference between AI and ordinary software." }
    ]
  },
  {
    type: "mc",
    topic: "Pull requests",
    q: "Which PR section most distinguishes senior AI engineering work?",
    options: [
      { t: "Evidence — before/after numbers from the evaluation set, with the run recorded", correct: true, why: "It converts 'trust me, this is better' into a measurement anyone can check. This is what AIDLC discipline looks like in practice." },
      { t: "A detailed line-by-line explanation of the code", why: "The diff already shows what changed. The PR should explain what the diff can't." },
      { t: "A list of files touched", why: "GitHub generates this automatically." },
      { t: "The ticket number alone", why: "Useful metadata, no substance." }
    ]
  },
  {
    type: "tf",
    topic: "CI scope",
    q: "Your full LLM evaluation suite should run on every push, alongside the unit tests.",
    answer: false,
    why: "Evaluations cost real money and take minutes. Run fast mocked unit tests on every push, and run the eval suite nightly or on demand for changes that affect behaviour. Wiring a paid API into every push is a good way to get CI disabled."
  },
  {
    type: "mc",
    topic: "Adoption",
    q: "An engineering team is deciding whether to adopt your prototype or rewrite it. What matters most?",
    options: [
      { t: "Whether they can run it, test it, and tell when they've broken it", correct: true, why: "README plus docker-compose, a passing test suite, and an eval suite. Miss any one and rewriting feels safer than adopting — which is exactly the metric this job is measured on." },
      { t: "How clever the prompt engineering is", why: "Prompts get rewritten during adoption anyway. Cleverness isn't the blocker." },
      { t: "Whether it uses the newest framework", why: "Often a negative — teams prefer boring, stable dependencies they can maintain." },
      { t: "How many features it has", why: "More surface area to understand and own makes adoption harder, not easier." }
    ]
  },
  {
    type: "short",
    topic: "Reviewing AI code",
    q: "You're reviewing a colleague's PR that adds an agent with three tools. Name four things you'd check that you wouldn't check in ordinary code, and why.",
    model: "First, whether there's a hard cap on agent steps and total tokens — an agent that can't decide it's finished will loop until something stops it, and that's the classic four-figure bill. Second, whether tool outputs and model responses are validated before use rather than trusted, since a malformed response shouldn't propagate as a crash three layers down. Third, whether any untrusted text — a retrieved document, a user upload, a web page — reaches the prompt, because that's a prompt-injection path and it needs an explicit defence. Fourth, whether the prompt is versioned and there's evaluation evidence for the behaviour change, so we can tell later which version produced which result. I'd also glance at logging to make sure no sensitive field is being written out.",
    rubric: [
      "Bounded cost / max steps",
      "Validation of model and tool output",
      "Prompt-injection surface from untrusted input",
      "Prompt versioning and/or evaluation evidence",
      "Bonus: sensitive data in logs"
    ]
  },
  {
    type: "mc",
    topic: "Dependency pinning",
    q: "What does a lockfile give you that a pinned requirements.txt does not?",
    options: [
      { t: "Exact versions and hashes for transitive dependencies too, not just the packages you named", correct: true, why: "Your direct dependencies' dependencies are where the surprise breakage comes from. A lockfile freezes the whole tree." },
      { t: "Faster installation", why: "Sometimes true as a side effect, but not the point." },
      { t: "Automatic security updates", why: "The opposite — a lockfile freezes versions until you deliberately update." },
      { t: "Compatibility across Python versions", why: "It doesn't provide that; if anything it pins you tighter." }
    ]
  }
]);
