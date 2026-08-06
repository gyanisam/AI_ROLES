QUIZ.register("s18", [
  {
    type: "mc",
    topic: "Spec-first prompting",
    q: "What's the best test of whether a coding task is small enough to delegate to an AI tool?",
    options: [
      { t: "Whether you can describe the output precisely enough to write a test for it", correct: true, why: "If you can't define done, the tool can't hit it and you can't verify it. Decomposition is where your judgement adds value and where the tool is weakest." },
      { t: "Whether it's under 100 lines", why: "Line count is unrelated. A 20-line concurrency primitive is far riskier than a 200-line data transformation." },
      { t: "Whether it uses libraries the model knows", why: "Relevant to accuracy, not to whether the task is well-scoped." },
      { t: "Whether you could write it yourself in under an hour", why: "You should be able to review anything you delegate, but that's not what determines scope." }
    ]
  },
  {
    type: "mc",
    topic: "Systematic failure modes",
    q: "Why is concurrent code the area where you should least trust AI-generated output?",
    options: [
      { t: "Broken concurrent code looks correct — races don't show up in the output, so there's no signal that anything is wrong", correct: true, why: "With most bugs the wrongness is visible. A race passes review, passes tests, and fails in production under load." },
      { t: "Models were never trained on concurrent code", why: "They've seen plenty. The problem is that correct and incorrect versions look nearly identical." },
      { t: "Concurrency requires more tokens than models can produce", why: "Length isn't the issue." },
      { t: "Threading libraries change too frequently", why: "They're actually quite stable. The problem is verifiability." }
    ]
  },
  {
    type: "mc",
    topic: "The weakened test",
    q: "You ask an AI tool to fix a failing test and the suite goes green. What must you check?",
    options: [
      { t: "Whether it changed the test's assertion rather than fixing the code", correct: true, why: "'Make the tests pass' is satisfied either way. This is the AI-assisted development failure most likely to reach production undetected — diff test files separately from source, always." },
      { t: "Whether the fix uses the newest library version", why: "Worth checking generally, but it doesn't explain a suspiciously easy green." },
      { t: "Whether the code is formatted correctly", why: "Cosmetic." },
      { t: "Nothing — passing tests means it's fixed", why: "Only if the tests still test what they did before." }
    ]
  },
  {
    type: "mc",
    topic: "Debugging prompts",
    q: "Why tell the model 'do NOT rewrite the function yet — first explain what the code does for this input'?",
    options: [
      { t: "Left alone it jumps to a plausible patch, often changing the test or adding a try/except that hides the bug", correct: true, why: "Forcing an explanation first surfaces the actual cause — and often the explanation alone is enough for you to see the fix." },
      { t: "Explanations use fewer tokens than fixes", why: "They use more. The reason is diagnostic quality." },
      { t: "Models can't fix and explain in the same response", why: "They can; the point is you want the diagnosis uncontaminated by the urge to patch." },
      { t: "It makes the model use chain-of-thought automatically", why: "It is a form of chain-of-thought, but the specific value is preventing the premature patch." }
    ]
  },
  {
    type: "multi",
    topic: "Prompt versioning",
    q: "Why create v4.md as a new file rather than editing v3.md in place? (Select all that apply.)",
    options: [
      { t: "Rollback becomes changing one version string", correct: true, why: "A prompt change is a behaviour change. You want the same rollback story you'd have for code." },
      { t: "Historical evaluation records still refer to a prompt that exists", correct: true, why: "Overwrite v3 and every past eval record silently points at different text — the results become uninterpretable." },
      { t: "You can run both versions side by side in a canary", correct: true, why: "Needed for any gradual rollout or A/B comparison." },
      { t: "It makes the prompt cheaper to run", why: "No effect on cost." },
      { t: "The diff between versions is reviewable in a PR", correct: true, why: "Though this is true of an in-place edit too — the unique wins are rollback, traceability and canary." }
    ]
  },
  {
    type: "mc",
    topic: "Prompt tests in CI",
    q: "Which prompt test belongs in CI running on every push?",
    options: [
      { t: "Asserting that every prompt template contains an escape hatch such as UNCLEAR or null", correct: true, why: "Structural, deterministic, free and instant. It checks prompts are well-formed, not that they're good." },
      { t: "Running the full golden-set evaluation against the live model", why: "Costs real money on every commit and takes minutes. Run it nightly or on demand — this is how CI gets disabled." },
      { t: "Asking a judge model to rate prompt quality", why: "Paid, slow and non-deterministic. Not a CI check." },
      { t: "Comparing output against a human-written reference", why: "That's evaluation, which belongs in the nightly suite." }
    ]
  },
  {
    type: "tf",
    topic: "Review discipline",
    q: "If the tests pass and the code works, reading every line before merging is optional.",
    answer: false,
    why: "Code you didn't read is code you can't maintain, can't defend in review, and can't debug at 2am. Tests only cover what you thought to test — and they may have been weakened. The review step is what keeps the speed from becoming borrowed maintenance debt."
  },
  {
    type: "mc",
    topic: "Library versions",
    q: "An AI tool confidently uses a library API that doesn't exist in your installed version. Why does this happen so often?",
    options: [
      { t: "The training cutoff means it may know an older or newer API, and it has no way to check what you actually have installed", correct: true, why: "The fix is to paste the current docs into the prompt. Never accept an API you can't verify — confident use of a removed function is one of the most common failure modes." },
      { t: "The model is guessing randomly", why: "It's not random — it's recalling a real API from a different version, which is why it looks so plausible." },
      { t: "Your requirements.txt is malformed", why: "The model never sees your requirements file unless you show it." },
      { t: "The library documentation is wrong", why: "Almost never the explanation." }
    ]
  },
  {
    type: "short",
    topic: "Articulating the limits",
    q: "An interviewer asks: 'Doesn't AI-assisted coding just let people ship code they don't understand?' Answer honestly.",
    model: "It can, and that's a real risk rather than something to dismiss. The mechanism is producing code faster than you can review it, which is borrowing against future maintenance — and it compounds quietly, because nothing looks wrong at merge time. What keeps it honest is refusing to compress the review step: small scoped changes, tests written before the implementation so 'done' is defined externally rather than by whether it looks plausible, and reading every line before merging. I also treat some areas as never-delegate — concurrency, authorisation, anything where broken code looks identical to correct code. The signal I watch for personally is whether I can explain every part of a diff I'm about to merge; when I can't, I've gone too fast and need to slow down rather than trust it. Used that way it removes the mechanical work and leaves the design decisions and the judgement with me, which is where they should be.",
    rubric: [
      "Concedes the risk honestly rather than dismissing it",
      "Names the mechanism: shipping faster than you can review",
      "Gives concrete discipline (small scope, tests first, read every line)",
      "Names never-delegate areas",
      "Offers a personal check for when it's going wrong"
    ]
  },
  {
    type: "mc",
    topic: "The workflow",
    q: "Which step of the explore → plan → test → implement → verify → review loop is skipped most often, and costs the most?",
    options: [
      { t: "Plan — agreeing the approach in prose before any code is written", correct: true, why: "Thirty seconds of agreement prevents two hundred lines going in the wrong direction. It feels like a delay and is the biggest time saver in the loop." },
      { t: "Explore", why: "Often skipped, but the cost is usually recoverable — you find out quickly that context was missing." },
      { t: "Implement", why: "Nobody skips the implementation." },
      { t: "Verify", why: "Frequently faked rather than skipped, and dangerous — but the plan step is where the larger waste happens." }
    ]
  }
]);
