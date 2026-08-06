QUIZ.register("s16", [
  {
    type: "mc",
    topic: "Escape hatches",
    q: "Why does every production classifier need an UNCLEAR category?",
    options: [
      { t: "Without one, genuinely ambiguous input gets forced into a real class — usually the majority class — confidently and silently", correct: true, why: "The model has to answer something. Give it a legitimate way to decline or it will fabricate a confident label." },
      { t: "Because APIs reject responses that don't match a category", why: "They don't; the model just picks the closest one." },
      { t: "To reduce token costs", why: "It adds a few tokens. The reason is correctness." },
      { t: "Because regulators require a fourth category", why: "No such requirement." }
    ]
  },
  {
    type: "mc",
    topic: "SQL generation safety",
    q: "Your prompt says 'SELECT only, never DELETE'. Is that sufficient protection?",
    options: [
      { t: "No — the real control is read-only database credentials, a statement timeout and a row limit", correct: true, why: "A prompt rule makes the right thing likely; a permission makes the wrong thing impossible. Never enforce in the prompt what you can enforce in the system." },
      { t: "Yes, modern models reliably follow explicit safety instructions", why: "Reliably is not the same as always, and anything in the context can argue with a prompt rule." },
      { t: "Yes, provided you also set temperature to 0", why: "Temperature affects variety, not whether an instruction is followed under adversarial input." },
      { t: "No — you should ask the model to double-check its own query", why: "Better than nothing, but still asking the same system to police itself. Permissions are the answer." }
    ]
  },
  {
    type: "mc",
    topic: "Verification prompts",
    q: "Why must a verification prompt say 'ignore whether the claim is true in general'?",
    options: [
      { t: "Otherwise the model marks plausible-but-unstated claims as SUPPORTED because it knows them to be true — defeating the purpose", correct: true, why: "You're testing groundedness in the source, not correctness in the world. That one sentence is the difference between a working hallucination detector and a useless one." },
      { t: "To stop the model using its training data at all", why: "It can't stop using its training data; the instruction narrows what counts as evidence." },
      { t: "To reduce the response length", why: "Nothing to do with length." },
      { t: "Because true claims are usually irrelevant", why: "They're often highly relevant — they're just not evidence that the source said them." }
    ]
  },
  {
    type: "multi",
    topic: "LLM-as-judge biases",
    q: "Which biases affect LLM judges, and are worth designing against? (Select all that apply.)",
    options: [
      { t: "Length bias — longer answers score higher", correct: true, why: "State explicitly that length isn't rewarded, and that a short complete answer beats a padded one." },
      { t: "Position bias — the first option in a pairwise comparison wins more often", correct: true, why: "Run both orders and average. Cheap and effective." },
      { t: "Self-preference — a judge favours output from its own model family", correct: true, why: "Use a different model as judge where you can." },
      { t: "Requiring the judge to quote evidence before scoring reduces these effects", correct: true, why: "It forces the score to be anchored to specific text rather than a general impression." },
      { t: "Judges are unbiased if you set temperature to 0", why: "Temperature makes the bias consistent, not absent." }
    ]
  },
  {
    type: "mc",
    topic: "Routing economics",
    q: "A system sends every request down the agent path at $0.18. You add a router. What's the realistic outcome?",
    options: [
      { t: "Average cost drops roughly an order of magnitude, at the risk that some hard requests get under-routed to the cheap path", correct: true, why: "Routing is usually the largest single cost lever in a mature system — and under-routing is its real cost, which you manage with escalation and sampling." },
      { t: "Cost drops with no downside", why: "The downside is real: a hard question answered badly but confidently by the small model." },
      { t: "Cost stays similar because the router itself is expensive", why: "A router is a tiny classification call — a rounding error next to an agent run." },
      { t: "Quality improves across the board", why: "Quality is preserved at best on the cheap path; the win is cost." }
    ]
  },
  {
    type: "mc",
    topic: "Summarization failure modes",
    q: "Which rule most directly prevents the most dangerous summarization failure?",
    options: [
      { t: "\"If a required section has no content, write 'None documented'. NEVER omit a section.\"", correct: true, why: "A missing section is indistinguishable from an empty one. This converts a silent failure into a visible statement." },
      { t: "\"Maximum 200 words.\"", why: "Controls length, not safety." },
      { t: "\"Write in a professional tone.\"", why: "Cosmetic." },
      { t: "\"Summarize accurately.\"", why: "A preference with no mechanism behind it." }
    ]
  },
  {
    type: "mc",
    topic: "Rewriting",
    q: "What's the most insidious failure when rewriting clinical text for patients?",
    options: [
      { t: "Certainty drift — 'may indicate a possible infection' becomes 'indicates an infection'", correct: true, why: "Simplification quietly removes hedging. In clinical and legal text that's a change of meaning, not of style, and it reads perfectly naturally." },
      { t: "The output being slightly too long", why: "A usability annoyance." },
      { t: "Using British rather than American spelling", why: "Cosmetic." },
      { t: "The rewrite being too simple to be useful", why: "Real, but visible and easily corrected." }
    ]
  },
  {
    type: "tf",
    topic: "Prompt registry",
    q: "Returning a version string alongside each prompt template is mainly a documentation nicety.",
    answer: false,
    why: "It's load-bearing. The version goes into cache keys, evaluation records and traces, so any output can be traced back to the exact prompt that produced it. Without it, 'which prompt generated this?' — a question that comes up constantly in production — is unanswerable."
  },
  {
    type: "short",
    topic: "Composing patterns",
    q: "You're asked to build a system that reads incoming supplier invoices and flags ones needing manual approval. Which patterns would you chain, and why?",
    model: "I'd chain classification, extraction and verification, with routing at the front if invoice formats vary a lot. Routing first, because a scanned PDF and a structured e-invoice want different handling. Then extraction into a typed schema — supplier, amount, dates, line items, PO reference — with a source-quote field so each value is checkable and nullable fields so missing data is explicit rather than guessed. Classification then decides approve-automatically versus flag, and it needs an UNCLEAR escape hatch so ambiguous invoices are escalated rather than forced into a confident decision. Finally verification checks that extracted amounts actually appear in the document, since a wrong amount is the failure that costs money. I'd note that the approve/flag threshold isn't a prompt decision — it's a business rule about the relative cost of a wrongly approved invoice versus a wasted review, and it belongs in code where finance can change it.",
    rubric: [
      "Names a sensible chain (route → extract → classify → verify)",
      "Includes an escape hatch on the classification step",
      "Includes verification of extracted numbers against the document",
      "Notes that the threshold is a business rule enforced in code, not a prompt"
    ]
  },
  {
    type: "mc",
    topic: "Boundary cases",
    q: "Your classifier's errors cluster between two specific categories. What's the most efficient fix?",
    options: [
      { t: "Write one or two explicit boundary rules into the prompt naming exactly how to distinguish them", correct: true, why: "Cheaper in tokens than twenty more examples, and directly targets where the errors actually are. Find the boundaries from a confusion matrix, not by guessing." },
      { t: "Add twenty more few-shot examples across all categories", why: "Expensive on every call forever, and mostly reinforces cases that already work." },
      { t: "Switch to a larger model", why: "Expensive cover for a fixable prompt problem, and it may not even help at the boundary." },
      { t: "Merge the two categories", why: "Sometimes the honest answer if the distinction isn't real — but usually it matters downstream, so try defining it first." }
    ]
  }
]);
