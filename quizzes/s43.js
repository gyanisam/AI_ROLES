QUIZ.register("s43", [
  {
    type: "mc",
    topic: "Reading a portfolio",
    q: "Your conversion rate is 15%. What second number do you need before judging whether that's healthy?",
    options: [
      { t: "Average cost of a stopped project, and where in the process things stop", correct: true, why: "15% with most attrition in the first three weeks at a few thousand each is healthy. 15% with projects dying at Gate 4 after twelve weeks means the early gates are decorative." },
      { t: "The number of engineers on the team", why: "Doesn't tell you whether capacity is going to things that ship." },
      { t: "Total portfolio budget", why: "Says nothing about where the money is being spent well." },
      { t: "Average time to production for the survivors", why: "Useful, but it says nothing about the 85% that didn't ship." }
    ]
  },
  {
    type: "mc",
    topic: "Gate design",
    q: "Which gate is highest-leverage and most often skipped?",
    options: [
      { t: "Gate 1 — the brief, with baseline, break-even and kill threshold", correct: true, why: "Two to three days of work that reliably prevents six-week mistakes. The three filtering questions: how well is this done today, what's the break-even, and who will own it." },
      { t: "Gate 4 — production readiness", why: "Important, and by then you've already spent most of the money." },
      { t: "Gate 0 — intake", why: "Valuable and cheap, but the brief does more filtering." },
      { t: "Gate 3 — POC results", why: "Rarely skipped, because there's a demo to show." }
    ]
  },
  {
    type: "mc",
    topic: "Ownership as a gate",
    q: "A project at Gate 3 is technically ahead of target but has no named owning team. What's the right action?",
    options: [
      { t: "Treat it as blocked and resolve ownership now — technically ahead means nothing if nobody will run it", correct: true, why: "This is the conversation to have this week, not at Gate 4. A system with no owner at 3am six months after launch doesn't survive." },
      { t: "Continue — the results justify finding an owner later", why: "\"Later\" is how you arrive at Gate 4 with a working system nobody will accept." },
      { t: "Stop it immediately", why: "Premature. The work is good; the gap is fixable if addressed now." },
      { t: "Have the AI team own it permanently", why: "That's the centralised model, and it's how you accumulate unmaintained systems." }
    ]
  },
  {
    type: "multi",
    topic: "Making kills possible",
    q: "Which mechanisms make it easier to stop a project? (Select all that apply.)",
    options: [
      { t: "The kill threshold was agreed with the sponsor before work began", correct: true, why: "You're honouring a prior decision rather than making a new one under pressure — completely different conversation." },
      { t: "Killing the approach rather than the goal, with a recommended alternative", correct: true, why: "Keeps the sponsor an ally. The re-framed version is often the one that succeeds." },
      { t: "Writing up the reusable learnings and crediting the team", correct: true, why: "Converts a stop from a loss into an asset — a labelled dataset, a documented governance route, a working model." },
      { t: "Reporting cost-of-learning as a portfolio metric", correct: true, why: "\"17 stopped, 13 before week three, average £3k\" makes prevention visible where it's normally invisible." },
      { t: "Making the decision privately and announcing it afterwards", why: "Guarantees it gets relitigated — and deserves to be. The sponsor should be in the room." }
    ]
  },
  {
    type: "tf",
    topic: "Gate attrition",
    q: "A portfolio where 17 of 20 initiatives are stopped indicates a selection problem.",
    answer: false,
    why: "Not if most died cheaply and early. Thirteen stopped before week three at a cost of days is a healthy funnel — the alternative isn't 20 shipped systems, it's 20 half-finished ones. The warning sign is attrition concentrated at Gate 3 or 4, not attrition itself."
  },
  {
    type: "mc",
    topic: "Capacity planning",
    q: "Your team of six has three systems in production. How much capacity should you plan for new initiatives?",
    options: [
      { t: "About 50% — operating, improving and incident response consume the rest", correct: true, why: "Every system you ship permanently reduces capacity for new work. Planning at 100% means missing every date from the second production system onwards." },
      { t: "100% — production systems are maintained by the platform team", why: "Ownership sits with product teams; that's the point of the operating model." },
      { t: "About 80%, allowing a small buffer", why: "Underestimates operating load once several systems are live." },
      { t: "It depends entirely on incident rate", why: "Incidents are only part of it — improvement and routine operation are the larger share." }
    ]
  },
  {
    type: "mc",
    topic: "Scoring additions",
    q: "Beyond feasibility, value, data readiness and risk, which two columns does a manager need?",
    options: [
      { t: "Is there a named owning team, and how much does it reuse existing platform capability", correct: true, why: "Owner is effectively a veto. Reuse means two identically scored initiatives aren't equal — one may be mostly assembly." },
      { t: "Estimated headcount and estimated duration", why: "Planning inputs, not selection criteria." },
      { t: "Executive visibility and strategic alignment", why: "Real political factors, but they don't predict whether it ships." },
      { t: "Model size required and inference cost", why: "Feeds into feasibility and value; not separate dimensions." }
    ]
  },
  {
    type: "mc",
    topic: "Portfolio review discipline",
    q: "Why must gate decisions be made in the meeting rather than deferred?",
    options: [
      { t: "A deferred gate decision is a project continuing by default — which is exactly the drift gates exist to prevent", correct: true, why: "Deferral always favours continuation, because stopping requires an active decision and continuing doesn't." },
      { t: "Because sponsors dislike follow-up meetings", why: "Convenience isn't the reason." },
      { t: "To keep the review under an hour", why: "Time management is secondary to the decision integrity." },
      { t: "Because data goes stale within a week", why: "Rarely true at portfolio level." }
    ]
  },
  {
    type: "short",
    topic: "The kill conversation",
    q: "A senior sponsor's publicly announced project fails its Gate 2 threshold. How do you handle the conversation?",
    model: "I'd anchor on the threshold we agreed together before starting, so the conversation is about honouring a prior decision rather than me making a new one — that reframing does most of the work. Then I'd be precise about what we found: the measured rate against the target, and specifically whether the blocker is technical, data access, or economics, because those imply different next steps. Crucially I'd kill the approach and not the goal — “the problem is real and worth solving; this route doesn't clear the bar” — and come with a recommended alternative, which in my experience is often a re-framing that keeps the human in the loop or attacks a narrower slice. I'd also lead with what we gained: any labelled data, models or documented processes that go into the shared library, so the spend produced something. And I'd have this conversation with the sponsor present in the portfolio review rather than deciding in their absence, because a decision made without them gets relitigated, and reasonably so.",
    rubric: [
      "Anchors on the pre-agreed threshold rather than a fresh judgement",
      "Distinguishes the type of blocker (technical / data / economics)",
      "Kills the approach, not the goal, with a recommended alternative",
      "Surfaces reusable learnings so the spend produced value",
      "Sponsor present, not informed after the fact"
    ]
  },
  {
    type: "mc",
    topic: "Late-stage failures",
    q: "Several projects are dying at Gate 4 on security and compliance issues. What does that tell you?",
    options: [
      { t: "Security and compliance aren't being involved at Gate 1 — it's a process fix, not a selection problem", correct: true, why: "Late compliance discovery is one of the most common and most avoidable reasons AI work never ships. The fix is upstream." },
      { t: "The team needs better security training", why: "Possibly useful, but the structural cause is when those functions are engaged." },
      { t: "The projects were poorly chosen", why: "They passed three earlier gates on merit; the gap is process." },
      { t: "Gate 4 criteria are too strict", why: "Loosening production standards to improve conversion is the wrong trade entirely." }
    ]
  }
]);
