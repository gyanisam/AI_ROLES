QUIZ.register("s40", [
  {
    type: "mc",
    topic: "Portfolio signals",
    q: "What most strongly signals a project is real work rather than a tutorial?",
    options: [
      { t: "Numbers with a before and after — \"recall@5 went 71% → 89% via hybrid search and re-ranking, for 210ms and no extra API cost\"", correct: true, why: "Cannot be faked by someone who followed a tutorial. It's evidence of measurement, iteration and judgement in one sentence." },
      { t: "A long feature list in the README", why: "Features are visible in the demo. A list of them signals nothing about rigour." },
      { t: "Using the newest frameworks", why: "Often the reverse — it reads as following whatever was trending." },
      { t: "Lots of screenshots", why: "Screenshots show it ran once." }
    ]
  },
  {
    type: "mc",
    topic: "Demo structure",
    q: "Which thirty seconds of a three-minute demo does the most work?",
    options: [
      { t: "The deliberate failure — showing the system decline to answer, and explaining why that's correct", correct: true, why: "Almost every portfolio demo shows only successes. Demonstrating you know the limits is what makes people believe you about the capabilities." },
      { t: "The opening problem statement", why: "Necessary context, but not the differentiator." },
      { t: "The architecture diagram walkthrough", why: "Better suited to the live technical discussion." },
      { t: "The closing summary", why: "Useful, unremarkable." }
    ]
  },
  {
    type: "mc",
    topic: "The safety question",
    q: "An interviewer asks whether your healthcare project could be used with real patients. What's the right answer?",
    options: [
      { t: "A clear no, with the specific reasons — synthetic data, no clinical validation, no regulatory assessment — followed by what would be required", correct: true, why: "Overclaiming here is disqualifying in healthcare. Understating it while showing you know exactly what the gap is demonstrates the judgement the role needs." },
      { t: "Yes, with minor adjustments", why: "The gap is clinical validation and governance, not adjustments." },
      { t: "That's a question for the compliance team", why: "Deflecting a question you should be able to answer." },
      { t: "Probably, since the evaluation scores are good", why: "Evaluation against guideline documents is not clinical validation." }
    ]
  },
  {
    type: "multi",
    topic: "Finalization",
    q: "Which items are most often skipped and most regretted? (Select all that apply.)",
    options: [
      { t: "A hard spend cap on the public demo", correct: true, why: "A URL on a CV eventually meets a scraper or a curious visitor. A few dollars a day prevents a four-figure story." },
      { t: "Running gitleaks over the full git history, not just the current tree", correct: true, why: "A key in commit 40 is still a key. Do this before the repo goes public." },
      { t: "Committing the evaluation results so they're visible without running anything", correct: true, why: "Removes all friction in front of your best evidence." },
      { t: "Testing that it starts sensibly with no API key configured", correct: true, why: "An interviewer cloning it without a key should see an explanation, not a stack trace." },
      { t: "Adding more features before showing it", why: "Scope creep at the finish line. Depth on what exists beats breadth." }
    ]
  },
  {
    type: "tf",
    topic: "Volunteering weaknesses",
    q: "You should avoid mentioning your project's weakest metric unless directly asked.",
    answer: false,
    why: "Volunteering it lands far better than being caught out, and it steers the conversation onto ground you've prepared. \"Negation cases run at 61% against 96% on common questions — here's why and what I did\" reads as rigour; the same fact extracted under questioning reads as concealment."
  },
  {
    type: "mc",
    topic: "README structure",
    q: "What belongs above the fold in a portfolio README?",
    options: [
      { t: "One-line description, live demo link, and the results table", correct: true, why: "The fastest possible proof this isn't a tutorial. An interviewer has about sixty seconds before deciding whether to keep reading." },
      { t: "The full architecture description", why: "Link to it; don't lead with it." },
      { t: "Installation instructions", why: "Important, but not the first thing that earns attention." },
      { t: "A list of technologies used", why: "Tells them nothing about whether it works." }
    ]
  },
  {
    type: "mc",
    topic: "Live walkthrough",
    q: "In a fifteen-minute technical walkthrough, what should the first two minutes cover?",
    options: [
      { t: "The problem and the baseline — 22 minutes per case, 94% reviewer agreement", correct: true, why: "It establishes that you started from a problem rather than a technology, and the human baseline pre-empts anyone expecting perfect accuracy." },
      { t: "The architecture diagram", why: "Comes later, once they care about how rather than why." },
      { t: "The technology stack", why: "The least differentiating thing you could open with." },
      { t: "A live demo of the happy path", why: "Comes next — but without the problem framing it's just a chatbot." }
    ]
  },
  {
    type: "mc",
    topic: "Deliberate limitations",
    q: "Why frame constraints as \"deliberate limitations\" rather than \"known issues\"?",
    options: [
      { t: "It reframes them as decisions you made rather than defects you didn't fix — and suggest-only really is a judgement call, not a shortfall", correct: true, why: "The word does real work. A permanent human-review ceiling in a clinical system is a design choice worth being explicit about." },
      { t: "It sounds more professional", why: "Tone isn't the point; accuracy about what kind of thing they are is." },
      { t: "It discourages people from reporting bugs", why: "Not a goal, and genuine bugs still belong in an issue tracker." },
      { t: "It's required by open-source conventions", why: "No such convention." }
    ]
  },
  {
    type: "short",
    topic: "The cold-read test",
    q: "Why give your repo to someone unfamiliar and ask them to get it running, and what do you do with the result?",
    model: "Because I can't see my own project cold any more — I know where everything is and which undocumented step I always do automatically. Someone unfamiliar hits every gap in about twenty minutes: the environment variable that isn't in the example file, the service that has to be running first, the assumption about which directory you're in. I'd watch without helping and write down every question they ask and every place they hesitate, because each one is a missing line of documentation rather than a failing on their part. Then I'd fix all of them and, ideally, repeat with a second person, since the first round tends to surface the blocking problems and the second the confusing ones. It's the same test as the five-minute README check from earlier in the course, and it's the highest-return twenty minutes available at this stage — an interviewer who can't run it in five minutes concludes it doesn't work, and they're not wrong to.",
    rubric: [
      "You can't see your own project cold",
      "Watch without helping; log every question and hesitation",
      "Each question is a missing documentation line",
      "Fix and ideally repeat with a second person",
      "Connects to the adoption gate: can I run it?"
    ]
  },
  {
    type: "mc",
    topic: "Demo length",
    q: "How long should the recorded demo video be?",
    options: [
      { t: "Two to three minutes, scripted, with subtitles", correct: true, why: "Nobody watches past three. Scripting keeps it tight, and subtitles matter because many people watch muted." },
      { t: "Ten to fifteen minutes, to cover everything properly", why: "It won't be watched, and depth belongs in the live walkthrough." },
      { t: "Thirty seconds, just the highlights", why: "Too short to include the problem framing and the failure segment." },
      { t: "As long as it takes to show every feature", why: "Feature tours are the least persuasive format available." }
    ]
  }
]);
