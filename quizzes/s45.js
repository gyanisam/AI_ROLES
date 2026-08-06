QUIZ.register("s45", [
  {
    type: "mc",
    topic: "Cost proportions",
    q: "In a typical AI programme, model API spend is around 12% of total cost. What's the right conclusion?",
    options: [
      { t: "People dominate, but model spend is the volatile line — so it needs active controls, not just budgeting", correct: true, why: "\"12% of cost and 100% of the variance\" is the framing that works with finance. Headcount is predictable; API spend can triple in a week with no code change." },
      { t: "Model spend is small, so it doesn't need managing", why: "It's the line that can move by an order of magnitude without warning." },
      { t: "Optimise tokens first, since it's the AI-specific cost", why: "An engineer-week costs more than a month of API spend. Optimising tokens while a team waits on data access is the wrong focus." },
      { t: "Reduce headcount to cut costs", why: "You'd be cutting the thing that produces the value to save on the predictable line." }
    ]
  },
  {
    type: "mc",
    topic: "Forecasting",
    q: "Your low and high scenarios differ by 21×. How should you present this?",
    options: [
      { t: "Present the range, name the assumption that drives it, and state the controls you've set at the base case", correct: true, why: "A forecast with a stated range and a control is a professional artefact. A single confident number is a hostage to fortune and will be wrong." },
      { t: "Present the average of the three scenarios", why: "Hides the finding, and the average is a number no scenario predicts." },
      { t: "Present only the base case to avoid alarming finance", why: "Then the high case arrives unannounced, which is far worse for trust." },
      { t: "Present only the high case to be safe", why: "You'd be asking for budget you probably don't need and losing credibility when spend comes in low." }
    ]
  },
  {
    type: "multi",
    topic: "Spend controls",
    q: "Which layers of spend control does a portfolio need? (Select all that apply.)",
    options: [
      { t: "Per-run: max tokens, max agent steps, max spend per run", correct: true, why: "Stops one runaway loop — the classic overnight bill." },
      { t: "Per-user daily cap returning a clear 429", correct: true, why: "Stops one user or one automated caller." },
      { t: "Per-org monthly budget with alerting and a hard stop", correct: true, why: "Stops one tenant consuming the shared pool." },
      { t: "A hard budget limit in the provider console, per project key", correct: true, why: "The backstop, because the first three layers are code and code has bugs." },
      { t: "A single shared API key for simplicity", why: "The opposite of what you want — no attribution, no per-project limit, no way to answer who spent what." }
    ]
  },
  {
    type: "mc",
    topic: "Attribution signals",
    q: "Your cache hit rate fell from 62% to 31% this month. What most likely happened?",
    options: [
      { t: "A prompt or index version changed, so cache keys now miss — a quiet and expensive regression", correct: true, why: "Version strings are part of the cache key by design. When they change, every prior entry becomes unreachable and you pay full price until the cache warms." },
      { t: "Usage doubled, diluting the cache", why: "More traffic on the same questions would raise the hit rate, not halve it." },
      { t: "Redis needs more memory", why: "Possible but far less likely than a key change, and eviction usually degrades gradually." },
      { t: "The provider changed their caching behaviour", why: "This is your own response cache, under your control." }
    ]
  },
  {
    type: "tf",
    topic: "Self-hosting",
    q: "Comparing GPU rental cost against API spend is a sufficient basis for a self-hosting decision.",
    answer: false,
    why: "It omits the people cost — roughly half an FTE of ops, an on-call rotation, idle capacity and model upgrade work — which shifted break-even by about 60% in the worked example. And in healthcare the deciding factor is usually data residency rather than cost at all."
  },
  {
    type: "mc",
    topic: "Portfolio levers",
    q: "Which cost lever gives the highest return per hour of a manager's time?",
    options: [
      { t: "Negotiating a committed-spend discount — 10–30% across every system at once, for a conversation", correct: true, why: "Portfolio-wide, no engineering effort, no quality risk. Routinely skipped because people work from the public list price." },
      { t: "Optimising the prompt on the largest system", why: "Real but bounded, and it's engineering time." },
      { t: "Migrating to self-hosted models", why: "High effort, high operational burden, and it usually loses at typical volumes." },
      { t: "Reducing the number of retrieved chunks", why: "Genuinely good — often improves quality too — but it's per-system engineering rather than portfolio-wide." }
    ]
  },
  {
    type: "mc",
    topic: "Negotiating position",
    q: "What actually gives you leverage in a provider negotiation?",
    options: [
      { t: "A working abstraction layer plus an eval set, so you could genuinely run the workload elsewhere and measure the difference", correct: true, why: "Otherwise you're asking for a favour. This is the commercial argument for the model gateway, not just an engineering nicety." },
      { t: "Large current spend", why: "Helps, but without an exit path they know you can't move." },
      { t: "A long-standing relationship", why: "Pleasant, not leverage." },
      { t: "Threatening to reduce usage", why: "Not credible if the systems are in production and you have no alternative." }
    ]
  },
  {
    type: "mc",
    topic: "Unused systems",
    q: "Why audit usage across live systems quarterly?",
    options: [
      { t: "Systems that shipped, were celebrated, and are now barely used are common — and each consumes both spend and operating capacity", correct: true, why: "Turning one off is 100% of its cost saved plus the capacity it was consuming. It needs a conversation, not engineering." },
      { t: "To identify which teams need more training", why: "Low usage is more often a fit problem than a training problem." },
      { t: "Because providers charge for idle systems", why: "API pricing is per use." },
      { t: "To justify the team's headcount", why: "The wrong reason, and it incentivises keeping things alive." }
    ]
  },
  {
    type: "short",
    topic: "The monthly finance summary",
    q: "What makes a monthly AI spend summary effective with a finance audience?",
    model: "One page, and it leads with variance against budget rather than the absolute number, because that's the question they're actually asking. It ties the largest cost line to the largest measured saving — prior-auth extraction being 73% of model spend and delivering the biggest reviewer-time reduction reframes it from a cost to an investment. Crucially it names what went wrong before anyone asks: the cascade escalation rate drifting from 18% to 44% with a decision date attached, and the cache hit rate halving after a prompt change, already fixed and worth £400 a month recovered. Then exactly one ask, not a list. And a short forward-risk paragraph describing the shape of the high scenario with the control already set, so nothing arrives unannounced. The general principle is that finance conversations get much easier when you're visibly the person who finds the problems first — credibility built that way is what makes the one ask land.",
    rubric: [
      "Leads with variance, not the absolute number",
      "Ties largest cost to largest measured saving",
      "Volunteers problems with cause, fix and a decision date",
      "Exactly one ask",
      "Forward risk flagged with the control already in place"
    ]
  },
  {
    type: "mc",
    topic: "Escalation drift",
    q: "Your cascade escalation rate has moved from 18% to 44%. Why does this matter financially?",
    options: [
      { t: "Escalated requests pay for both the cheap and the strong model, so the saving shrinks as escalation climbs", correct: true, why: "Break-even is 1 − cheap/strong — ~67% at a 3x ratio. A drift from 18% to 44% takes the saving from roughly half to roughly a quarter without inverting, which is exactly why it needs a trend alert rather than a monthly report." },
      { t: "It means the cheap model has been deprecated", why: "Nothing to do with deprecation." },
      { t: "Higher escalation means better quality, so it's a good sign", why: "Quality may improve, but you're now paying more than the simpler always-strong design." },
      { t: "It has no cost impact, only latency", why: "It has a direct and significant cost impact." }
    ]
  }
]);
