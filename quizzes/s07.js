QUIZ.register("s07", [
  {
    type: "mc",
    topic: "Why AI projects fail",
    q: "Which is most often the real reason an enterprise AI project never reaches production?",
    options: [
      { t: "There was never an agreed, measurable definition of success", correct: true, why: "Without a metric agreed up front, six months later everyone is still arguing about whether the output is 'good'. Nothing can be improved or signed off." },
      { t: "The available models weren't capable enough", why: "Real, but well down the list — and the cheapest failure, because a two-week spike finds it before much is invested." },
      { t: "The team chose the wrong framework", why: "Frameworks are swappable. This almost never decides an outcome." },
      { t: "Insufficient GPU capacity", why: "Rarely relevant when you're calling hosted APIs, which most enterprise AI work does." }
    ]
  },
  {
    type: "mc",
    topic: "Kill criteria",
    q: "Why write the kill criterion before starting rather than deciding later?",
    options: [
      { t: "In week zero the decision is easy and objective; by week eight sunk cost and reputation make it nearly impossible", correct: true, why: "You're protecting your future judgement from your own investment. It also builds trust — someone who says in advance when they'll stop is believed when they say continue." },
      { t: "Because stakeholders require it in writing", why: "Some do, but that's a side effect rather than the reason." },
      { t: "Because it makes the project run faster", why: "It doesn't change velocity; it changes whether you stop at the right moment." },
      { t: "Because you can't measure progress without one", why: "The metric does that. The kill criterion is a threshold on the metric, which is a different thing." }
    ]
  },
  {
    type: "mc",
    topic: "Unit economics",
    q: "Your model shows 15× return based on an assumed 55% automation rate. What's the most useful thing to compute next?",
    options: [
      { t: "The break-even automation rate", correct: true, why: "'Break-even at 4%' is robust to every optimistic assumption being wrong by an order of magnitude. Projections invite argument; break-evens end it." },
      { t: "The exact projected return to two decimal places", why: "False precision on a number built from guesses." },
      { t: "The three-year net present value", why: "Sophisticated-looking, but built on the same unmeasured assumption." },
      { t: "The cost per token at higher volumes", why: "Worth knowing, but in most enterprise cases people cost dominates LLM cost by an order of magnitude." }
    ]
  },
  {
    type: "multi",
    topic: "Week-one stakeholders",
    q: "Which people should be involved from week one of a healthcare AI project? (Select all that apply.)",
    options: [
      { t: "The clinician or end user who will actually use the output", correct: true, why: "They'll tell you in ten minutes that your planned output doesn't fit their workflow. Learning that in month five wastes the project." },
      { t: "The data owner who controls access", correct: true, why: "Access is usually the longest lead time in the entire project and appears on no plan." },
      { t: "Security and privacy review", correct: true, why: "A late PHI finding is fatal. Early, it's just a design constraint." },
      { t: "The engineering team that will eventually own it", correct: true, why: "Teams don't adopt what they didn't help shape. This directly drives the POC-to-production metric." },
      { t: "Only the AI team, to avoid slowing down early exploration", why: "This is exactly how projects reach month five and then hit a wall none of the technical work could have avoided." }
    ]
  },
  {
    type: "tf",
    topic: "Estimation",
    q: "You should be able to commit to a delivery date for an AI feature at the same confidence as for a normal software feature.",
    answer: false,
    why: "Feasibility is discovered by trying, so the honest commitment is different in kind: not 'this will work by March' but 'by March we'll know whether it works, and here's the number that will tell us'. Stakeholders accept that far more readily than engineers expect — what they can't accept is vagueness six months in."
  },
  {
    type: "mc",
    topic: "Build vs buy",
    q: "When is building your own model genuinely the right call over using a hosted API?",
    options: [
      { t: "When the data legally cannot leave your boundary, volume makes self-hosting genuinely cheaper, latency rules out a network call, or the capability is your actual product", correct: true, why: "These are the four real reasons. Anything else usually means rebuilding a commodity and maintaining it forever." },
      { t: "Whenever the team has the skills to do it", why: "Capability isn't a justification. The maintenance bill outlives the enthusiasm." },
      { t: "Whenever you want more control over the system", why: "'Control' is a preference, not a requirement. Name the specific thing the API prevents." },
      { t: "Whenever the API cost exceeds $500 a month", why: "Arbitrary. $500 of API spend is far cheaper than the engineering time to replace it." }
    ]
  },
  {
    type: "mc",
    topic: "Scoping",
    q: "Which is a well-scoped feasibility spike?",
    options: [
      { t: "\"Two weeks to test whether an LLM extracts six prior-auth fields at ≥90% accuracy on 100 hand-checked cases; below 75% we stop\"", correct: true, why: "Timebox, metric, dataset and kill criterion. Everything needed to make a decision rather than produce a demo." },
      { t: "\"Build a prior-authorization summarization system\"", why: "No boundary, no measure, no way to know when you're finished or when to stop." },
      { t: "\"Explore whether generative AI can help the prior-auth team\"", why: "Exploration with no exit condition runs until the budget does." },
      { t: "\"Deliver a working prior-auth assistant in Q3\"", why: "A commitment to an outcome whose feasibility hasn't been established. This is how projects end in awkward conversations." }
    ]
  },
  {
    type: "mc",
    topic: "Estimation gaps",
    q: "Which two phases are most often planned as zero effort in AI project plans?",
    options: [
      { t: "Building the evaluation harness, and adoption / change management", correct: true, why: "Both are invisible in a demo and decisive in production. Including them in your estimate marks you as someone who has shipped before." },
      { t: "Model selection and prompt writing", why: "Always planned, usually roughly right, and a small fraction of real effort." },
      { t: "Environment setup and dependency installation", why: "Hours of work, and nobody forgets it." },
      { t: "Writing the API endpoint", why: "Standard software work that teams estimate reasonably well." }
    ]
  },
  {
    type: "short",
    topic: "Handling autonomy pressure",
    q: "A stakeholder insists on a fully autonomous agent that takes clinical actions without review. You think that's too risky. How do you respond?",
    model: "I wouldn't argue about the technology — I'd make the risk concrete and let the numbers decide. First, three questions: what happens when it's wrong, what error rate is acceptable, and who is accountable when it happens. Then I'd propose the autonomy ladder rather than a yes or no: run it in shadow mode first, taking no actions, so we measure the real error rate on live cases; then require human approval on every action; then auto-approve only the high-confidence band and escalate the rest. Each step is gated on measured performance, so they can get full autonomy if the evidence supports it. That turns it from me blocking them into us finding out together, and shadow mode reliably surfaces failure modes nobody predicted — which usually settles the argument without me having to win it.",
    rubric: [
      "Reframes from technology debate to risk and accountability questions",
      "Proposes a staged autonomy ladder rather than a binary answer",
      "Mentions shadow mode / measuring the real error rate first",
      "Keeps the stakeholder's goal reachable rather than refusing outright"
    ]
  },
  {
    type: "tf",
    topic: "Baselines",
    q: "An 82% accurate model is a meaningful result on its own, without knowing how well humans currently do the task.",
    answer: false,
    why: "It's uninterpretable without a baseline. If people achieve 95%, 82% is a downgrade; if they achieve 60% under time pressure, it's a substantial win. Establishing the current baseline is part of framing, and skipping it is how teams end up unable to say whether they succeeded."
  }
]);
