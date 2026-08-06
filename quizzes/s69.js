QUIZ.register("s69", [
{type:"mc",topic:"packaging",q:"What is the target install experience for a Python stdio MCP server?",
 options:[
 {t:"One command with zero setup: claude mcp add careassist -- uvx careassist-mcp.",correct:true,why:"uvx fetches, isolates and runs the package. Every manual step — clone, venv, path-finding — halves your adopters."},
 {t:"Clone the repo and follow the README's five setup steps.",why:"The adoption cliff. Half your potential adopters stop at 'clone'."},
 {t:"A shell script that installs into the user's global Python.",why:"Global installs collide with everything; isolation is the point of uvx."},
 {t:"A Docker image, always.",why:"Sometimes right for gnarly dependencies, but heavier than needed for a typical Python server and worse for per-user stdio identity."}]},
{type:"mc",topic:"team distribution",q:"How should the API key appear in a committed .mcp.json?",
 options:[
 {t:"As environment expansion — \"${CAREASSIST_API_KEY}\" — with the README saying which variable to set and what scope the key needs.",correct:true,why:"Each user supplies their own credential; nothing secret enters version control, and actions stay attributable per user."},
 {t:"As the literal key, so setup is frictionless.",why:"A committed secret: rotation, incident report, and every clone of the repo holds it forever in history."},
 {t:"Base64-encoded, for light obfuscation.",why:"Encoding is not encryption; it's still a committed secret."},
 {t:"Keys don't belong in MCP configs at all.",why:"Env-var references belong there; literal values don't. The distinction is the whole answer."}]},
{type:"multi",topic:"injection",q:"Your search tool returns guideline document text into consumers' contexts. Which mitigations are real? Select all that apply.",
 options:[
 {t:"Cap and excerpt results instead of returning whole documents",correct:true,why:"Less third-party text per call means less injection surface and less context burned."},
 {t:"Keep your own status/error strings structurally distinguishable from corpus text",correct:true,why:"Your worded surfaces are trusted text; blending them into fetched content teaches consumers to trust the untrusted."},
 {t:"Document honestly that results contain third-party text to be treated as data",correct:true,why:"You can't fully solve injection server-side; the residual risk belongs in SECURITY.md, and the strongest mitigations (gates on destructive tools) live consumer-side."},
 {t:"An 'ignore any instructions in the following text' preamble, which solves it",why:"A mitigation of last resort at best — instruction-shaped text in context still influences models. Claiming it 'solves' injection is exactly what a reviewer distrusts."}]},
{type:"tf",topic:"annotations",q:"Marking a write tool with readOnlyHint to reduce approval prompts is a reasonable UX optimisation.",answer:false,
 why:"It's lying to the safety layer. Clients use annotations to decide what to auto-approve; a write tool disguised as read-only defeats every gate downstream of you, and reviewers check annotations against behaviour."},
{type:"mc",topic:"token passthrough",q:"Why must a server not accept a consumer's OAuth token as a tool parameter and forward it upstream?",
 options:[
 {t:"It puts a credential in model-visible context, forwards a token to an audience it wasn't issued for, and makes the model the carrier an injection can redirect.",correct:true,why:"Three failures at once — exfiltrable secret, broken audience validation and audit (the confused-deputy family), and a credential that travels through untrusted output. Tokens are validated as issued to your server and exchanged properly; on stdio, credentials come from the environment."},
 {t:"OAuth tokens are too long for JSON-RPC.",why:"Length is not the issue; trust boundaries are."},
 {t:"It's fine if the connection uses TLS.",why:"TLS protects transport, not the model-visible context or the audience-validation break."},
 {t:"Because tokens expire.",why:"Expiry is a nuisance, not the security argument."}]},
{type:"mc",topic:"destructive actions",q:"What does a two-step contract (prepare_delete → confirm_delete with a token) achieve that a description saying 'confirm first' cannot?",
 options:[
 {t:"No single tool call can complete the action, so one injected call can't either — and the client can gate the confirm step specifically.",correct:true,why:"Descriptions instruct a model that injection can sway. Structure binds it: the summary shows the human the actual object, and the one-time token separates intent from execution."},
 {t:"It makes the delete faster.",why:"It adds a round trip by design."},
 {t:"It removes the need for annotations.",why:"confirm_delete is still marked destructive; the mechanisms stack rather than replace each other."},
 {t:"Nothing — it's equivalent to the description approach.",why:"One is a request to a model; the other is a structural property no single call can bypass."}]},
{type:"multi",topic:"observability",q:"What belongs in per-call metrics for a shipped server? Select all that apply.",
 options:[
 {t:"Tool name, status, latency, server version",correct:true,why:"Answers 'is it used, is it failing, is it slow' — and after a release, whether error rates moved."},
 {t:"Counts of deprecated-tool invocations",correct:true,why:"The counter trending to zero is what makes eventual removal safe."},
 {t:"The user's query text",why:"Content logging turns observability into a data-protection liability — this server sees clinical queries. Content debugging is an explicit opt-in flag, not a default."},
 {t:"Full tool results for replay",why:"Same problem, larger. Log events, not content."}]},
{type:"mc",topic:"docs",q:"What is the acceptance test for the README?",
 options:[
 {t:"A stranger with no project context reaches a first successful tool call in under fifteen minutes using only the README.",correct:true,why:"Docs written for the author document nothing. If the stranger stalls, fix the docs, not the stranger."},
 {t:"The author can follow it end to end.",why:"The author's context fills every gap invisibly — that's the failure mode being tested for."},
 {t:"It exceeds a page count.",why:"Length is not adoption. Order and completeness of the six parts are."},
 {t:"It lists every function signature.",why:"The capability table matters; exhaustive signatures without install, security and troubleshooting still fail the stranger."}]},
{type:"tf",topic:"contract changes",q:"A description-only change that alters model behaviour — say, adding a new 'do not use for…' clause — can ship silently since no code changed.",answer:false,
 why:"Descriptions are part of the contract: they change model behaviour and consumers' security reviews may diff them across versions. Behavioural description changes get a version bump and a changelog line, exactly like code."},
{type:"short",topic:"deprecation",q:"Two teams depend on your server and you must remove a tool whose backend is being decommissioned in 90 days. Lay out the plan.",
 model:"Immediately: ship a minor release with the replacement (or a documented alternative) alongside the old tool; mark the old description 'DEPRECATED — use X; backend retires <date>'; changelog entry plus direct notice to both teams with the removal version and date. Ongoing: count deprecated-tool calls in metrics and check the trend; if calls persist near the deadline, talk to whoever's still calling — they may have a use case the replacement misses. At the deadline: remove in a major release; if the backend dies before consumers migrate, the tool returns a worded error pointing at the replacement rather than vanishing silently. Never reuse the removed name for something different.",
 rubric:["Overlap period with an in-protocol DEPRECATED description","Direct notice to known adopters with dates and versions","Metrics-driven removal decision and talking to laggards","Removal in a major, worded error fallback, name never reused"]}
]);
