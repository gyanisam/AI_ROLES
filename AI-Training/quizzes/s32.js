QUIZ.register("s32", [
  {
    type: "mc",
    topic: "Concurrency ceiling",
    q: "Your API has 20 workers and each LLM call takes 3.5 seconds synchronously. What's your approximate throughput ceiling?",
    options: [
      { t: "About 5.7 requests/second — workers divided by call duration, regardless of CPU", correct: true, why: "You're worker-bound, not compute-bound: the CPU is idle the whole time. Async handling moves the bottleneck to the provider rate limit, which is a quota conversation rather than a rewrite." },
      { t: "Limited only by CPU and memory", why: "CPU sits idle waiting on the network. Adding cores changes nothing." },
      { t: "Unlimited — FastAPI handles concurrency automatically", why: "Only if the handler is genuinely async. A synchronous call blocks the worker." },
      { t: "About 70 requests/second — 20 workers × 3.5", why: "Multiplying rather than dividing. Longer calls mean fewer requests per second, not more." }
    ]
  },
  {
    type: "mc",
    topic: "Request paths",
    q: "A research agent run takes about three minutes. Which request path?",
    options: [
      { t: "Path C — queue the job, return a job id immediately, client polls or subscribes", correct: true, why: "Three minutes exceeds typical load-balancer timeouts, and a dropped connection would lose the work. Long jobs belong off the request path." },
      { t: "Path B — stream it over SSE so the user sees progress", why: "Better than plain sync, but you're still holding a connection for three minutes and a disconnect kills the run." },
      { t: "Path A — synchronous, with the timeout raised", why: "You'd need to raise it at every hop, and you'd hold a worker for three minutes per user." },
      { t: "Path A, but only for authenticated users", why: "Authentication doesn't change the timeout problem." }
    ]
  },
  {
    type: "multi",
    topic: "One database",
    q: "Why keep vectors, metadata and ACLs in one Postgres instance rather than a separate vector store? (Select all that apply.)",
    options: [
      { t: "You can filter by permission and date in the same query as the similarity search", correct: true, why: "Filtering after retrieval means you've already pulled documents the user shouldn't see. This is the correctness argument, not just convenience." },
      { t: "One backup and one permission model", correct: true, why: "Two stores means two of everything operational, and an ACL model that can drift between them." },
      { t: "Transactional consistency between a message and its citations", correct: true, why: "You can't have a half-written answer with dangling citation references." },
      { t: "It's always faster than a dedicated vector store", why: "It isn't at very large scale — that's precisely when a dedicated store earns its place." },
      { t: "Fewer moving parts to run and monitor", correct: true, why: "Real operational value, especially for a small team." }
    ]
  },
  {
    type: "mc",
    topic: "Build order",
    q: "What should you build first in Track 6?",
    options: [
      { t: "A vertical slice — one question flowing browser → API → retrieval → model → streamed answer → stored", correct: true, why: "It surfaces integration problems while they're still cheap. Building a complete backend then a complete frontend means discovering the mismatch late." },
      { t: "The complete backend with all endpoints", why: "Horizontal building. You find out at integration time whether it fits." },
      { t: "The full database schema, carefully designed", why: "Useful sketch, but schema-first without a working path is speculative." },
      { t: "Authentication, since everything depends on it", why: "Important, and it doesn't teach you whether the core flow works." }
    ]
  },
  {
    type: "tf",
    topic: "Deployment timing",
    q: "You should deploy once the application is feature-complete, so you're not maintaining a half-finished deployment.",
    answer: false,
    why: "Deploy the hello-world version in week one. Deployment problems found early cost an afternoon; found in week six with a demo booked, they're a major reason POCs don't convert to production."
  },
  {
    type: "mc",
    topic: "Tables people omit",
    q: "Which table is most costly to add later rather than at the start?",
    options: [
      { t: "audit_log — you cannot backfill history you never recorded", correct: true, why: "In healthcare it's a requirement, and the gap covers exactly the period before you noticed. Citations and runs are also easy to omit and painful to retrofit." },
      { t: "conversations", why: "Nobody forgets this one." },
      { t: "users", why: "Required from the first login." },
      { t: "messages", why: "The core of a chat app; never omitted." }
    ]
  },
  {
    type: "mc",
    topic: "Trust boundary",
    q: "On the architecture diagram, why is the boundary around your own services drawn as a dashed line?",
    options: [
      { t: "It marks where data leaves your control — de-identification must happen before anything crosses it", correct: true, why: "It's the security architecture, not a drawing convention. In healthcare, where that line sits determines whether the system is deployable at all." },
      { t: "It indicates components that are optional", why: "Every component inside it is required." },
      { t: "It shows which services run in Docker", why: "Not what it represents." },
      { t: "It separates frontend from backend", why: "The frontend sits outside it too, but the point is data control rather than tier." }
    ]
  },
  {
    type: "mc",
    topic: "Technology justification",
    q: "Which is the strongest reason to choose FastAPI for an AI backend?",
    options: [
      { t: "It's async by default, and Pydantic models flow from your structured-output schemas straight into the API contract", correct: true, why: "Both halves matter: async solves the concurrency ceiling, and the Pydantic reuse means one schema definition serves extraction, validation, API contract and OpenAPI docs." },
      { t: "It's the most popular Python web framework right now", why: "Popularity isn't a justification, and interviewers notice." },
      { t: "It has the best performance benchmarks", why: "Raw framework speed is irrelevant when you're waiting 3.5 seconds on a model." },
      { t: "It generates a frontend automatically", why: "It doesn't." }
    ]
  },
  {
    type: "short",
    topic: "Identifying constraints proactively",
    q: "Before building, what scalability constraints would you write into the architecture document?",
    model: "Four, with numbers where I can. First the concurrency ceiling: if any LLM call is synchronous, throughput is workers divided by call duration — about six requests per second on twenty workers regardless of hardware — so async handlers are a requirement rather than an optimisation. Second the provider rate limit, which becomes the real bottleneck once handlers are async; I'd note the current quota, what request rate it supports, and that the mitigations are a semaphore sized to it, backoff with jitter, and a fallback to a smaller model rather than failing. Third, queue depth for long jobs — agent runs and ingestion — with worker count as the scaling knob and a note that an approval pause means runs must be persisted and resumable. Fourth, vector search latency at corpus sizes well beyond our current one, which is the point a dedicated store would earn its place. I'd also state what I'd monitor to see each coming: p95 latency, 429 rate, queue depth and cascade escalation rate.",
    rubric: [
      "Concurrency arithmetic stated with a number",
      "Provider rate limit identified as the real ceiling once async",
      "Queue depth / worker scaling for long jobs",
      "Names the monitoring signals that would give early warning"
    ]
  },
  {
    type: "mc",
    topic: "Over-engineering",
    q: "Which choice would most signal inexperience in this architecture?",
    options: [
      { t: "Adopting Kubernetes for a single-service application", correct: true, why: "Substantial operational complexity for no benefit at this scale. Docker Compose runs the whole stack with one command, which is exactly what an adopting team needs." },
      { t: "Using Docker Compose for local development", why: "The right choice — it's gate one of whether a team can adopt your prototype." },
      { t: "Putting long-running jobs on a queue", why: "Necessary, not over-engineering." },
      { t: "Adding a worker pool from day one", why: "Retrofitting it later is a rewrite, so early is correct." }
    ]
  }
]);
