QUIZ.register("s68", [
{type:"mc",topic:"logging",q:"Your stdio server works when run by hand but the client reports a JSON-RPC parse error. Most likely cause?",
 options:[
 {t:"Something in the process — your code or a dependency — wrote to stdout.",correct:true,why:"stdout is the protocol channel; one banner or print() corrupts the stream. Running by hand hides it because your eyes don't parse JSON-RPC. Verify with: python -c \"import server\" > /tmp/out — the file must be empty."},
 {t:"The client is on an older protocol version.",why:"Possible but rare; stdout pollution is by far the most common cause of exactly this symptom."},
 {t:"The tool docstrings are too long.",why:"Long descriptions cost context, not protocol validity."},
 {t:"stderr logging is misconfigured.",why:"stderr is free — nothing you write there can corrupt the message stream."}]},
{type:"mc",topic:"error surfaces",q:"The retrieval backend times out. What should the search tool return?",
 options:[
 {t:"A short worded result: what failed and what to do — e.g. 'Error: guideline service unavailable. Try again shortly; do not answer from memory.'",correct:true,why:"A tool error is a message to a model that must decide its next move. Name the failure, prescribe the action, leak nothing."},
 {t:"The full stack trace, for debuggability.",why:"Wastes context, leaks internals, and gives the model nothing actionable. Stack traces go to stderr logs."},
 {t:"An empty string, so the model moves on.",why:"Silent emptiness reads as 'nothing exists' — the model answers from memory, which is the exact failure you're guarding against."},
 {t:"A retry loop inside the tool until the backend responds.",why:"Hides latency and can hang the session; a bounded retry may be fine, but the surface still needs words when it gives up."}]},
{type:"multi",topic:"testing layers",q:"Which failures can ONLY the model-in-the-loop integration layer reveal? Select all that apply.",
 options:[
 {t:"The model answers from memory instead of selecting your tool",correct:true,why:"Selection is driven by names and descriptions in a live context — no unit test or Inspector call exercises it."},
 {t:"The model persistently formats an argument wrong",correct:true,why:"A description bug, visible only by reading real transcripts. Fix the contract, not the prompt."},
 {t:"A Literal type failing to become an enum in the schema",why:"The in-memory protocol test or the Inspector shows the generated schema directly — no model needed."},
 {t:"A missing env var crashing startup",why:"The Inspector run or a plain launch catches that instantly."}]},
{type:"tf",topic:"contract tests",q:"Asserting on the text of a tool's docstring in a unit test is over-testing.",answer:false,
 why:"The description is behaviour: the model's handling of empty results is keyed to promises like 'no relevant guidance found'. A docstring 'tidy-up' that drops the promise is a behavioural regression with no code change — the exact-line assertion is the tripwire."},
{type:"mc",topic:"inspector",q:"What does the MCP Inspector's schema view show you that reading your source can't?",
 options:[
 {t:"The JSON Schema the SDK actually generated — what models will really receive.",correct:true,why:"Docstrings and type hints can fail to survive derivation (indentation issues, unsupported types). The generated artefact is the contract; review it, not your intentions."},
 {t:"How a model would rank your tool against others.",why:"The Inspector has no model — that's precisely why it isolates protocol issues from behaviour issues."},
 {t:"Your server's memory usage.",why:"Not what it's for."},
 {t:"Whether your descriptions are well written.",why:"It shows you the text, but judging it is on you — and ultimately on transcripts."}]},
{type:"mc",topic:"expected failures",q:"When should a tool raise an exception versus return a worded error string?",
 options:[
 {t:"Exceptions for genuine bugs; worded results for expected failures, so you control exactly what the model reads.",correct:true,why:"A raised exception becomes whatever the client renders. A deliberate string is a designed surface: what failed, what to do next."},
 {t:"Always raise — exceptions are cleaner.",why:"Clean for the author; the model gets whatever the client makes of it, which is rarely actionable."},
 {t:"Always return strings, even for bugs.",why:"Swallowing genuine bugs into polite strings hides them from your logs and tests."},
 {t:"It makes no difference to the model.",why:"It's the difference between a designed message and an accident of client rendering."}]},
{type:"multi",topic:"write tools",q:"The design doc marks flag_guideline_outdated as a side-effecting tool. What belongs in its implementation and description? Select all that apply.",
 options:[
 {t:"The description states the side effect and instructs the model to confirm with the user first",correct:true,why:"The model-facing half of the confirmation pattern — the model won't volunteer confirmation the description doesn't demand."},
 {t:"An enum (Literal) for severity so it can't be misspelled",correct:true,why:"Closed value sets become schema enums; invalid values become structurally impossible."},
 {t:"A result that states the side-effect outcome explicitly, including on failure ('No ticket was created')",correct:true,why:"For a write tool the model must know whether anything happened — ambiguity invites assumed success or blind retries."},
 {t:"Silent success (empty return) to save tokens",why:"Saves a few tokens and loses the one thing that matters: confirmation that the write happened."}]},
{type:"mc",topic:"versioning",q:"Which change can ship as a minor (non-breaking) version?",
 options:[
 {t:"Adding a new optional parameter with a default.",correct:true,why:"Purely additive — every existing call pattern still works unchanged."},
 {t:"Renaming a parameter from query to q.",why:"Every existing caller breaks. Rename = remove + add = major."},
 {t:"Changing the empty-result string from 'no relevant guidance found' to 'No results.'",why:"A silent behavioural break: descriptions and consumer habits are keyed to the promised string."},
 {t:"Making an optional parameter required.",why:"Existing calls that omit it become invalid — breaking by definition."}]},
{type:"tf",topic:"in-memory tests",q:"The in-memory client-session test proves the server will work when launched by a real client.",answer:false,
 why:"It exercises the SDK's protocol layer — schema generation, serialisation — but not your process environment: stdout pollution, missing env vars and packaging issues are invisible to it. That's why the Inspector run and a real claude mcp add are separate layers."},
{type:"short",topic:"debugging",q:"In Claude Code sessions, the model calls search_guidelines with queries like 'NG28' (a bare id) and gets poor results. Your unit tests pass. What's the fix, and why isn't it a code fix?",
 model:"It's a contract bug, not a logic bug: the description's example ('metformin renal dosing') doesn't cover the id-shaped usage users actually trigger, so the model passes ids into a topic-search tool. Options: broaden the description with an explicit example of both usages and guidance ('for a specific guideline id, fetch careassist://guideline/{id} instead of searching'), or handle id-shaped queries in the tool and say so in the docstring. Then update the protocol test to pin the new description lines and re-run the integration scenarios. Unit tests passed because the code did exactly what it promised — the promise was wrong, and promises are fixed in the contract.",
 rubric:["Identifies it as a description/contract issue rather than code","Proposes pointing id lookups at the resource or documenting both usages","Mentions updating the pinned description test","Explains why unit tests couldn't catch it"]}
]);
