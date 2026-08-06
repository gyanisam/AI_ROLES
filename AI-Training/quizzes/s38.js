QUIZ.register("s38", [
  {
    type: "mc",
    topic: "Compliance timing",
    q: "When should privacy and clinical governance be involved in an AI project?",
    options: [
      { t: "Week one — their answers determine which providers are eligible and what the architecture can look like", correct: true, why: "Compliance blocking a project late is one of the most common reasons AI work never ships, and it's entirely avoidable. These are design inputs, not a final phase." },
      { t: "After the POC proves technical feasibility", why: "By then the architecture is built, possibly on a provider you can't use." },
      { t: "Before production deployment", why: "Month five is exactly when late discovery invalidates work." },
      { t: "Only if real patient data is involved", why: "You need to establish whether it is — which is itself one of the week-one questions." }
    ]
  },
  {
    type: "multi",
    topic: "The data-flow map",
    q: "Which systems are commonly forgotten when mapping where PHI exists? (Select all that apply.)",
    options: [
      { t: "Observability traces", correct: true, why: "They contain full prompts by design, and often sit in a third-party system with weaker access controls." },
      { t: "Application logs", correct: true, why: "Logging request bodies for debugging turns your log aggregator into an uncontrolled copy of sensitive data." },
      { t: "Database backups", correct: true, why: "They inherit the sensitivity of everything in the database, with their own retention and access story." },
      { t: "The response cache", correct: true, why: "It holds generated answers derived from sensitive sources." },
      { t: "The primary database", why: "Nobody forgets this one — it's the systems around it that get missed." }
    ]
  },
  {
    type: "mc",
    topic: "Business Associate Agreement",
    q: "What does the absence of a BAA with a model provider mean in practice?",
    options: [
      { t: "PHI cannot go to that service — it's a gate, not a preference", correct: true, why: "This is why the practical answer in healthcare is usually an enterprise endpoint inside your own cloud tenancy where the agreement already exists." },
      { t: "You can send PHI as long as you redact identifiers first", why: "De-identification is a strong additional control, not a replacement for the contract." },
      { t: "It's a nice-to-have that legal will sort out later", why: "Discovering this at month five can invalidate the whole architecture." },
      { t: "It only applies to storage, not to API calls", why: "Processing is covered too." }
    ]
  },
  {
    type: "mc",
    topic: "Model risk tiers",
    q: "What determines the governance regime an AI system falls under?",
    options: [
      { t: "What the output influences — decision support a clinician reviews is a very different proposition from directing a clinical decision", correct: true, why: "Not model sophistication. Designing deliberately for the lighter category, and saying so in the solution brief, is a legitimate and effective architectural choice." },
      { t: "The size and capability of the model used", why: "Irrelevant to risk classification." },
      { t: "Whether it uses generative AI or classical ML", why: "The technology doesn't determine the consequence of being wrong." },
      { t: "How much it cost to build", why: "No relationship." }
    ]
  },
  {
    type: "tf",
    topic: "Redaction claims",
    q: "A regex-based PHI redaction layer means your data is de-identified to the required standard.",
    answer: false,
    why: "It reduces exposure and is worth having, but formal de-identification is a defined standard. Regex misses names, unusual formats, and quasi-identifiers that re-identify in combination. Overclaiming here destroys your credibility with exactly the people you need on side."
  },
  {
    type: "mc",
    topic: "Subgroup analysis",
    q: "Your eval shows 89% overall but an 11.8% gap between language groups. What does this mean?",
    options: [
      { t: "One group is served materially worse and the aggregate hides it — likely an English-only corpus or weak embedding coverage, both fixable", correct: true, why: "This is precisely the failure that only subgroup evaluation surfaces. Worth also checking the sample size before acting on it." },
      { t: "The overall score is what matters; 89% is acceptable", why: "The average conceals a group receiving a substantially worse service." },
      { t: "Language differences are expected and not actionable", why: "Both likely causes have concrete fixes." },
      { t: "The evaluation set is miscalibrated", why: "Possible, but the gap is the finding to investigate first." }
    ]
  },
  {
    type: "mc",
    topic: "AI incident response",
    q: "What question does AI incident response add beyond traditional 'what did the attacker access?'",
    options: [
      { t: "\"What did the system tell people, and did anyone act on it?\" — only answerable with traces linking answers to users and citations", correct: true, why: "Without that observability, the honest answer to a regulator is 'we don't know', which is a far worse position than the incident itself." },
      { t: "\"How long was the outage?\"", why: "Standard availability question, not AI-specific." },
      { t: "\"Which model version was deployed?\"", why: "Useful context, but it doesn't establish impact on people." },
      { t: "\"What was the token cost of the incident?\"", why: "A minor operational concern." }
    ]
  },
  {
    type: "mc",
    topic: "System prompt secrets",
    q: "What's the correct assumption about your system prompt?",
    options: [
      { t: "Assume it will leak — put no secrets in it and enforce every rule in code instead", correct: true, why: "System prompt leakage is on the OWASP list. Anything expressible in a prompt can be extracted or argued with; controls belong in the executor." },
      { t: "It's safe as long as you instruct the model never to reveal it", why: "An instruction in the same channel the attacker is writing into." },
      { t: "Encrypt it before sending", why: "The model has to read it, so it exists in plaintext in the context." },
      { t: "Keep it short so there's less to leak", why: "Length doesn't change whether secrets in it are safe." }
    ]
  },
  {
    type: "short",
    topic: "The week-one conversation",
    q: "You're starting a healthcare AI project. What five questions do you take to privacy and clinical governance, and why each?",
    model: "First, will real PHI be involved and is there an agreement covering it with the model provider — that determines which providers are eligible at all, and in most healthcare deployments it points to an enterprise endpoint inside our own cloud tenancy rather than a public API. Second, where must the data physically stay, since residency rules out regions and sometimes vendors entirely. Third, does this influence a clinical decision or support one — decision support a clinician reviews and signs sits in a much lighter regime than something directing care, and if we can design deliberately for the lighter category that's worth knowing before we architect it. Fourth, who is accountable when it's wrong, because that sets the autonomy ceiling and whether a human approval gate is mandatory rather than optional. Fifth, what the audit requirement is, since audit logs cannot be backfilled — the gap would be exactly the period anyone later scrutinises. All five are cheap to answer at the start and expensive at month five, and asking them is what stops compliance becoming the thing that kills the project.",
    rubric: [
      "PHI and provider agreement as the eligibility gate",
      "Data residency",
      "Decision support vs directing care, and its governance consequence",
      "Human accountability setting the autonomy ceiling",
      "Audit requirements, noting logs can't be backfilled"
    ]
  },
  {
    type: "mc",
    topic: "The review pack",
    q: "Why assemble the security review pack throughout the project rather than at review time?",
    options: [
      { t: "Seven of the eight documents are by-products of work you should be doing anyway — arriving with them turns a two-month queue into a conversation", correct: true, why: "Architecture, threat model, red-team report, eval methodology, access matrix, runbook and retention policy all already exist. This is concretely the POC-to-production conversion rate." },
      { t: "Reviewers require documents to be dated across the project", why: "No such requirement." },
      { t: "It's faster to write documentation while coding", why: "True but incidental — the point is that they're outputs of doing the work properly." },
      { t: "Compliance teams reject packs assembled late", why: "They don't reject them; they queue them." }
    ]
  }
]);
