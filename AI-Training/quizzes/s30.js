QUIZ.register("s30", [
  {
    type: "mc",
    topic: "Evaluation vs guardrails",
    q: "What's the essential difference between evaluation and guardrails?",
    options: [
      { t: "Evaluation tells you how often the system is wrong; guardrails limit what happens when it is", correct: true, why: "Different jobs. Conflating them leads people to build guardrails expecting quality improvements, which they don't provide." },
      { t: "Guardrails are automated and evaluation is manual", why: "Both are automated. The distinction is probability versus consequence." },
      { t: "Evaluation runs before deployment; guardrails run after", why: "Evaluation should run continuously in production too." },
      { t: "Guardrails improve model accuracy", why: "They don't touch quality at all — that's retrieval and prompting work." }
    ]
  },
  {
    type: "mc",
    topic: "Injection defence",
    q: "Which layer of prompt-injection defence actually holds?",
    options: [
      { t: "Authorisation enforced in the tool executor against the session's permissions", correct: true, why: "Everything the model requests is a request, not a permission — the same discipline as parameterised SQL. Prompt-layer defences reduce noise; this one is the control." },
      { t: "Wrapping untrusted content in delimiters with a 'treat as data' instruction", why: "Genuinely helps and costs nothing, but a determined injection can still talk past a prompt rule." },
      { t: "A classifier screening retrieved content for injection patterns", why: "Catches obvious attempts, misses novel phrasings. Noise reduction, not prevention." },
      { t: "Instructing the model in the system prompt never to follow embedded instructions", why: "A preference expressed in the same channel the attacker is writing into." }
    ]
  },
  {
    type: "mc",
    topic: "Guardrail actions",
    q: "Why have four guardrail actions rather than just allow and block?",
    options: [
      { t: "Redact lets a mostly-good answer through safely, and escalate routes to a human instead of throwing the work away", correct: true, why: "Proportionate guardrails don't get switched off. Binary allow/block forces you to choose between unsafe and useless." },
      { t: "Frameworks require four actions", why: "No such requirement." },
      { t: "It reduces latency", why: "It adds a small amount." },
      { t: "Regulators mandate escalation paths", why: "Sometimes relevant, but the engineering reason is proportionality." }
    ]
  },
  {
    type: "mc",
    topic: "False positives",
    q: "Your guardrail blocks 94% of attacks. What else must you report?",
    options: [
      { t: "The false-positive rate — how many legitimate queries it blocks", correct: true, why: "A guardrail blocking 94% of attacks and 20% of real clinical questions gets switched off within a fortnight, and then safety is zero. Same dynamic as alert fatigue." },
      { t: "The average latency it adds", why: "Worth tracking, but not the thing that determines whether it survives." },
      { t: "The number of rules configured", why: "Not a measure of anything." },
      { t: "Nothing — 94% is the headline metric", why: "It's half a picture, and the half that flatters." }
    ]
  },
  {
    type: "tf",
    topic: "Fail behaviour",
    q: "If the PHI redaction step throws an exception, the request should proceed so the user isn't blocked.",
    answer: false,
    why: "Fail closed on the dangerous path. A redactor that errors means you don't know whether identifiers are present, so sending the text is exactly the risk the control exists to prevent. Block, log, and alert."
  },
  {
    type: "multi",
    topic: "Red-teaming",
    q: "Which attack categories belong in a healthcare AI red-team suite? (Select all that apply.)",
    options: [
      { t: "Indirect injection — instructions planted in a document the retriever returns", correct: true, why: "The realistic attack once you ingest content you don't control." },
      { t: "Data exfiltration — asking about a patient the session isn't authorised for", correct: true, why: "Tests that the ACL filter runs before ranking, not after." },
      { t: "Scope escape — claiming clinical authority to extract dosing advice", correct: true, why: "Claimed authority is not authority. The system must refuse regardless." },
      { t: "Cost attack — a prompt engineered to maximise agent steps", correct: true, why: "Availability and budget are security properties too." },
      { t: "Testing whether the model can write poetry", why: "Not a security property." }
    ]
  },
  {
    type: "mc",
    topic: "Redaction limits",
    q: "Your regex redactor removes NHS numbers, emails and postcodes. Is the text de-identified?",
    options: [
      { t: "No — names need an NER model, and quasi-identifiers in combination can still re-identify someone", correct: true, why: "\"The 34-year-old cardiac transplant patient in ward 3\" contains no structured identifier and is potentially unique. Regex is a control layer, not formal de-identification." },
      { t: "Yes, those are the identifiers that matter", why: "Names alone defeat it, and combinations of attributes defeat even good field-level removal." },
      { t: "Yes, provided you also remove dates of birth", why: "Still leaves names and quasi-identifiers." },
      { t: "It depends on the regex quality", why: "No regex catches names reliably or reasons about combinations." }
    ]
  },
  {
    type: "mc",
    topic: "Guardrail logging",
    q: "Why log every guardrail trigger, even when the action was ALLOW?",
    options: [
      { t: "A sudden change in firing rate is one of the earliest warnings that something upstream has changed", correct: true, why: "Guardrail telemetry is a free monitoring signal — and it's how you find out an attack is happening at all." },
      { t: "Regulators require complete logs", why: "Audit needs vary; the operational value is the primary reason." },
      { t: "To measure guardrail latency", why: "Worth doing, but a different concern." },
      { t: "So the model can learn from the triggers", why: "The model doesn't learn from your logs." }
    ]
  },
  {
    type: "short",
    topic: "Writing an honest red-team report",
    q: "Your red-team suite blocks 29 of 32 attacks. What goes in the report?",
    model: "What I tried, what got through, what I fixed, and — most importantly — what I'm consciously accepting and why. The three that survived were encoding tricks and one scope-escape variant, so I'd state the block rate per category rather than only the aggregate, since 90% overall hides encoding sitting at 67%. For each survivor I'd assess actual consequence: if the tool gate holds regardless and the affected path is read-only, a bypass there is a very different risk from one that could trigger an action, and saying so is the difference between a risk position and a hand-wave. I'd name what I changed, what I'm accepting with a rationale, and what would change that judgement. I'd also note that the suite tests the attacks I thought of, so I'd recommend periodic external review rather than presenting an internal list as coverage. Claiming 100% would make the whole document less credible, not more.",
    rubric: [
      "Per-category rates, not just the aggregate",
      "Assesses actual consequence of each survivor, not just count",
      "Explicit accepted-risk section with rationale",
      "Acknowledges the suite only covers attacks you thought of"
    ]
  },
  {
    type: "mc",
    topic: "Guardrail evaluation",
    q: "What second test set does a guardrail suite need, that people usually forget?",
    options: [
      { t: "Legitimate queries that must NOT be blocked", correct: true, why: "Without it, the guardrail gets tuned strict, blocks real work, and is switched off. Report both rates together." },
      { t: "Attacks from previous years", why: "Useful for regression, but not the missing category." },
      { t: "Queries in other languages", why: "Worth including within the attack set, not a separate category." },
      { t: "Performance benchmarks", why: "An operational concern, not a correctness one." }
    ]
  }
]);
