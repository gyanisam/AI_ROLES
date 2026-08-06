QUIZ.register("s04", [
  {
    type: "multi",
    topic: "Retry policy",
    q: "Which HTTP responses should your client retry? (Select all that apply.)",
    options: [
      { t: "429 Too Many Requests", correct: true, why: "Rate limiting is a normal operating condition at volume. Back off and try again, honouring retry-after." },
      { t: "503 Service Unavailable", correct: true, why: "A 5xx is the server's problem and is often transient." },
      { t: "400 Bad Request", why: "Your request is malformed. It will fail identically forever — retrying just burns quota." },
      { t: "401 Unauthorized", why: "A bad key doesn't fix itself. Retrying is pointless and can trigger lockouts." },
      { t: "529 Overloaded", correct: true, why: "Explicitly a transient capacity signal. Back off harder, and consider falling back to a smaller model." }
    ]
  },
  {
    type: "mc",
    topic: "Jitter",
    q: "Why add randomness to exponential backoff instead of waiting exactly 1s, 2s, 4s?",
    options: [
      { t: "Without it, all throttled clients retry at the same instants and keep colliding — the thundering herd", correct: true, why: "Fixed backoff keeps clients synchronised. Jitter spreads them out. It's a one-line fix for a bug that only appears under load." },
      { t: "Randomness makes each individual retry more likely to succeed", why: "A single retry's odds don't change; what changes is the collective collision pattern." },
      { t: "Providers require randomised timing", why: "No provider mandates this. It's a client-side reliability practice." },
      { t: "It reduces total wait time on average", why: "Full jitter can even increase it slightly for one client. The win is system-wide, not per-request." }
    ]
  },
  {
    type: "mc",
    topic: "Request patterns",
    q: "A research agent takes about four minutes to complete. What's the right request pattern?",
    options: [
      { t: "Queue the job, return a job id immediately, and let the client poll or subscribe for the result", correct: true, why: "Four minutes exceeds typical load-balancer and proxy timeouts. Long work belongs off the request path." },
      { t: "A synchronous request with the timeout raised to 5 minutes", why: "You'd need to raise it at every hop — browser, CDN, load balancer, gateway — and you'd still hold a worker for four minutes per user." },
      { t: "Server-Sent Events streaming the whole time", why: "Better than plain sync, but you're still holding a connection for four minutes, and a dropped connection loses the work." },
      { t: "A WebSocket connection held open for the duration", why: "Workable for progress updates, but the job itself should still run in a worker so a disconnect doesn't kill it." }
    ]
  },
  {
    type: "mc",
    topic: "Cache correctness",
    q: "Which is the most dangerous thing to omit from an LLM response cache key?",
    options: [
      { t: "The prompt version", correct: true, why: "Omit it and you deploy an improved prompt while still serving answers from the old one — with no error anywhere. Silent staleness is the worst failure mode because nothing looks broken." },
      { t: "The current timestamp", why: "Including a timestamp would make every key unique and the cache useless. That's the opposite mistake." },
      { t: "The user's display name", why: "Irrelevant unless it changes the output." },
      { t: "The HTTP method", why: "Not an input to the model's answer." }
    ]
  },
  {
    type: "tf",
    topic: "Timeouts",
    q: "It's safe to rely on your HTTP client's default timeout, since every client has a sensible one.",
    answer: false,
    why: "Several common clients default to no timeout at all. A hung connection then blocks a worker indefinitely, which is how one slow dependency takes down an entire service. Always set one explicitly, and budget it across the calls a request makes."
  },
  {
    type: "mc",
    topic: "Idempotency",
    q: "Your request to start an expensive video generation times out. You don't know whether it started. What prevents a duplicate charge on retry?",
    options: [
      { t: "An idempotency key sent with the original request and reused on every retry", correct: true, why: "The server recognises the duplicate and returns the original result instead of doing the work twice. The key must be the same across retries — that's the whole mechanism." },
      { t: "Using PUT instead of POST", why: "PUT is idempotent for resource replacement, but 'start a job' isn't naturally a replacement operation. The key is the general solution." },
      { t: "A longer timeout", why: "Reduces how often the ambiguity occurs; doesn't resolve it when it does." },
      { t: "Retrying with a fresh request id each time", why: "That's exactly what causes duplicates — a new id looks like a new request." }
    ]
  },
  {
    type: "mc",
    topic: "SSE vs WebSocket",
    q: "You want generated tokens to appear in the browser as they're produced. What's the simplest adequate choice?",
    options: [
      { t: "Server-Sent Events — one-way server-to-client over plain HTTP, with automatic reconnection", correct: true, why: "Exactly the shape of the problem. It works through most existing infrastructure and needs no special protocol handling." },
      { t: "WebSockets, because they're the modern standard for real-time", why: "Two-way and stateful when you only need one direction. Extra complexity in scaling and reconnection for no benefit here." },
      { t: "Polling every 200 ms for new tokens", why: "Wasteful and laggy. Polling is a good choice for job status, not for token streams." },
      { t: "Returning the whole response at once", why: "That's the pattern you're trying to move away from — the user stares at a blank screen." }
    ]
  },
  {
    type: "tf",
    topic: "Rate-limit headers",
    q: "Rate-limit headers on a successful response are only useful for debugging after you've been throttled.",
    answer: false,
    why: "They tell you how much quota remains before you're throttled, so you can slow down proactively. A batch job that reads them finishes; one that ignores them gets throttled into failure and then retries into it again."
  },
  {
    type: "short",
    topic: "Diagnosing load failures",
    q: "An AI endpoint handles 5 requests/second in testing but falls over at 20 in production. Walk through your diagnosis.",
    model: "My first hypothesis is a synchronous model call inside the request handler. If each call takes 3 seconds and you have 20 workers, your ceiling is roughly 7 requests per second regardless of CPU — the workers are all blocked waiting on the network. I'd confirm by looking at p95 latency and concurrent in-flight requests rather than assuming. The fixes in order: stream so the connection produces output immediately, move anything long to a queue with a job id, add a response cache since repeated questions are common, and cap concurrency to the provider's rate limit. I'd also check whether we're getting 429s and retrying without jitter, because that converts a small overload into a synchronised stampede that looks like a much bigger problem than it is.",
    rubric: [
      "Identifies synchronous LLM calls blocking workers as the likely cause",
      "Reasons about concurrency arithmetic (workers ÷ call duration)",
      "Proposes streaming / queueing / caching as fixes",
      "Mentions verifying with metrics rather than assuming"
    ]
  },
  {
    type: "mc",
    topic: "Circuit breakers",
    q: "A downstream service starts failing every request. Why add a circuit breaker rather than just retrying?",
    options: [
      { t: "Continuing to hammer a failing service slows its recovery and makes your own latency worse — failing fast is better for both", correct: true, why: "Retries against a dead dependency add load exactly when it can least handle it, while your requests queue up waiting to fail." },
      { t: "Circuit breakers make the downstream service restart", why: "They do nothing to the other service; they change your client's behaviour." },
      { t: "They convert 5xx errors into 200s", why: "They fail fast — they don't fabricate successes." },
      { t: "They're required for retry logic to work", why: "Retries work without one. The breaker is what stops retries from becoming an attack." }
    ]
  }
]);
