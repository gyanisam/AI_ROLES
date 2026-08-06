QUIZ.register("s28", [
  {
    type: "mc",
    topic: "Pattern selection",
    q: "Which orchestration patterns are deterministic control flow you write in code, rather than the model deciding?",
    options: [
      { t: "Sequential chain, routing, and parallel fan-out", correct: true, why: "These are workflows — cheap, debuggable, easy to evaluate, and they handle the overwhelming majority of real systems. Supervisor, reflection and debate hand control to the model." },
      { t: "Supervisor with workers, and debate", why: "Both hand the sequencing decision to a model." },
      { t: "Reflection and debate", why: "Both are model-driven loops." },
      { t: "All six are model-driven", why: "The first three are ordinary code with model calls inside them." }
    ]
  },
  {
    type: "mc",
    topic: "Budget design",
    q: "You give each of five agents a $0.50 spend cap. What's the problem?",
    options: [
      { t: "The system ceiling is now $2.50, and the multiplication is invisible until the invoice arrives", correct: true, why: "One shared budget for the whole system, checked at every step. Per-agent caps are how multi-agent systems produce surprise bills." },
      { t: "$0.50 is too low for any useful agent", why: "It's a reasonable per-run figure; the problem is that there are five of them." },
      { t: "Budgets should be per-tool, not per-agent", why: "Per-tool would fragment it further." },
      { t: "Nothing — isolating budgets is good practice", why: "It isolates the accounting from reality, which is the opposite of what you want." }
    ]
  },
  {
    type: "mc",
    topic: "Context between agents",
    q: "Why pass summaries rather than raw output between agents in a supervisor system?",
    options: [
      { t: "The supervisor's context is shared and finite — three workers' verbose results will fill the window mid-run", correct: true, why: "Better still, pass structured objects, which avoids the lost-in-translation degradation that prose summaries introduce." },
      { t: "Summaries are more accurate than raw output", why: "They're lossy by definition — that's the trade-off you're accepting for context budget." },
      { t: "Raw output can't be serialised between agents", why: "It can; the problem is size." },
      { t: "It makes the trace easier to read", why: "A side benefit, not the reason." }
    ]
  },
  {
    type: "mc",
    topic: "Human-in-the-loop architecture",
    q: "Adding an approval gate to an agent forces which architectural change?",
    options: [
      { t: "Run state must be persisted and the run made resumable — a pause of unknown length can't live in memory or an HTTP request", correct: true, why: "This is why human-in-the-loop is an architecture decision rather than a feature. It pushes you to the queue-and-poll pattern from Stage 4." },
      { t: "You need a larger context window", why: "Unrelated to pausing." },
      { t: "You must switch to a multi-agent design", why: "No connection." },
      { t: "The agent must run synchronously so the human can watch", why: "The opposite — a human may take hours." }
    ]
  },
  {
    type: "tf",
    topic: "Multi-agent by default",
    q: "Multi-agent systems generally produce better answers than a single well-designed workflow.",
    answer: false,
    why: "More agents reliably means more cost, more latency and more ways to fail. Sequential chains, routing and fan-out handle most real systems. The burden of proof sits with adding agents — adopt them when you've measured that the simpler patterns fail."
  },
  {
    type: "multi",
    topic: "Event-driven agents",
    q: "A streaming detector triggers an investigation agent. Which guards are essential? (Select all that apply.)",
    options: [
      { t: "Debouncing before the trigger", correct: true, why: "Without it one incident spawns dozens of agent runs — the same problem as alert fatigue, but with a bill attached." },
      { t: "A concurrency cap on simultaneous runs", correct: true, why: "A burst of alerts shouldn't launch fifty concurrent investigations." },
      { t: "An hourly limit on total investigations", correct: true, why: "So a genuinely bad day can't produce an enormous bill." },
      { t: "A designed degraded mode that still delivers the raw alert", correct: true, why: "When the budget is exhausted, a human must still be told something is wrong — monitoring going quiet during an incident is the worst outcome." },
      { t: "Running the LLM on every incoming event to judge severity", why: "That puts a slow, expensive, non-deterministic component in the hot path. Detection stays statistical." }
    ]
  },
  {
    type: "mc",
    topic: "Frameworks",
    q: "When is LangGraph a better choice than your own raw agent loop?",
    options: [
      { t: "When you need checkpointing so a failed run resumes, human-in-the-loop pauses, or complex conditional branching", correct: true, why: "Those are genuine orchestration features that are real work to build. For a simple agent, the raw loop is often enough and gives you total control of cost and tracing." },
      { t: "Always — frameworks are more reliable than hand-written loops", why: "Abstractions leak, and you can't debug what you've never seen. Write the loop first." },
      { t: "When you have more than two tools", why: "Tool count isn't the criterion." },
      { t: "When you want lower cost", why: "A framework doesn't reduce token spend." }
    ]
  },
  {
    type: "mc",
    topic: "Attributing failures",
    q: "Your supervisor system gives a bad answer. What makes the failure diagnosable?",
    options: [
      { t: "Per-worker traces plus per-worker evaluation sets, so each worker can be assessed in isolation", correct: true, why: "System-level evaluation of multi-agent systems is coarse and largely unsolved. Evaluating workers individually is what makes failures attributable." },
      { t: "A single end-to-end accuracy score", why: "Tells you it failed, not which of five components caused it." },
      { t: "Asking the supervisor to explain what went wrong", why: "The supervisor is part of the system under investigation, and its self-report isn't evidence." },
      { t: "Re-running the task and seeing if it fails again", why: "Useful for establishing reproducibility, useless for attribution." }
    ]
  },
  {
    type: "short",
    topic: "Recommending the simple option",
    q: "You built a supervisor system and measured it against a sequential chain. The chain wins on 8 of 10 tasks at a third of the cost. What do you report?",
    model: "Exactly that, plainly, and I'd recommend the chain as the default path with the supervisor reserved for the two task types where it genuinely wins. The write-up would show completion rate, p95 cost and p95 latency for both, and characterise what the two winning cases have in common — usually that they need several lookups in an order you can't predict. Then I'd propose routing: classify the incoming question and send the predictable majority down the chain, escalating only the unpredictable ones, which gets most of the capability at most of the saving. I'd also be explicit that the supervisor was worth building because it's what produced the measurement — this isn't wasted work, it's how we now know where the boundary is. Reporting that the sophisticated thing I built should mostly not be used is uncomfortable, but it's the whole point of measuring, and hiding it would make every other number I report less trustworthy.",
    rubric: [
      "Reports the negative result plainly, with the metrics",
      "Characterises WHICH cases the supervisor wins, not just how many",
      "Proposes routing as the pragmatic synthesis",
      "Frames the exercise as producing the measurement, not wasted effort"
    ]
  },
  {
    type: "mc",
    topic: "Degraded mode",
    q: "Your investigation agent hits its hourly budget. What should happen to alert number 21?",
    options: [
      { t: "The raw alert still reaches a human, flagged as un-investigated", correct: true, why: "Monitoring going quiet exactly when things are going wrong is the worst possible failure. Design the degraded path deliberately rather than discovering it during an incident." },
      { t: "It's dropped silently to stay within budget", why: "Silent loss during an incident is precisely the failure mode to avoid." },
      { t: "The budget is automatically raised", why: "That removes the protection the budget exists to provide." },
      { t: "The agent runs anyway since it's important", why: "Then the limit isn't a limit." }
    ]
  }
]);
