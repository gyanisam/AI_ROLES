QUIZ.register("s17", [
  {
    type: "mc",
    topic: "Where cost goes",
    q: "In a typical unoptimized RAG pipeline, which component usually dominates cost?",
    options: [
      { t: "Retrieved context — often 60%+ of tokens, much of it never referenced in the answer", correct: true, why: "People instinctively optimise output length while the money sits in repeated and unused input. Instrument before optimising." },
      { t: "Output tokens", why: "Usually a modest slice, despite being priced highest per token — there simply aren't many of them." },
      { t: "The user's question", why: "Typically 1–2% of tokens." },
      { t: "Few-shot examples", why: "Real but small, and they're at least cacheable." }
    ]
  },
  {
    type: "mc",
    topic: "Cache prefix",
    q: "Why does putting the current timestamp in your system prompt destroy caching?",
    options: [
      { t: "The cached prefix must be byte-identical, so a changing value invalidates everything after it", correct: true, why: "Prompt layout becomes architectural: order content by stability, most stable first, and keep volatile values out of the prefix entirely." },
      { t: "Timestamps aren't valid in system prompts", why: "They're perfectly valid — just expensive." },
      { t: "Caching only works on user messages", why: "It works on the prompt prefix, typically including the system prompt." },
      { t: "It doesn't — caching tolerates small changes", why: "It doesn't tolerate any change in the prefix. One character is enough." }
    ]
  },
  {
    type: "tf",
    topic: "Caching economics",
    q: "Enabling prompt caching always reduces cost.",
    answer: false,
    why: "A cache write typically costs more than a normal input token, while a read costs far less. Caching pays off only when the prefix is reused enough times within the TTL. For a long system prompt under steady traffic it's transformative; for a prefix used twice on a low-traffic endpoint it can cost you more."
  },
  {
    type: "mc",
    topic: "Cascade design",
    q: "What's the essential design element of a model cascade?",
    options: [
      { t: "The cheap model must be able to decline — returning INSUFFICIENT rather than guessing", correct: true, why: "Without an escape hatch the cheap model answers hard questions badly but confidently, and quality degrades invisibly. The escape hatch is the whole mechanism." },
      { t: "The strong model must run first to establish a baseline", why: "That defeats the purpose — you'd pay for the strong model on every request." },
      { t: "Both models must be from the same provider", why: "No such requirement." },
      { t: "The cheap model should have a higher temperature", why: "Irrelevant, and unhelpful — you want consistency on the cheap path." }
    ]
  },
  {
    type: "mc",
    topic: "Cascade break-even",
    q: "Your cascade's escalation rate drifts from 18% to 55%. What's happened to the economics?",
    options: [
      { t: "The saving has shrunk sharply, and may have inverted — escalated requests pay for both calls", correct: true, why: "Break-even is 1 − cheap/strong: ~67% at a 3x price ratio, ~50% at 2x. Compute yours rather than assuming a threshold. This is why escalation rate needs an alert, not just a dashboard." },
      { t: "Cost is unchanged — more requests just use the strong model", why: "They use the strong model *in addition to* the cheap call that already happened." },
      { t: "Cost drops because the cheap model is doing less work", why: "The cheap model still runs on every request." },
      { t: "Quality improves so the cost is justified", why: "Quality may improve, but the point is you're now paying more than the simpler always-strong design." }
    ]
  },
  {
    type: "mc",
    topic: "Trimming context",
    q: "You cut retrieved chunks from 12 to 4 and accuracy goes UP. Why?",
    options: [
      { t: "The extra chunks were irrelevant material competing for attention, and long contexts suffer from the lost-in-the-middle effect", correct: true, why: "Common enough that 'we're sending too much context' should be an early hypothesis. You were paying to be wrong." },
      { t: "Fewer tokens means the model has more processing capacity per token", why: "Not how it works — each token gets the same computation." },
      { t: "It's a measurement error; less context can't improve accuracy", why: "It genuinely can and frequently does." },
      { t: "Shorter prompts have lower temperature effectively", why: "No relationship between prompt length and sampling temperature." }
    ]
  },
  {
    type: "multi",
    topic: "Latency vs cost",
    q: "Which optimizations improve LATENCY (not just cost)? (Select all that apply.)",
    options: [
      { t: "Streaming the response", correct: true, why: "Doesn't reduce total time at all, but transforms perceived speed — 0.7s to first token instead of 6.7s of blank screen. The cheapest latency win there is." },
      { t: "Shortening the output", correct: true, why: "The only change that genuinely reduces total generation time, since generation scales with output tokens." },
      { t: "Prompt caching", correct: true, why: "Cuts time-to-first-token on long prefixes as well as cost." },
      { t: "Using a smaller model", correct: true, why: "Often several times faster per token." },
      { t: "Using the batch API", why: "Roughly halves cost and destroys latency — results come back in hours. Cost and latency are separate lists." }
    ]
  },
  {
    type: "mc",
    topic: "Optimization order",
    q: "Which sequence of optimizations is correct?",
    options: [
      { t: "Measure → cache → batch → route → trim → fine-tune", correct: true, why: "Free wins with no quality risk first; quality-trading levers next, each with an eval run; fine-tuning last because it's slow and expensive to iterate on." },
      { t: "Fine-tune → route → cache → measure", why: "Fine-tuning before measuring is the classic expensive mistake — you may be solving a problem caching would have removed." },
      { t: "Trim → route → measure → cache", why: "Trimming before measuring means you don't know what you cut or what it cost you." },
      { t: "Route → trim → cache → batch", why: "Starts with the quality-trading levers and leaves the free ones until last." }
    ]
  },
  {
    type: "short",
    topic: "Presenting an optimization",
    q: "You reduced cost by 84%. What must your write-up contain for a reviewer to accept it?",
    model: "A table with one row per change, and two columns beside each: the cost after that change and the quality metric after that change, measured on the same golden set throughout. Without the quality column it isn't an optimization, it's just a change with an unknown cost. I'd also state which steps carried no quality risk — caching and batching — versus which traded something, so the reviewer knows where to focus scrutiny. Interesting findings belong in there too, like trimming retrieved context improving accuracy, because that tells the team something about the system rather than just about the bill. And I'd name what I'm monitoring in production to make sure the saving holds: the cascade escalation rate above all, since a rising rate silently erases it, plus sampled review of cheap-path answers because offline evals only cover the data we thought to collect.",
    rubric: [
      "A per-step table with cost AND quality side by side",
      "Same golden set used throughout",
      "Distinguishes zero-risk levers from quality-trading ones",
      "Names ongoing production monitoring, especially escalation rate"
    ]
  },
  {
    type: "mc",
    topic: "Batch API",
    q: "Which workload is the best candidate for a batch API?",
    options: [
      { t: "Nightly embedding of newly ingested documents", correct: true, why: "Nobody is waiting, it runs on a schedule, and it's roughly half price for one changed function call — the best effort-to-saving ratio available." },
      { t: "Answering a user's chat message", why: "Someone is waiting. Batch results arrive in hours." },
      { t: "A real-time fraud check during checkout", why: "Latency-critical by definition." },
      { t: "An interactive agent step", why: "Interactive means synchronous." }
    ]
  }
]);
