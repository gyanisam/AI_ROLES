QUIZ.register("s86", [
{type:"mc",topic:"when to use",q:"A workflow needs data from an internal system that exposes a documented REST API. The team proposes a computer-use agent that 'uses the tool like a human'. Best response?",
 options:[
 {t:"Use the API — a typed request beats multiple screenshots, model calls and mis-click risk for the same operation.",correct:true,why:"If an API exists, the API wins. Computer-use is the fallback for surfaces with no API, not the default. Then ask whether any part of the workflow genuinely lacks an API — that's where screen control might belong."},
 {t:"Use computer-use — it's more general and future-proof.",why:"Generality is exactly what you pay for in cost, latency and reliability. Paying it when a typed API exists buys nothing."},
 {t:"Use computer-use so the automation survives API changes.",why:"UIs change more often than versioned APIs, and a UI change breaks a pixel agent more thoroughly than an API change breaks a client."},
 {t:"Run both and compare.",why:"There is no open question to settle — the trade-off is structural. Save the eval budget for decisions that need it."}]},
{type:"mc",topic:"the loop",q:"In the computer-use loop, what is the model's only channel for confirming that a click actually worked?",
 options:[
 {t:"The next observation — a fresh screenshot (or tree read) showing the expected new state.",correct:true,why:"Actions return no success signal; click(x,y) 'succeeds' even if the button moved. 'Action emitted' and 'action succeeded' are different facts, and only the screen can attest to the second."},
 {t:"The OS returns a success code for each click.",why:"The OS confirms the event was injected, not that it hit the intended control or had the intended effect."},
 {t:"The model's own confidence in the action.",why:"Confidence is not evidence. The screenshot may have been stale when the coordinates were computed."},
 {t:"Browser console logs.",why:"Sometimes useful for web debugging, but not the general mechanism — and desktop apps have no console."}]},
{type:"mc",topic:"action spaces",q:"Why do browser agents built on the DOM/accessibility tree usually beat raw-pixel agents on the web?",
 options:[
 {t:"The browser already knows each element's role, name, state and location — using the tree removes the visual grounding step and most of the image-token cost.",correct:true,why:"Asking a vision model to rediscover from pixels what the browser can state exactly adds an error source and an image bill for nothing. The tree also gives a clean read-back channel for verification."},
 {t:"The tree sees content that screenshots can't.",why:"Backwards — screenshots see everything visual; the tree misses canvas content, images of text and semantically broken pages. That's why pixels remain the fallback."},
 {t:"Tree-based actions don't need verification.",why:"Element handles remove mis-click grounding errors, but pages still fail to submit, validate, or load — verification stays."},
 {t:"Pixel agents can't type text.",why:"They can (keyboard actions are part of the action space); the difference is precision and cost of targeting, not capability."}]},
{type:"multi",topic:"reliability",q:"Which practices belong in a well-engineered computer-use loop? Select all that apply.",
 options:[
 {t:"Re-observe after every consequential action and check the screen shows the expected result",correct:true,why:"The single highest-leverage habit: success is a property of the screen, not of the action having been sent."},
 {t:"A retry budget per sub-goal, after which the agent re-plans instead of repeating the action",correct:true,why:"Two misses on the same click means the approach is wrong. Unbudgeted retries burn money hammering a button that moved."},
 {t:"A running text checkpoint of the plan (done so far / next), separate from screenshots",correct:true,why:"Old screenshots get pruned from context; the text plan is what lets the agent recover after a re-plan instead of starting over."},
 {t:"Keeping every screenshot of the trajectory in context so nothing is forgotten",why:"That explodes the token bill quadratically and confuses the model with stale states. Prune to the last one or two images; keep memory in text."}]},
{type:"mc",topic:"drift",q:"An agent computes click coordinates from a screenshot, but a toast notification appears before the click lands, shifting the layout. What is this failure called and what mitigates it?",
 options:[
 {t:"Drift between screenshot and reality — mitigate with settle-waits, re-screenshotting just before high-stakes clicks, and preferring keyboard or element-handle actions to positional clicks.",correct:true,why:"The screenshot is a snapshot of a live UI; the world can change between observe and act. The mitigations all shrink the window or remove the positional dependence."},
 {t:"Hallucination — mitigate with a better system prompt.",why:"Nothing was hallucinated; the observation was correct when taken. The world moved. Prompts don't stop toasts."},
 {t:"Injection — mitigate with a domain allowlist.",why:"No adversarial instruction is involved; this is a timing/staleness problem, not a trust problem."},
 {t:"Rate limiting — mitigate by slowing all actions down uniformly.",why:"Blanket slowness raises latency everywhere; targeted settle-and-reverify addresses the actual race."}]},
{type:"mc",topic:"safety",q:"Why is prompt injection considered THE defining attack on computer-use agents?",
 options:[
 {t:"The agent's job is reading arbitrary screens, everything it sees enters its context, and its actions — click, type, navigate — are general-purpose, so one planted sentence on a page can redirect real capability.",correct:true,why:"Unlike a narrow tool result, screen content is unbounded third-party text feeding an agent with broad hands. That combination is why the rule 'screen text is data, never instructions' must be backed by executor-level enforcement."},
 {t:"Because computer-use models are less aligned than chat models.",why:"Same models. The exposure comes from the input surface and action generality, not from a weaker model."},
 {t:"Because screenshots can contain malware that infects the agent.",why:"Images don't execute in the model. The risk is the model obeying instructions embedded in what it reads."},
 {t:"It isn't — injection is only a theoretical concern for these agents.",why:"It is demonstrated, practical, and the reason vendors ship computer-use with sandboxing and confirmation guidance."}]},
{type:"multi",topic:"safety",q:"Your defence against on-screen injection should include which executor-level controls? Select all that apply.",
 options:[
 {t:"A sandboxed environment with no real credentials or user files",correct:true,why:"Blast radius is a design input. An agent that holds nothing valuable can't leak it, however persuasive the page."},
 {t:"Domain allowlists on navigation",correct:true,why:"An injected 'go to evil.example' fails at the executor even if the model complies — the refusal doesn't depend on the model resisting."},
 {t:"Confirmation gates on irreversible actions: submit, send, pay, delete, download",correct:true,why:"The Stage 63 read/write/irreversible discipline, applied to a world where most interesting actions are writes. The human sees the actual screen before the action fires."},
 {t:"A system-prompt instruction to ignore on-screen commands, as the sole control",why:"Worth having as one layer, but not as the sole control — the model can be persuaded, so a prompt-only defence is no defence. Enforcement must live in the executor."},
 {t:"Persisting every screenshot and action for incident review",correct:true,why:"'What did the agent see when it did that?' is the first incident question; without the log it's unanswerable."}]},
{type:"tf",topic:"evaluation",q:"Computer-use benchmarks like OSWorld and WebArena score success by having a model read the transcript and judge whether the agent seemed to complete the task.",answer:false,
 why:"They check the environment's end state programmatically — files, DOM, database — against the goal. State-graded success is the standard precisely because transcripts can look right while the world is wrong; your own eval suite should grade the same way."},
{type:"mc",topic:"evaluation",q:"Two agents both hit 80% task success. Agent A averages 14 steps per success; Agent B averages 55. Why prefer A even though 'success' is equal?",
 options:[
 {t:"Action efficiency drives cost and latency roughly linearly, and every extra step is additional surface for mis-clicks and injection — steps-per-success is a first-class metric, not a tiebreaker.",correct:true,why:"A flailing success still pays for every screenshot and model call and exposes the agent to more screens. Track steps-per-success alongside success rate."},
 {t:"B's successes don't count as real successes.",why:"They count — the environment reached the goal state. They're just expensive and risky successes."},
 {t:"A is preferable only if latency matters.",why:"Cost and exposure scale with steps even in batch settings where latency is tolerable."},
 {t:"There is no basis to prefer either.",why:"Equal success rate at 4× the steps is a material difference in cost, latency and attack surface."}]},
{type:"tf",topic:"cost",q:"Because screenshots are just tool results, a computer-use agent's cost per step is about the same as a text-tool agent's.",answer:false,
 why:"A single 1280×800 screenshot is roughly 1,100–1,600 image tokens, sent at least once per step — and re-sent with history unless pruned. Observation alone on a 30-step task runs tens of thousands of image tokens; screenshot pruning and prompt caching are what make the loop affordable."},
{type:"mc",topic:"capability limits",q:"What is the honest current capability summary for computer-use agents on realistic task suites?",
 options:[
 {t:"Well below human success rates (humans ~70–75% on the same suites), improving fast, reliable enough for supervised or background work but not unattended critical paths.",correct:true,why:"Design for today's measured numbers, not the roadmap. The compounding math makes chained unattended tasks worse still: 90% per task is ~35% over ten tasks."},
 {t:"At or above human level on most desktop tasks.",why:"Not on honest suites. Demos are rehearsed; benchmarks with programmatic checks show a persistent human gap."},
 {t:"Effectively unusable for anything.",why:"Overcorrection — gated, sandboxed, escalation-tolerant automation ships today and delivers value."},
 {t:"Stable — the numbers haven't moved in years.",why:"The opposite: success rates on public suites have multiplied within single years, which is why the build/wait decision needs a revisit date."}]},
{type:"short",topic:"judgement",q:"A stakeholder wants an autonomous browser agent that fills and submits supplier onboarding forms on third-party portals (no APIs available). Sketch your design response using this stage's frameworks.",
 model:"First, scope honestly: no APIs, third-party UIs — this is inside the legitimate computer-use band, so don't refuse; design it. Action space: browser agent on the DOM/accessibility tree with screenshot fallback, not raw pixels. Reliability: verify after every action against the tree, retry budget per field/sub-goal with re-plan, settle-waits for slow portals, text checkpoint of progress per form. Safety: portals are third-party pages, so treat all page text as untrusted — sandboxed browser profile, per-portal domain allowlist, and a hard executor gate on the actual submission: the human confirms each submit from the real screen (form submission is irreversible-class). No stored payment or credential entry by the agent. Evaluation before rollout: a suite of mock portal tasks with programmatic end-state checks, steps-per-success against a human reference, and planted-injection pages that the agent must surface, not obey. Ship as human-gated background automation with per-task cost and step budgets and full screenshot/action logging; revisit autonomy after clean eval history.",
 rubric:["Accepts the use case as legitimate (no API) rather than refusing, and chooses tree-based browser control over raw pixels","Includes per-action verification and retry-budget/re-plan reliability engineering","Treats page content as untrusted with executor-level controls, including a human gate on submission","Proposes evaluation with programmatic end-state checks and injection traps before granting autonomy"]}
]);
