QUIZ.register("s44", [
  {
    type: "mc",
    topic: "Screening",
    q: "What's the single most informative screening question for an AI engineering role?",
    options: [
      { t: "\"Tell me about something you built — how did you know it was good enough to ship?\"", correct: true, why: "Someone who has done the work talks about a labelled set, a baseline and what they got wrong. Someone who hasn't talks about the demo. Audible within ninety seconds and very hard to fake." },
      { t: "\"Which agent frameworks have you used?\"", why: "Easy to prepare, predicts almost nothing about judgement." },
      { t: "\"Explain how transformers work.\"", why: "Tests recall of an explanation, not whether they can ship." },
      { t: "\"What's the most interesting paper you've read recently?\"", why: "Valuable for a research role; weakly correlated with delivery." }
    ]
  },
  {
    type: "mc",
    topic: "The missing round",
    q: "Which interview round is most discriminating and most commonly omitted?",
    options: [
      { t: "Production debugging — \"it worked yesterday, it's wrong today, what do you check?\"", correct: true, why: "Cleanly separates people who have operated a system from people who have only built one. Strong answers reach for model version changes, prompt deploys, index rebuilds, input drift and stale caches." },
      { t: "System design", why: "Common in most loops already." },
      { t: "Behavioural", why: "Usually present, though often unstructured." },
      { t: "Coding puzzles", why: "Frequently present and testing the wrong thing." }
    ]
  },
  {
    type: "multi",
    topic: "Work sample design",
    q: "In a 90-minute pairing exercise on a naive RAG pipeline, what are you actually watching for? (Select all that apply.)",
    options: [
      { t: "Whether they measure before changing anything", correct: true, why: "The alternative — going straight to editing the prompt — is the clearest inexperience signal in the exercise." },
      { t: "Whether they separate retrieval failures from generation failures", correct: true, why: "Different fixes entirely. Conflating them wastes the whole session." },
      { t: "Whether they notice the two questions with no answer in the corpus, and that the system fabricates answers", correct: true, why: "Treating fabrication as more serious than the nine merely-wrong answers is exactly the judgement the role needs." },
      { t: "Whether they raise cost or latency unprompted", correct: true, why: "Almost nobody does. Strong signal when it happens." },
      { t: "How many of the twenty questions they manage to fix", why: "A good candidate may fix four and explain clearly why the rest need a different approach. Scoring on volume rewards mechanical work." }
    ]
  },
  {
    type: "tf",
    topic: "Take-homes",
    q: "A take-home assignment is a fairer assessment than a live pairing session because candidates work at their own pace.",
    answer: false,
    why: "Take-homes disadvantage people with caring responsibilities and other commitments, and they reveal nothing about how someone reasons under discussion — which is most of the job. Pair instead, and offer an alternative format for candidates who need one."
  },
  {
    type: "mc",
    topic: "Panel process",
    q: "Why should interviewers score against the rubric before the debrief discussion?",
    options: [
      { t: "Discussing first anchors everyone on whoever speaks loudest — it's how structured interviewing quietly reverts to unstructured", correct: true, why: "Independent scoring preserves the information each interviewer actually gathered." },
      { t: "It makes the debrief shorter", why: "A side effect, not the reason." },
      { t: "HR requires written scores", why: "Sometimes true; the reason here is decision quality." },
      { t: "It prevents interviewers from changing their minds", why: "Changing your mind on evidence is fine — anchoring before you've formed a view is not." }
    ]
  },
  {
    type: "mc",
    topic: "Senior to staff",
    q: "What distinguishes staff-level from senior-level in AI engineering?",
    options: [
      { t: "The shift from \"can deliver a system\" to \"changes what the organisation is capable of\" — reference architectures, standards, stopping the wrong projects", correct: true, why: "Not technical depth. It's why reusable assets are a promotion criterion rather than a nice-to-have." },
      { t: "Deeper knowledge of model internals", why: "Valuable, but a deep senior IC can have that without being staff." },
      { t: "Managing people", why: "That's the management track, a different path." },
      { t: "Years of experience", why: "Correlated at best." }
    ]
  },
  {
    type: "mc",
    topic: "Growing people",
    q: "A senior engineer delivers excellently but has stalled. What's the most useful intervention?",
    options: [
      { t: "Name the gap explicitly — they're delivering, not multiplying — and give a concrete multiplier objective", correct: true, why: "Vague \"show more leadership\" feedback is the manager's failure, not theirs. Owning the reference architecture or extracting a component two other teams adopt is specific and produces evidence." },
      { t: "Give them a bigger and more complex system to build", why: "More of what they already do well won't move them across the boundary." },
      { t: "Send them on a technical training course", why: "The gap isn't technical." },
      { t: "Wait for a leadership opportunity to arise", why: "Passive, and it leaves them stuck indefinitely." }
    ]
  },
  {
    type: "mc",
    topic: "Staying current",
    q: "How should a team keep up with a fast-moving field without constant churn?",
    options: [
      { t: "Rotating ownership — one person per area, 30 minutes a week, bringing anything material to a monthly session", correct: true, why: "Everyone learns without everyone being distracted. The filter is whether it changes a decision already made; a quarterly benchmark against your own eval set turns awareness into evidence." },
      { t: "Everyone reads everything and tries the new tools", why: "Churn, no depth, and a codebase that keeps getting rewritten." },
      { t: "The manager decides what the team adopts", why: "A bottleneck, and it stops people developing judgement." },
      { t: "Adopt nothing until it's been stable for two years", why: "Over-corrects; you'd miss genuine step changes." }
    ]
  },
  {
    type: "short",
    topic: "Designing the loop",
    q: "You're hiring your first AI engineer. Design the interview loop and justify each stage.",
    model: "Five stages, structured, with the rubric shared in advance. A thirty-minute screen with two questions — walk me through something you built, and how did you know it was good enough — because the second question separates people who have shipped from people who have demoed, within about ninety seconds. Then a ninety-minute pairing session on a deliberately naive RAG pipeline with twenty known-answer questions, two of which the corpus can't answer; I'm watching whether they measure first, separate retrieval from generation, change one thing at a time, and notice the fabrication. Not a take-home, because it disadvantages people with commitments and shows nothing about reasoning. Then a system design scenario, where the signal is whether they ask clarifying questions before designing and whether they reach for the simplest thing that works. Then a production debugging round — worked yesterday, wrong today — which is the most discriminating and most commonly skipped. Then structured behavioural, same questions for everyone. Everyone scores independently before we discuss, and I'd offer an alternative to the live pairing for anyone who needs it.",
    rubric: [
      "Structured, with a shared rubric",
      "Screening question targets shipping vs demoing",
      "Work sample as pairing, with reasons against take-home",
      "Includes a production/debugging round",
      "Independent scoring before discussion; accommodations offered"
    ]
  },
  {
    type: "mc",
    topic: "Job descriptions",
    q: "Why include a \"what we don't need\" section in an AI role advert?",
    options: [
      { t: "Strong candidates otherwise self-select out, assuming a research background or specific frameworks are required", correct: true, why: "A large and entirely avoidable loss. Pair it with an honest paragraph about the unglamorous half of the role to reduce early attrition." },
      { t: "It shortens the advert", why: "It lengthens it, and it's worth the space." },
      { t: "It discourages unqualified applicants", why: "The goal is the opposite — encouraging qualified ones who'd otherwise not apply." },
      { t: "It's a legal requirement in most jurisdictions", why: "It isn't." }
    ]
  }
]);
