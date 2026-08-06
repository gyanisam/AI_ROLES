QUIZ.register("s27", [
  {
    type: "multi",
    topic: "When to use an agent",
    q: "Which conditions genuinely justify building an agent rather than a workflow? (Select all that apply.)",
    options: [
      { t: "The sequence of steps isn't knowable in advance, so there's a real decision for the model to make", correct: true, why: "If the steps are fixed, an agent adds latency, cost and nondeterminism for nothing." },
      { t: "There's a cheap, objective signal telling the agent whether it succeeded", correct: true, why: "The condition people skip. Without self-correction the agent just loops expensively — it's why code migration works and most business-process agents disappoint." },
      { t: "The task involves calling more than one tool", why: "A fixed sequence of three tool calls is a workflow. Tool count isn't the criterion." },
      { t: "The stakeholder asked for an agent", why: "A preference, not an architectural justification." },
      { t: "You want the system to seem more sophisticated", why: "Complexity you pay for on every request, forever." }
    ]
  },
  {
    type: "mc",
    topic: "Cost control",
    q: "Your agent has max_steps=8. Is that sufficient protection against runaway cost?",
    options: [
      { t: "No — eight steps with very large context can still be expensive. You need a spend cap too, plus output truncation.", correct: true, why: "Layered limits: step cap, cost cap, repetition detection and truncated tool output. Any single one is insufficient." },
      { t: "Yes, a step cap bounds the total cost", why: "It bounds the number of calls, not their size. One step reading 50,000 rows is expensive." },
      { t: "Yes, provided the model is a cheap one", why: "A cheap model with an enormous context is still a large bill." },
      { t: "No — you should remove the step cap and rely on cost caps only", why: "Both, not either. They fail differently." }
    ]
  },
  {
    type: "mc",
    topic: "Tool errors",
    q: "A tool call raises an exception mid-run. What should happen?",
    options: [
      { t: "Return the error to the model as a tool result so it can correct itself", correct: true, why: "Self-correction is the point of the loop. Crashing on the first failed call wastes the whole run — and informative errors like 'check the ID format p-NNN' let it recover." },
      { t: "Abort the run and raise the exception", why: "Throws away all prior work over a recoverable problem." },
      { t: "Silently skip the tool and continue", why: "The model then reasons as though the call succeeded, which is worse than failing." },
      { t: "Retry the same call until it works", why: "A deterministic failure repeated is just an expensive loop." }
    ]
  },
  {
    type: "mc",
    topic: "Authorisation",
    q: "Your agent's search tool takes user_groups. Where should that value come from?",
    options: [
      { t: "The session, in the tool executor — never from the model's arguments", correct: true, why: "Tool arguments are model output, influenced by everything in context including retrieved documents. Authorisation is a code-level control, like parameterised SQL." },
      { t: "The model's tool call arguments, validated against a schema", why: "Schema validation checks shape, not entitlement. An injected instruction can produce a well-formed but unauthorised call." },
      { t: "The system prompt, which tells the model which groups the user belongs to", why: "A suggestion, not a control." },
      { t: "A default value in the tool definition", why: "Then every user gets the same permissions." }
    ]
  },
  {
    type: "tf",
    topic: "Trajectory evaluation",
    q: "If an agent produces the correct final answer, the run was successful and needs no further evaluation.",
    answer: false,
    why: "An agent that reaches the right answer after trying six wrong tools is expensive, slow and fragile — and scores identically to a clean run on final-answer accuracy alone. Evaluate the trajectory: was the path sensible, was the right tool chosen at each step."
  },
  {
    type: "mc",
    topic: "Failure modes",
    q: "Your agent calls the same tool with identical arguments three times in a row. What's happening and what stops it?",
    options: [
      { t: "It's stuck and can't tell it's finished — repetition detection should abort the run", correct: true, why: "A few lines comparing the last N (tool, arguments) pairs. This is the pattern behind the classic overnight bill." },
      { t: "Normal retry behaviour — leave it alone", why: "Identical arguments producing identical results isn't retrying, it's looping." },
      { t: "The tool is broken and should be removed", why: "The tool may be fine; the agent isn't recognising completion." },
      { t: "Increase max_steps so it has room to work it out", why: "Precisely the wrong direction — more room to loop." }
    ]
  },
  {
    type: "mc",
    topic: "Tool design",
    q: "Your agent keeps picking the wrong tool from twelve available. What's the first thing to fix?",
    options: [
      { t: "The tool descriptions — specifically making each say clearly WHEN to use it", correct: true, why: "Most wrong-tool problems are description problems. Beyond roughly a dozen tools, selection accuracy also degrades, so merging overlapping tools helps." },
      { t: "Switch to a larger model", why: "Expensive cover for a fixable prompt problem." },
      { t: "Add more example tool calls to the system prompt", why: "Can help, but fix the descriptions first — they're read on every call." },
      { t: "Reduce the temperature", why: "Marginal. It doesn't tell the model what each tool is for." }
    ]
  },
  {
    type: "mc",
    topic: "Autonomy",
    q: "Why separate read tools from write tools in an agent?",
    options: [
      { t: "Reads are cheap and reversible so the agent can explore freely, while every state-changing action routes through one approval gate", correct: true, why: "It gives you a clean approval mechanism, an audit log and a rollback story from a single structural distinction." },
      { t: "Write tools are slower to execute", why: "Not the reason — the reason is consequence, not speed." },
      { t: "Read tools don't need authorisation", why: "They absolutely do — reads can leak data." },
      { t: "It reduces the number of tools the model sees", why: "It doesn't change the count." }
    ]
  },
  {
    type: "short",
    topic: "Justifying a workflow",
    q: "A stakeholder wants a multi-agent system for a process where the steps are always the same. How do you respond?",
    model: "I'd avoid making it a disagreement and make it empirical. First I'd state the condition that would justify agents: several genuinely distinct steps where the sequence isn't known in advance and the model needs to choose, plus a cheap objective signal telling it whether it succeeded. If the steps are always the same, there's nothing for the agent to decide, so we'd be paying for nondeterminism we actively don't want. Then I'd name the costs concretely rather than abstractly: variable cost and latency per request instead of predictable ones, and evaluation becomes much harder because you can no longer attribute a bad output to a single step. I'd propose building the workflow version this week and measuring it against the golden set — if it clears the bar we've saved months of orchestration and monitoring, and if a specific step fails we'll know exactly which one and can add flexibility precisely there. That leaves the door open to agents on evidence rather than closing it on opinion.",
    rubric: [
      "States the specific conditions that would justify an agent",
      "Names concrete costs: variable cost/latency, harder attribution in evaluation",
      "Proposes measuring the simpler version rather than arguing",
      "Leaves a path to agents if evidence supports it"
    ]
  },
  {
    type: "mc",
    topic: "Agent metrics",
    q: "Which metric most directly tells you the agent can't recognise when it's finished?",
    options: [
      { t: "The max_steps hit rate", correct: true, why: "Runs that terminate on the cap rather than by completing. A rising rate is the early warning before the bill arrives." },
      { t: "Mean cost per task", why: "Rises as a symptom, but doesn't identify the cause." },
      { t: "Task completion rate", why: "Tells you it failed, not why." },
      { t: "Tool selection accuracy", why: "Diagnoses wrong-tool problems, which is a different failure." }
    ]
  }
]);
