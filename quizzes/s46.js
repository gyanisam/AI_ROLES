QUIZ.register("s46", [
  {
    type: "mc",
    topic: "The inventory",
    q: "Why is a model inventory the foundational governance artefact?",
    options: [
      { t: "Everything else — review, risk reporting, incident response, regulatory answers — depends on knowing what's actually running", correct: true, why: "And every organisation at any scale has at least one production system with no owner and a stale evaluation that nobody knew about. Finding yours is the first job." },
      { t: "Regulators require a formal register", why: "Sometimes true; the operational reason comes first." },
      { t: "It helps with budget attribution", why: "A useful side effect, not the purpose." },
      { t: "It documents which frameworks are approved", why: "Not what an inventory is for." }
    ]
  },
  {
    type: "mc",
    topic: "Proportionate review",
    q: "Why tier AI review rather than applying one process to everything?",
    options: [
      { t: "A single process either strangles low-risk work or under-reviews high-risk work — usually both, and teams route around it", correct: true, why: "Routing around governance produces shadow AI, which is strictly worse than lightly governed systems. Risk functions generally accept tiering readily because it's how they work elsewhere." },
      { t: "It reduces the total number of reviews", why: "Volume isn't the point; proportionality is." },
      { t: "High-risk systems don't need review if low-risk ones are covered", why: "The opposite — tiering exists so high-risk work gets more scrutiny, not less." },
      { t: "It lets teams choose their own tier", why: "Tier is set by consequence at Gate 1, not self-selected." }
    ]
  },
  {
    type: "mc",
    topic: "Policy design",
    q: "Why should an AI policy state explicitly what it does NOT restrict?",
    options: [
      { t: "A policy that constrains experimentation gets routed around, producing shadow AI — being explicit that exploration is unrestricted makes the production requirements credible", correct: true, why: "It also shows a risk committee you've thought about adoption rather than only control." },
      { t: "It makes the policy shorter", why: "It makes it slightly longer, and worth it." },
      { t: "Legal requires a scope statement", why: "Not generally." },
      { t: "It reduces the number of exceptions requested", why: "A possible side effect, not the mechanism." }
    ]
  },
  {
    type: "multi",
    topic: "Standing review",
    q: "Approval at launch isn't enough. What ongoing checks matter? (Select all that apply.)",
    options: [
      { t: "Nightly evals per system, per category, alerting the owning team on a drop", correct: true, why: "Systems degrade silently — data drifts, corpora go stale." },
      { t: "Monthly inventory review: is the owner still there, is the eval still running", correct: true, why: "\"Last evaluated four months ago\" is a single number that makes silent degradation visible." },
      { t: "Quarterly subgroup fairness analysis and red-team re-run", correct: true, why: "Both surface problems aggregate metrics and launch-time testing miss." },
      { t: "Re-running evals when the provider changes a model version", correct: true, why: "Behaviour change with no code change on your side is the classic silent regression." },
      { t: "Re-approving every system through the full board annually", why: "Disproportionate. Re-review at the system's own tier, not the heaviest one." }
    ]
  },
  {
    type: "tf",
    topic: "Surfacing gaps",
    q: "If you discover an ungoverned production system, you should fix it quietly before reporting it.",
    answer: false,
    why: "Surfacing it yourself — with a named remediation and a date — buys more trust than the gap costs. Being found to have one after saying nothing is far worse, and it makes everything else you report less credible."
  },
  {
    type: "mc",
    topic: "Risk escalation",
    q: "What's missing from \“our AI spend may triple if adoption grows faster than planned\”?",
    options: [
      { t: "Options and a recommendation — a risk raised without them is transferring anxiety, not managing it", correct: true, why: "Give likelihood and impact, what you've already done, then two options with a recommendation. Executives need a decision, not a warning." },
      { t: "More technical detail on the cause", why: "Less relevant to an executive than the decision." },
      { t: "A precise probability estimate", why: "False precision. Likelihood stated plainly is enough." },
      { t: "Nothing — flagging the risk is sufficient", why: "Flagging without options is the most common escalation failure." }
    ]
  },
  {
    type: "mc",
    topic: "Incident communication",
    q: "Two hours into an incident you don't yet know how many people were affected. What do you do?",
    options: [
      { t: "Send an initial update including an explicit \"what we don't yet know\" section, with a time for the next one", correct: true, why: "The instinct is to wait for a complete picture. Silence during an incident is what destroys trust — a partial update with stated unknowns is far better." },
      { t: "Wait until you have the full picture", why: "Going quiet is the failure mode. Stakeholders assume the worst and hear it from elsewhere." },
      { t: "Send a reassuring note saying impact appears limited", why: "Minimising before you know is how a technical incident becomes a credibility incident." },
      { t: "Delegate communication to the comms team", why: "They can help with wording; the accountable person signs it." }
    ]
  },
  {
    type: "mc",
    topic: "Executive conversations",
    q: "An executive says \“can't we just use ChatGPT for this?\” What's the strongest response?",
    options: [
      { t: "\"For some of it, yes — that's the cheapest option so worth taking. The parts needing our own data or an audit trail need the platform. Let me show you which is which.\"", correct: true, why: "Accept the premise, supply the distinction, redirect to something they can decide. Refusing reads as obstruction; explaining why they're naive reads worse." },
      { t: "Explain why general-purpose tools can't handle enterprise requirements", why: "Technically accurate and it makes them wrong rather than informed." },
      { t: "Agree, to avoid the argument", why: "You'd be signing up to something that will fail on the data and audit requirements." },
      { t: "Redirect to the security and compliance team", why: "Deflecting a question you can answer." }
    ]
  },
  {
    type: "short",
    topic: "Designing governance that survives",
    q: "You're the first AI engineering manager at a company with several AI systems already in production and no governance. What do you do in the first month?",
    model: "Inventory first, because I can't govern what I can't see, and I'd expect to find at least one production system with no owner and a stale evaluation. For each: what it does, what it influences, autonomy level, owning team, accountable human, last evaluated. Then I'd propose a tiered review rather than a single process — self-certification for low-risk internal systems, async written review with two reviewers and a five-day SLA for the middle tier, and a full board only for the small share that influence decisions about people. I'd write the policy at two pages with an explicit section on what it does not restrict, because a policy that constrains experimentation gets routed around and produces shadow AI. Then standing review: nightly evals, monthly inventory checks, and “last evaluated” as a reported metric. And I'd take whatever gap I found straight to the executive update myself with a named remediation and a date — surfacing it buys far more trust than it costs, and it establishes early that I'd rather report a problem than be found to have one.",
    rubric: [
      "Inventory first, with the specific fields",
      "Tiered review with an async middle path",
      "Policy that explicitly protects experimentation",
      "Standing review, not just launch approval",
      "Proactively surfaces the gap found, with remediation and date"
    ]
  },
  {
    type: "mc",
    topic: "Tier assignment",
    q: "What determines a system's governance tier?",
    options: [
      { t: "The consequence of the output — what it influences and how reversible that is", correct: true, why: "Not model sophistication and not whether it's \"AI\" at all. A rules engine denying claims is high tier; a frontier model answering internal policy questions is low." },
      { t: "Whether it uses a generative model", why: "The technology doesn't determine the consequence of being wrong." },
      { t: "How much it cost to build", why: "No relationship." },
      { t: "The seniority of the team that built it", why: "Irrelevant to risk." }
    ]
  }
]);
