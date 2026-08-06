QUIZ.register("s08", [
  {
    type: "mc",
    topic: "First question to ask",
    q: "A stakeholder asks 'can AI help with our claims backlog?'. What's the single most useful first question?",
    options: [
      { t: "\"Walk me through what a person does with one claim today, start to finish.\"", correct: true, why: "One conversation surfaces the real bottleneck, the data that already exists, the workflow you must fit into, and who's affected. Usually the value is in a four-minute step inside a much longer process." },
      { t: "\"Which model would you like us to use?\"", why: "Technology before problem. Also asks a stakeholder to make a decision they aren't equipped for." },
      { t: "\"What's your budget?\"", why: "Relevant eventually, useless for framing. You can't scope before you know the problem." },
      { t: "\"Do you have a GPU cluster available?\"", why: "Assumes an answer before understanding the question, and is usually irrelevant when calling hosted APIs." }
    ]
  },
  {
    type: "mc",
    topic: "Decision tree",
    q: "A task needs several steps, but the steps are the same every time and known in advance. What should you build?",
    options: [
      { t: "A workflow — chain the calls in fixed order", correct: true, why: "If there's nothing to decide, an agent adds cost, latency and nondeterminism for no benefit, and is much harder to evaluate. Most things called agents should be workflows." },
      { t: "An agent, so it can adapt if things change", why: "Adaptability you don't need is complexity you pay for on every request and in every debugging session." },
      { t: "A multi-agent system with a supervisor", why: "Maximum complexity for a problem with a known fixed sequence." },
      { t: "A single LLM call doing everything at once", why: "Possible, but a fixed multi-step task is usually more accurate and far more debuggable when decomposed." }
    ]
  },
  {
    type: "mc",
    topic: "Baselines",
    q: "Human reviewers agree with each other only 94% of the time on this task. What does that imply for your target?",
    options: [
      { t: "94% is roughly the practical ceiling, so demanding 100% from a model is incoherent — and the real objection is probably trust, not accuracy", correct: true, why: "If experts disagree, there often isn't a single right answer. Knowing the human baseline reframes the whole conversation." },
      { t: "The model must exceed 94% to be worth building", why: "Not necessarily. A model at 88% that's instant and consistent may be more valuable than a slow human at 94%, depending on the workflow." },
      { t: "Human agreement is irrelevant to model targets", why: "It's the single most useful number for setting a target and for interpreting your results." },
      { t: "You should retrain the human reviewers first", why: "Occasionally right, usually a deflection. Some tasks are genuinely ambiguous." }
    ]
  },
  {
    type: "multi",
    topic: "Solution brief",
    q: "Which sections most often get skipped, and most often cause the project to fail? (Select all that apply.)",
    options: [
      { t: "The baseline — how well is this done today", correct: true, why: "Without it, no result you produce can be interpreted as success or failure." },
      { t: "The kill criterion", correct: true, why: "Easy to write in week zero, nearly impossible in week eight. Projects then die of exhaustion instead of decision." },
      { t: "What decision actually changes if this works", correct: true, why: "If nothing changes, there's no value — and it's far kinder to establish that in week one." },
      { t: "The evaluation plan", correct: true, why: "Frequently planned as zero effort, and it's the thing that lets you improve at all." },
      { t: "The choice of programming language", why: "Rarely material and never the reason a project fails." }
    ]
  },
  {
    type: "mc",
    topic: "Metrics",
    q: "You're building a summarizer. Which metric set is most appropriate?",
    options: [
      { t: "Faithfulness (nothing invented) plus coverage of required points, plus acceptance rate in real use", correct: true, why: "Summaries have no single correct answer, so 'accuracy' is meaningless. Faithfulness catches hallucination, coverage catches omission, acceptance catches workflow fit." },
      { t: "Accuracy against a reference summary", why: "Accuracy against what? There are many valid summaries of the same text." },
      { t: "ROUGE overlap with a human summary", why: "Rewards copying wording rather than being correct or useful. A faithful summary phrased differently scores badly." },
      { t: "Average output length", why: "Not a quality measure at all." }
    ]
  },
  {
    type: "mc",
    topic: "Acceptance rate",
    q: "Your extraction system is 92% accurate, but reviewers override its output half the time. What's the likely problem?",
    options: [
      { t: "Trust or workflow fit — improving accuracy further probably won't help", correct: true, why: "This is an adoption failure, not a model failure. Citations, better placement in the workflow, or showing confidence usually fix it faster than a better model." },
      { t: "The accuracy measurement is wrong", why: "Possible, but the override rate is itself a signal worth investigating on its own terms first." },
      { t: "Reviewers need training on how to use it", why: "Sometimes true, often a way of blaming users for a design problem." },
      { t: "8% error is simply too high for the task", why: "Then overrides would cluster on the wrong cases, not run at 50%. The pattern points elsewhere." }
    ]
  },
  {
    type: "mc",
    topic: "Autonomy",
    q: "What most determines the safe autonomy level for a use case?",
    options: [
      { t: "The cost and reversibility of a wrong action", correct: true, why: "Not how good the model is. Posting to a public account and drafting an internal note may have identical difficulty and completely different ceilings." },
      { t: "How accurate the model is", why: "Accuracy sets whether the level is achievable; error cost sets whether it's acceptable. Both matter, but error cost is the binding constraint." },
      { t: "How much the stakeholder wants automation", why: "Preference doesn't change risk." },
      { t: "Whether the framework supports it", why: "Every framework supports full autonomy. That's precisely the danger." }
    ]
  },
  {
    type: "tf",
    topic: "Shadow mode",
    q: "Shadow mode — running the system on live cases with the output hidden from users — is a waste of time if the offline evaluation already looks good.",
    answer: false,
    why: "Offline evaluation uses the data you thought to collect. Shadow mode reveals the real distribution — the weird packets, the edge-case payers, the scanned pages nobody mentioned. It reliably surfaces failure modes nobody predicted, and it's the cheapest way to replace a guessed automation rate with a measured one."
  },
  {
    type: "short",
    topic: "Justifying simplicity",
    q: "You've been asked to build a multi-agent system for a task. You believe a single LLM call with a good prompt would do it. How do you make that case?",
    model: "I'd avoid framing it as a disagreement and make it empirical. First I'd say what I'd need to see to justify the agent: several genuinely distinct steps, where the sequence isn't known in advance and the model needs to choose. If the steps are fixed, there's nothing for the agent to decide and we'd be paying for nondeterminism we don't want. Then I'd propose measuring rather than arguing — build the simple version this week, evaluate it against the golden set, and if it clears the bar we've saved months of orchestration, monitoring and debugging. If it doesn't, we'll know exactly which step fails and can add structure precisely there. The costs I'd name concretely: every extra hop adds latency and cost, multiplies the failure surface, and makes evaluation much harder because you can no longer attribute a bad answer to a single step.",
    rubric: [
      "States the specific condition that would justify an agent (unknown step sequence / real decisions to make)",
      "Proposes measuring the simple version rather than arguing",
      "Names concrete costs of complexity: latency, cost, debuggability, evaluation difficulty",
      "Leaves a path to the agent if evidence supports it"
    ]
  },
  {
    type: "mc",
    topic: "Scoring portfolios",
    q: "What's the real value of scoring candidate projects on feasibility × value × data readiness ÷ risk?",
    options: [
      { t: "It forces four separate judgements to be made explicitly, which makes disagreement productive", correct: true, why: "The number isn't truth. 'You scored data readiness 4, I'd say 2 — why?' is a far better conversation than 'I don't think this will work'." },
      { t: "It produces an objective ranking that removes the need for discussion", why: "Every input is a subjective estimate. Treating the output as objective is how you defend arithmetic instead of examining assumptions." },
      { t: "It's required by most AI governance frameworks", why: "It's a working technique, not a compliance artefact." },
      { t: "It predicts project cost accurately", why: "It says nothing about cost. That's the unit economics calculation." }
    ]
  }
]);
