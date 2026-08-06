QUIZ.register("s39", [
  {
    type: "mc",
    topic: "Reusability ladder",
    q: "What separates a 'reusable asset' from a working system in a repo?",
    options: [
      { t: "Extraction, tests, a stable interface, and — for an accelerator — an eval harness plus a worked example", correct: true, why: "Most teams stop at a repo and describe it as reusable. The gap to a real accelerator is about a day's work and it's what makes adoption happen." },
      { t: "Good code quality and clear naming", why: "Necessary but insufficient — someone still has to read it all to find the part they need." },
      { t: "Being open-sourced", why: "Visibility isn't usability." },
      { t: "Having a long README", why: "Length isn't the variable; a five-minute quick start is." }
    ]
  },
  {
    type: "multi",
    topic: "ADR quality",
    q: "Which sections make an Architecture Decision Record genuinely useful? (Select all that apply.)",
    options: [
      { t: "What we gave up", correct: true, why: "A record listing only advantages reads as advocacy and gets trusted less. Naming the cost is what makes it credible." },
      { t: "When to revisit, with specific thresholds and an owner", correct: true, why: "Converts a decision into a monitorable one, so nobody relitigates it from memory in six months." },
      { t: "Alternatives considered and why they were rejected", correct: true, why: "Stops the next person proposing the same option you already assessed." },
      { t: "The context that made this decision necessary", correct: true, why: "Decisions are only sensible relative to constraints that may later change." },
      { t: "A detailed implementation guide", why: "That's a how-to document. An ADR records the decision, not the code." }
    ]
  },
  {
    type: "mc",
    topic: "Highest-value extraction",
    q: "If you can only extract one reusable asset, which gives the most organisational value?",
    options: [
      { t: "The evaluation harness", correct: true, why: "Every team building with an LLM needs one, almost nobody builds one, and it's the artefact that most directly raises the POC-to-production conversion rate." },
      { t: "The chunking implementation", why: "Useful, but highly corpus-specific and easily rewritten." },
      { t: "The React chat components", why: "Most teams have their own UI conventions." },
      { t: "The Dockerfile", why: "Near-standard and trivially recreated." }
    ]
  },
  {
    type: "mc",
    topic: "Technology scorecard",
    q: "Which row of the technology evaluation scorecard is most often omitted and most valuable?",
    options: [
      { t: "What does the boring alternative we already run score?", correct: true, why: "It reframes the question from 'is this good?' to 'is this better enough to justify a new dependency and an on-call rotation?'" },
      { t: "Release cadence", why: "Useful maturity signal, routinely included." },
      { t: "Learning curve", why: "Usually considered, if informally." },
      { t: "Licence type", why: "Almost always checked." }
    ]
  },
  {
    type: "tf",
    topic: "Demos",
    q: "A demo should showcase your system's best outputs to build confidence with stakeholders.",
    answer: false,
    why: "Cherry-picked examples set expectations the first real failure destroys, costing more credibility than the demo won. Show a 'not in sources' response and a case a reviewer corrected — demonstrating you know where it breaks is what makes people believe you about where it works."
  },
  {
    type: "mc",
    topic: "Audience",
    q: "What does an executive audience need that an engineering audience doesn't?",
    options: [
      { t: "One number and one decision — problem, what changed, cost vs saving, one risk, and the specific ask", correct: true, why: "No architecture, no model names, no journey. Reusing the engineering deck buries the number they need under detail they can't act on." },
      { t: "More detail about the model architecture", why: "The opposite of what's needed." },
      { t: "A longer presentation", why: "Two minutes, not thirty." },
      { t: "Reassurance that no risks exist", why: "One honest risk with its mitigation builds more trust than claiming none." }
    ]
  },
  {
    type: "mc",
    topic: "Reference architecture",
    q: "What makes a reference architecture more useful than an architecture diagram?",
    options: [
      { t: "It names the decision points with criteria, the non-negotiables, and how the pattern fails — not just what you built", correct: true, why: "The failure taxonomy is usually the section teams find most valuable, because it saves them weeks of guessing." },
      { t: "It has more detail", why: "Detail about your specifics is exactly what should be stripped out." },
      { t: "It's approved by an architecture board", why: "Process, not substance." },
      { t: "It uses standard notation", why: "Helpful for clarity, not what makes it useful." }
    ]
  },
  {
    type: "mc",
    topic: "Adoption",
    q: "Your extracted package has good docs but nobody uses it. What's the most likely missing piece?",
    options: [
      { t: "An advocate, a worked example, and an adopters list with a person to ask", correct: true, why: "Adoption is organisational, not technical. Nothing drives it like another team's name and someone to ask — and the best accelerator goes unused without someone pushing it." },
      { t: "More features", why: "Surface area makes adoption harder, not easier." },
      { t: "A different programming language", why: "Rarely the barrier." },
      { t: "Better performance", why: "Almost never why an internal tool goes unused." }
    ]
  },
  {
    type: "short",
    topic: "Documenting a reversed decision",
    q: "Why is an ADR for a decision you later reversed worth writing?",
    model: "Because it stops the same idea being proposed again in six months, and because it's more persuasive than a record of only good calls. The ADR captures what we believed at the time, what evidence changed our minds, and what the superseding decision was — so the next person sees the reasoning rather than assuming we simply hadn't thought of it. Concretely, we tried routing negation-heavy questions to the cheap model in a cascade; overall pass rate dropped only 4.6 points but the negation category collapsed, which an average-based decision would have shipped. Writing that up means the trade-off is documented rather than folklore. It also models the behaviour I want on a team: decisions are provisional and revisable on evidence, and reversing one with a written rationale is a sign of discipline rather than a failure. A decision log that contains no reversals is either a very lucky project or an incomplete record.",
    rubric: [
      "Prevents the same option being re-proposed",
      "Captures what evidence changed the decision",
      "Gives a concrete example with numbers",
      "Notes that showing reversals increases credibility rather than reducing it"
    ]
  },
  {
    type: "mc",
    topic: "Documentation types",
    q: "Which document is most often missing, causing the next engineer to 'simplify' something load-bearing?",
    options: [
      { t: "Explanation — why it's built this way", correct: true, why: "READMEs and reference docs usually exist. The rationale is what disappears, and its absence is how deliberate design gets refactored away." },
      { t: "Reference documentation", why: "Often auto-generated, and rarely the gap." },
      { t: "The README", why: "Usually present, even if thin." },
      { t: "Installation instructions", why: "Nobody ships without these." }
    ]
  }
]);
