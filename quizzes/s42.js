QUIZ.register("s42", [
  {
    type: "mc",
    topic: "Structure and ownership",
    q: "Which question best predicts whether an AI team structure will produce production systems?",
    options: [
      { t: "\"Who owns each system at 3am, six months after launch?\"", correct: true, why: "In a centralised model the honest answer is usually 'nobody, really' — the central team moved on and the product team never took it on. That gap explains a large share of AI systems that work and then stop being maintained." },
      { t: "\"How many AI engineers do we have?\"", why: "Headcount without ownership produces more unmaintained systems, not fewer." },
      { t: "\"Which frameworks has the team standardised on?\"", why: "Tooling consistency is useful and secondary." },
      { t: "\"Does the team report into engineering or data?\"", why: "Reporting lines matter far less than where ownership sits after launch." }
    ]
  },
  {
    type: "mc",
    topic: "The CoE trap",
    q: "You're asked to build an AI Centre of Excellence. What's the failure mode to design around?",
    options: [
      { t: "A CoE that builds POCs on behalf of other teams — the delivery team never owns the outcome, so you get a demo backlog", correct: true, why: "Reframe the output from artefacts to capability: build a platform and run time-boxed enabling engagements instead." },
      { t: "A CoE that evaluates emerging technology", why: "That's the one thing central teams are genuinely best at — five teams shouldn't each assess the same framework." },
      { t: "A CoE that builds shared tooling", why: "That's the platform model, which works well." },
      { t: "A CoE with too few people", why: "Size isn't the structural problem." }
    ]
  },
  {
    type: "multi",
    topic: "Platform scope",
    q: "Which components belong in a central AI platform rather than each product team? (Select all that apply.)",
    options: [
      { t: "Model gateway — one entry point for spend tracking, rate limiting and fallback", correct: true, why: "Central spend visibility and key rotation are impossible without it." },
      { t: "Evaluation harness", correct: true, why: "The highest-value shared asset. Every team needs one; almost none builds one." },
      { t: "Guardrail library — PHI redaction, injection screening", correct: true, why: "Security-critical code should be written once, well, and reviewed properly." },
      { t: "Prompt registry with versioning", correct: true, why: "Traceability plus a library of patterns worth copying." },
      { t: "The product team's domain-specific prompts and business logic", why: "That's the product team's work. A platform that owns domain logic becomes a queue." }
    ]
  },
  {
    type: "mc",
    topic: "Building the platform",
    q: "When should you extract a shared platform component?",
    options: [
      { t: "After two teams have independently needed the same thing", correct: true, why: "Extracted from working systems it encodes evidence; built speculatively it encodes guesses — and you get an adopter and a testimonial on day one." },
      { t: "Before the first project, so teams have it from the start", why: "You're designing for needs you haven't observed, and nobody has validated the interface." },
      { t: "Once you have more than ten engineers", why: "Headcount isn't the trigger; repeated need is." },
      { t: "When leadership asks for standardisation", why: "A reasonable prompt to look, but not evidence that a component is ready to extract." }
    ]
  },
  {
    type: "tf",
    topic: "Hiring priorities",
    q: "For a new AI team, deep model expertise is generally a more urgent hire than strong production engineering.",
    answer: false,
    why: "Teams over-index on model expertise. What stalls AI projects is streaming, queues, permissions, deployment and observability — ordinary software engineering. A strong backend engineer who learns prompting is usually more valuable than a research-oriented hire who has never shipped a service."
  },
  {
    type: "mc",
    topic: "Enabling teams",
    q: "What makes a time-boxed enabling engagement work rather than becoming permanent embedding?",
    options: [
      { t: "A real, stated exit date — and building the first thing WITH the team rather than FOR them", correct: true, why: "Without both, capability never transfers and you've just moved the dependency. The exit date is what forces knowledge transfer to actually happen." },
      { t: "Assigning the most senior available engineer", why: "Seniority doesn't prevent the dependency forming." },
      { t: "Keeping the engagement under two weeks", why: "Too short to transfer anything meaningful. Six to eight weeks is more realistic." },
      { t: "Having the enabling team own the code afterwards", why: "That's exactly the dependency you're trying to avoid." }
    ]
  },
  {
    type: "mc",
    topic: "Definition of done",
    q: "Which item in an AI definition of done does the most to raise production conversion?",
    options: [
      { t: "\"A named product team that will own it after launch — and that team has run it, tested it and can change it safely\"", correct: true, why: "Making ownership a completion criterion rather than a handover conversation is the highest-leverage line in the document." },
      { t: "\"Code coverage above 80%\"", why: "Generic engineering hygiene, and it doesn't address the AI-specific failure." },
      { t: "\"Uses the approved model provider\"", why: "A standardisation concern, not a conversion driver." },
      { t: "\"Architecture reviewed by the platform team\"", why: "Useful, but review isn't ownership." }
    ]
  },
  {
    type: "mc",
    topic: "Standards adoption",
    q: "Why include an explicit exception process in your engineering standards?",
    options: [
      { t: "Standards without an escape hatch get quietly ignored — a recorded, signed-off exception with a remediation date is far better than a silent one", correct: true, why: "The list of open exceptions also becomes a useful risk register." },
      { t: "It reduces the number of standards you need", why: "It doesn't change the standards, only how deviations are handled." },
      { t: "Auditors require documented exceptions", why: "Sometimes true, but the engineering reason is that rigid standards get bypassed." },
      { t: "It speeds up delivery by allowing teams to skip steps", why: "The point is visibility of skipped steps, not permission to skip them." }
    ]
  },
  {
    type: "short",
    topic: "Diagnosing a stalled portfolio",
    q: "You inherit an AI team with twelve completed POCs and one production system. What's your first move?",
    model: "I'd diagnose the structure before touching the backlog, because twelve POCs and one production system is a structural signal rather than a delivery one. My first question for each of the twelve is who was supposed to own it after launch — and I'd expect the honest answer to be nobody in most cases, which points at a central team building on behalf of product teams. Second, I'd check where they stopped: if they died at security review or at handover, that's compliance being engaged late and ownership never being agreed, both fixable. Then I'd change three things. Make a named owning product team a precondition for starting work, not a conversation at the end. Change the team's success metric from POCs delivered to production systems owned elsewhere, because the current metric actively rewards the failure mode. And pick one existing POC with a genuine sponsor and take it all the way to production with the product team doing the work, to prove the new flow and give me a reference case. I wouldn't reorganise reporting lines first — changing who's involved at which gate is faster and cheaper than moving people.",
    rubric: [
      "Treats it as a structural problem, not a delivery-speed problem",
      "Identifies missing post-launch ownership as the likely cause",
      "Changes the success metric away from POCs delivered",
      "Makes a named owning team a precondition to start",
      "Prefers changing the flow of work over reorganising"
    ]
  },
  {
    type: "mc",
    topic: "Domain experts",
    q: "Why involve a domain expert (clinician, analyst) earlier than most teams do?",
    options: [
      { t: "They define what \"good\" means and label the golden set — without them you have no way to tell whether anything works", correct: true, why: "Often part-time, and frequently the highest-leverage person on the project. They also drive adoption among their peers." },
      { t: "They can write the prompts", why: "Sometimes helpful, but not the reason." },
      { t: "They provide the training data", why: "Data access is usually a separate problem with a separate owner." },
      { t: "They approve the budget", why: "Rarely their role." }
    ]
  }
]);
