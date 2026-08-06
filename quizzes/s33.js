QUIZ.register("s33", [
  {
    type: "mc",
    topic: "Streaming in production",
    q: "Streaming works perfectly in development but the browser receives nothing until the response completes in production. What's the likely cause?",
    options: [
      { t: "A reverse proxy is buffering the response — you need X-Accel-Buffering: no", correct: true, why: "nginx buffers by default, silently converting streaming into non-streaming. Genuinely one of the most baffling bugs in this space because the code is identical." },
      { t: "The model doesn't support streaming in production", why: "Model behaviour doesn't change by environment." },
      { t: "SSE requires HTTPS", why: "It works over both." },
      { t: "The browser is caching the response", why: "Cache-Control handles that, and it wouldn't produce this symptom." }
    ]
  },
  {
    type: "mc",
    topic: "Loading local models",
    q: "Your re-ranker is an 80MB model. Where should it be loaded?",
    options: [
      { t: "Once at startup in the lifespan handler, stored on app state", correct: true, why: "Loading it per request destroys latency and memory. The single most common mistake with local models in a web app." },
      { t: "At the top of each request handler", why: "80MB loaded per request — the app will fall over under any real load." },
      { t: "Lazily, on first use in each worker thread", why: "Better than per request, but you'd still duplicate it across threads unpredictably." },
      { t: "In the frontend, so the server doesn't carry it", why: "Not feasible, and it would expose the model to users." }
    ]
  },
  {
    type: "mc",
    topic: "Ownership checks",
    q: "A user requests a run belonging to another organisation. What status code should you return?",
    options: [
      { t: "404 — returning 403 confirms the resource exists to someone probing IDs", correct: true, why: "A one-word change that a security reviewer specifically looks for. Both 'doesn't exist' and 'not yours' return the same thing." },
      { t: "403 Forbidden, which is semantically accurate", why: "Accurate and it leaks existence information." },
      { t: "401 Unauthorized", why: "They are authenticated; that's not the issue." },
      { t: "200 with an empty body", why: "Ambiguous and harder for the client to handle correctly." }
    ]
  },
  {
    type: "multi",
    topic: "SSE event design",
    q: "Why send four event types rather than just streaming tokens? (Select all that apply.)",
    options: [
      { t: "A status event lets the user see something in ~200ms, before retrieval finishes", correct: true, why: "Perceived responsiveness starts well before the first token." },
      { t: "Sending citations before tokens lets sources render first, which builds trust", correct: true, why: "A small change with a measurable effect on whether users trust the answer." },
      { t: "A done event carries the message id so the client can attach feedback later", correct: true, why: "Also cost and latency, which the UI can surface." },
      { t: "Errors need their own event type because the status code is fixed once streaming starts", correct: true, why: "You can't switch to a 500 after sending the first byte." },
      { t: "It reduces the total number of bytes sent", why: "It adds a few. The benefit is UX and correctness." }
    ]
  },
  {
    type: "tf",
    topic: "Worker idempotency",
    q: "Since your queue guarantees delivery, worker tasks don't need to check whether they've already run.",
    answer: false,
    why: "A worker can die mid-run and the job gets requeued. Without a state check at the top, a retried agent run costs twice and may perform its write action twice. Check the run's status before doing any work."
  },
  {
    type: "mc",
    topic: "Client disconnect",
    q: "Why check `await request.is_disconnected()` during streaming?",
    options: [
      { t: "When a user closes the tab, generation otherwise continues and you keep paying for tokens nobody will read", correct: true, why: "On a chat app where users abandon answers, this is real recurring money for a two-line check." },
      { t: "To avoid a memory leak in FastAPI", why: "Not a memory issue." },
      { t: "Because SSE requires explicit connection management", why: "The protocol doesn't require it; the cost does." },
      { t: "To keep the connection count under the OS limit", why: "A closed connection is already released; the issue is the ongoing generation." }
    ]
  },
  {
    type: "mc",
    topic: "Health vs ready",
    q: "Why separate /health and /ready?",
    options: [
      { t: "Health says the process is alive; ready says its dependencies work — conflating them routes traffic to instances that can't reach the database", correct: true, why: "Orchestrators use them differently: liveness restarts a dead process, readiness controls traffic." },
      { t: "One is for humans and one is for machines", why: "Both are for infrastructure." },
      { t: "It's a REST convention with no practical effect", why: "It has a very practical effect on traffic routing." },
      { t: "Ready endpoints are required to return metrics", why: "They aren't." }
    ]
  },
  {
    type: "mc",
    topic: "The Session object",
    q: "What's the main benefit of carrying a Session dataclass through every request?",
    options: [
      { t: "Identity and entitlement flow to every layer consistently — retrieval filters on groups, guardrails check PHI access, agents gate writes on autonomy level", correct: true, why: "Without it, those checks get reimplemented inconsistently in several places, which is exactly how permission bugs happen." },
      { t: "It improves request performance", why: "Negligible performance effect." },
      { t: "FastAPI requires it for dependency injection", why: "FastAPI works with any dependency shape." },
      { t: "It replaces the need for JWT validation", why: "It's constructed from validated JWT claims." }
    ]
  },
  {
    type: "short",
    topic: "Designing a long-running endpoint",
    q: "Describe how you'd expose an agent run that may take three minutes and may pause for human approval.",
    model: "The POST endpoint creates a run row, enqueues the job, and returns 202 immediately with a run id and a poll URL — nothing long-running happens in the request. A worker picks it up and writes each step to the database as it progresses, so the client can show live progress by polling the run endpoint. The GET endpoint returns status, steps so far, accumulated cost, and stopped_because, with an ownership check that returns 404 rather than 403. The approval case is what shapes the design: when the agent hits a write tool it pauses, persists its state and sets status to awaiting_approval, and a separate approve endpoint records the human decision and re-enqueues a resume task. Because the pause can last hours, none of that can live in memory. The worker also has to be idempotent, since a queue may redeliver after a crash — it checks run status before doing anything. I'd test the whole thing by restarting both the API and the worker between the pause and the approval; if it still resumes, the persistence is correct.",
    rubric: [
      "202 with a job id, work off the request path",
      "Worker writes progress incrementally for polling",
      "Approval pause persists state; separate resume endpoint",
      "Worker idempotency because of redelivery",
      "Tests resume across a process restart"
    ]
  },
  {
    type: "mc",
    topic: "Error responses",
    q: "An unhandled exception occurs. What should the client receive?",
    options: [
      { t: "A generic message plus a request_id, with the full detail logged server-side", correct: true, why: "The request id is what turns 'it broke' into a specific trace you can inspect. Internal details in a response are an information leak." },
      { t: "The exception message and stack trace, so users can report it accurately", why: "Leaks internals — paths, library versions, sometimes data. Give them an id instead." },
      { t: "A 200 with an empty result, to avoid alarming the user", why: "Hides failures from clients and monitoring alike." },
      { t: "Nothing — just close the connection", why: "The client can't distinguish this from a network failure." }
    ]
  }
]);
