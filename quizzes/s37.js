QUIZ.register("s37", [
  {
    type: "mc",
    topic: "Smoke tests",
    q: "Why should a deployment smoke test send a real question and stream a real answer?",
    options: [
      { t: "A health-check ping passes while retrieval is broken, the provider key has expired, or a proxy is buffering the stream", correct: true, why: "Those are exactly the failures that reach users while every dashboard stays green. One real end-to-end request catches all three." },
      { t: "It warms the cache before real traffic arrives", why: "A minor side effect, not the reason." },
      { t: "It's required to validate the TLS certificate", why: "Any HTTPS request does that." },
      { t: "It measures p95 latency", why: "One request tells you nothing about a percentile." }
    ]
  },
  {
    type: "mc",
    topic: "Image promotion",
    q: "Why promote the same image from staging to production rather than rebuilding?",
    options: [
      { t: "A rebuild produces a different artefact, so 'it worked in staging' no longer means anything", correct: true, why: "Dependencies resolve differently, base images move. Tag by commit sha and promote the tested bytes." },
      { t: "Rebuilding takes too long", why: "Time is a minor concern next to correctness." },
      { t: "Container registries charge per build", why: "Not the reason." },
      { t: "Rebuilding invalidates the vulnerability scan", why: "True, and it's a symptom of the same underlying problem." }
    ]
  },
  {
    type: "mc",
    topic: "CI pipeline split",
    q: "Which checks belong on every push, and which belong nightly?",
    options: [
      { t: "Push: lint, types, mocked unit tests, isolation tests, secret scan. Nightly: full eval suite and red-team.", correct: true, why: "Fast and free on every push; paid and slow on a schedule. Wiring API calls into every commit is how CI gets disabled within a fortnight." },
      { t: "Everything on every push, for maximum safety", why: "Minutes of runtime and real money per commit. It gets turned off." },
      { t: "Everything nightly, to keep pushes fast", why: "Then a broken commit sits on main all day." },
      { t: "Push: evals. Nightly: unit tests.", why: "Exactly backwards on both counts." }
    ]
  },
  {
    type: "mc",
    topic: "Rolling deploy migrations",
    q: "Why must every migration be backwards-compatible with the currently running version?",
    options: [
      { t: "During a rolling deploy both versions are live at once — dropping a column the old code still reads causes errors throughout the rollout", correct: true, why: "Hence add-nullable → backfill → constrain, spread across separate deploys, and removals in reverse." },
      { t: "Because Alembic can't roll forward otherwise", why: "Tooling isn't the constraint; concurrent versions are." },
      { t: "To keep the migration files smaller", why: "Unrelated." },
      { t: "It isn't necessary if you deploy at night", why: "Rolling deploys have overlapping versions regardless of the hour." }
    ]
  },
  {
    type: "multi",
    topic: "The fourth pillar",
    q: "Which metrics does ordinary web monitoring miss for an LLM application? (Select all that apply.)",
    options: [
      { t: "Unsupported-quote rate — the live hallucination signal", correct: true, why: "Nothing in HTTP status codes tells you the answers became wrong." },
      { t: "Cost per request", correct: true, why: "Quality can stay flat while spend triples, and no traditional dashboard shows it." },
      { t: "Cascade escalation rate", correct: true, why: "A drift from 18% to 47% quietly halves your saving — and keeps going. Break-even is 1 − cheap/strong (~67% at a 3x price ratio), so it erodes for a long time before it inverts, which is exactly why the trend needs an alert." },
      { t: "User override rate", correct: true, why: "The real-world quality measure — and it's a product metric, not an infrastructure one." },
      { t: "HTTP error rate", why: "Standard monitoring covers this well; it's the one thing it does tell you." }
    ]
  },
  {
    type: "tf",
    topic: "Logging",
    q: "Logging full prompts and answers is good practice because it makes debugging AI systems much easier.",
    answer: false,
    why: "In a healthcare system it turns your log aggregator into an uncontrolled copy of your most sensitive data — usually with weaker access controls, longer retention, and shipped to a third party. Redact content and log references, and use traces (also access-controlled) when you need detail."
  },
  {
    type: "mc",
    topic: "Alert design",
    q: "Why limit yourself to about four alerts?",
    options: [
      { t: "Alert fatigue applies to engineers as much as clinicians — forty alerts get muted, including the one that mattered", correct: true, why: "Four alerts that always mean something get acted on. Add a fifth only after an incident the existing four missed." },
      { t: "Monitoring platforms charge per alert rule", why: "Cost isn't the driver." },
      { t: "More alerts slow down the application", why: "No runtime effect." },
      { t: "Four is the maximum most on-call systems support", why: "No such limit." }
    ]
  },
  {
    type: "mc",
    topic: "Load testing value",
    q: "What's the most valuable output of a load test?",
    options: [
      { t: "Identifying what breaks first and the mitigations — e.g. 'the ceiling is the provider quota, here's the plan'", correct: true, why: "That's 'proactively identifying scalability constraints' from the job description. The latency numbers alone are far less useful." },
      { t: "A p95 latency figure to put in the documentation", why: "A number without a bottleneck or a plan attached." },
      { t: "Proof that the system can handle any load", why: "No load test proves that, and claiming it is a red flag." },
      { t: "Confirmation that autoscaling works", why: "Worth checking, but secondary to knowing the real ceiling." }
    ]
  },
  {
    type: "short",
    topic: "Designing degraded modes",
    q: "Your model provider has an outage. Describe what your application should do, layer by layer.",
    model: "Deliberately, rather than whatever the exception handler happens to produce. First, distinguish rate limiting from a full outage: a 429 gets backoff with jitter and then a fallback to the smaller model, and the user never knows unless both fail. A genuine outage means a clear honest message with a request id — not a stack trace, not an infinite spinner, and not a generic 'something went wrong' when we know exactly what's wrong. Degraded components should degrade rather than fail: if the re-ranker is unavailable, fall back to vector ordering and log it, because slightly worse results still beat no results. Queued jobs should stay queued and retry rather than failing permanently, so work isn't lost. Meanwhile the p95 and error-rate alerts should already have fired so we know before users tell us. And the runbook should say what to do — which for a provider outage is usually wait and communicate, but knowing that in advance is the point. The general principle is that the degraded path is designed up front, not discovered during the incident.",
    rubric: [
      "Distinguishes 429 handling (backoff, fallback model) from full outage",
      "Clear user-facing message with a request id rather than a stack trace",
      "Partial degradation for optional components like the re-ranker",
      "Queued work retries rather than being lost",
      "Alerts fire; runbook documents the response"
    ]
  },
  {
    type: "mc",
    topic: "Deployment platform",
    q: "For the capstone, which deployment choice makes most sense?",
    options: [
      { t: "The easiest managed platform that accepts a Dockerfile — the learning is in having deployed and operated something", correct: true, why: "Then be able to say what would change for enterprise: running inside the organisation's cloud tenancy with existing agreements and networking." },
      { t: "Kubernetes, to demonstrate production skills", why: "For a single service it signals inexperience rather than sophistication." },
      { t: "Don't deploy — a local demo is sufficient", why: "A URL is the thing almost no other candidate has." },
      { t: "A self-managed VM, to show infrastructure knowledge", why: "Viable, but you'd spend your time on patching rather than on the AI system." }
    ]
  }
]);
