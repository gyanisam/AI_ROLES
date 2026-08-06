QUIZ.register("s41", [
  {
    type: "mc",
    topic: "Preparation method",
    q: "What's the single most effective interview preparation?",
    options: [
      { t: "Recording yourself answering questions out loud and listening back", correct: true, why: "Reading a model answer and producing one under pressure are entirely different skills, and only the second is tested. Uncomfortable, and it works better than anything else." },
      { t: "Re-reading all the model answers in the course", why: "Necessary background, but it builds recognition rather than the ability to produce." },
      { t: "Memorising definitions of key terms", why: "Collapses under the first follow-up question." },
      { t: "Adding more features to the capstone", why: "Depth on what exists beats breadth, and nobody asks for a feature count." }
    ]
  },
  {
    type: "mc",
    topic: "System design openings",
    q: "You're given a design brief and 45 minutes. What should the first two minutes contain?",
    options: [
      { t: "Clarifying questions — what happens today, what happens when it's wrong, who's the user", correct: true, why: "All three worked answers start by clarifying rather than designing. It also surfaces the real constraint, which is rarely the obvious one." },
      { t: "A high-level architecture diagram", why: "Designing before you know the constraints." },
      { t: "The technology stack you'd choose", why: "The least differentiating opening available." },
      { t: "A summary of similar systems you've built", why: "Answering a different question than the one asked." }
    ]
  },
  {
    type: "mc",
    topic: "The fraud scenario",
    q: "50,000 claims an hour need suspicious-case detection plus an investigator briefing. What's the architectural trap?",
    options: [
      { t: "Putting the LLM in the detection path — classical ML detects, the LLM only writes briefings for the flagged subset", correct: true, why: "At even a cent per claim that's $500 an hour to duplicate what a gradient-boosted tree does better, faster and deterministically." },
      { t: "Using classical ML at all in a GenAI role", why: "Reaching for an LLM on structured tabular data is the mistake, not the reverse." },
      { t: "Not using a multi-agent system", why: "Extra complexity with no decision for agents to make." },
      { t: "Storing claims in Postgres", why: "Entirely reasonable." }
    ]
  },
  {
    type: "mc",
    topic: "The knowledge-assistant scenario",
    q: "2 million documents across three systems with different permissions. What's the hard part?",
    options: [
      { t: "Permissions — ACLs must be ingested and filtered in the query before similarity search, never after", correct: true, why: "Leaking an HR document into a general chat interface ends the project. Retrieval quality is the easier half." },
      { t: "Choosing the right embedding model", why: "Matters, and it isn't the thing that would end the project." },
      { t: "Getting the chunk size right", why: "A tuning problem, not an existential one." },
      { t: "Latency at that corpus size", why: "Real, and solvable with the right index and store." }
    ]
  },
  {
    type: "tf",
    topic: "Positioning",
    q: "You should present your capstone as production experience, since it's deployed and monitored.",
    answer: false,
    why: "It runs on synthetic data with no clinical validation. \"A deliberately production-shaped project — deployed, evaluated, monitored — but synthetic data and no clinical validation\" is a strong credible position. Implying real clinical use unravels under one follow-up."
  },
  {
    type: "multi",
    topic: "Behavioural stories",
    q: "Which stories should you have ready, and what do they test? (Select all that apply.)",
    options: [
      { t: "A time you said no — tests judgement and constructive pushback", correct: true, why: "Recommending a workflow over a multi-agent system, with the measured comparison, is ideal material." },
      { t: "Something that didn't work — tests honesty and learning", correct: true, why: "The reverted experiments from your run log, with numbers." },
      { t: "Disagreeing with a stakeholder — tests handling pressure", correct: true, why: "The autonomy-ladder conversation: reframing rather than refusing." },
      { t: "A hard trade-off — tests holding two things in tension", correct: true, why: "The cascade: −0.7 points for −66% cost, and why that was right here." },
      { t: "Your greatest technical achievement — tests confidence", why: "Not a standard behavioural probe, and it invites the least useful kind of answer." }
    ]
  },
  {
    type: "mc",
    topic: "STAR balance",
    q: "What's the most common failure in behavioural answers?",
    options: [
      { t: "Spending three minutes on context and thirty seconds on what you actually did", correct: true, why: "Aim for roughly 20% setup, 60% your actions and reasoning, 20% outcome. The interviewer is assessing you, not the situation." },
      { t: "Being too concise", why: "Rarely the problem." },
      { t: "Using specific numbers", why: "Numbers are a strength — use them in the outcome." },
      { t: "Mentioning a failure", why: "One of the strongest things you can do, if you show the learning." }
    ]
  },
  {
    type: "mc",
    topic: "Questions for them",
    q: "Which question best reveals whether this role is set up to succeed?",
    options: [
      { t: "\"What proportion of AI POCs here have reached production in the last two years, and why?\"", correct: true, why: "The honest answer is usually low. How they discuss it tells you whether they understand the causes and whether the role has support — and it's exactly the metric the posting names." },
      { t: "\"What's the tech stack?\"", why: "Useful logistics, tells you nothing about whether work ships." },
      { t: "\"Is there a training budget?\"", why: "Fine to ask, but not diagnostic." },
      { t: "\"How large is the team?\"", why: "Context, not insight." }
    ]
  },
  {
    type: "short",
    topic: "The two-minute summary",
    q: "Give your two-minute project summary. What must it contain?",
    model: "The problem and the baseline first, not the technology — nurses spending 22 minutes per prior-auth case with 8 of it locating six data points, and reviewer agreement at 94% so perfect accuracy was never the bar. Then what I built in one sentence: a retrieval-based assistant that answers from clinical guidelines with citations to the exact source passage, and drafts follow-up notes a nurse approves. Then the numbers, because they're what distinguishes this from a tutorial: recall@5 from 71% to 89% with hybrid search and re-ranking, faithfulness 0.87 to 0.94, cost per thousand queries from $62 to $9.80. Then the weakest number volunteered — negation cases at 61% — and what I did about it. Then the deliberate limitation: suggest-only, permanently, because no model should approve or deny care. And close with what I'd do next: the 11.8% gap for non-English queries. Two minutes, and every claim has a number or an artefact behind it.",
    rubric: [
      "Opens with the problem and human baseline, not the technology",
      "Includes before/after numbers",
      "Volunteers the weakest metric unprompted",
      "States the autonomy ceiling as a deliberate choice",
      "Ends with a specific next step, not a summary"
    ]
  },
  {
    type: "mc",
    topic: "Honest weakness",
    q: "What makes a good answer to \"what's your biggest weakness in this area?\"",
    options: [
      { t: "Something real and specific that you're addressing — e.g. not having operated a system under sustained real load with real consequences", correct: true, why: "Specific, true, not disqualifying, and it names what you'd want from the role. Non-answers like 'I care too much' are worse than saying nothing." },
      { t: "A strength disguised as a weakness", why: "Transparent, and it wastes a question where honesty scores well." },
      { t: "Something completely irrelevant to the role", why: "Reads as evasion." },
      { t: "Claiming you don't have significant weaknesses in this area", why: "Nobody believes it, and it costs credibility for the rest of the interview." }
    ]
  }
]);
