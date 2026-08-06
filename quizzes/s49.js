QUIZ.register("s49", [
{type:"mc",topic:"why MCP",q:"What is the core argument for MCP over writing integrations directly?",
 options:[
 {t:"It turns M applications × N systems into M + N — each side implements the protocol once.",correct:true,why:"The integration maths is the whole case. The fourth client you adopt then costs nothing to connect. Same argument as LSP for editors."},
 {t:"MCP servers are faster than direct API calls.",why:"There's an extra hop if anything. Speed isn't the claim."},
 {t:"It makes the model better at using tools.",why:"Tool quality still comes from your descriptions and design. MCP standardises transport and discovery."},
 {t:"It removes the need for authentication.",why:"Auth is still yours to handle, and connecting a server is a credential decision."}]},
{type:"mc",topic:"primitives",q:"You want to expose a database schema so the client can supply it as context. Which primitive?",
 options:[
 {t:"A resource — read-only, no side effects, and the client fetches it directly.",correct:true,why:"Resources are application-controlled. Making the model call a tool for something it will always want costs a turn and an approval prompt for nothing."},
 {t:"A tool, so the model can call get_schema().",why:"The most common design error. It works, and it wastes a model turn on every request that needs the schema."},
 {t:"A prompt.",why:"Prompts are user-invoked templates, usually surfaced as slash commands."},
 {t:"Any of them — they're interchangeable.",why:"They differ by who controls invocation, which is exactly what you're choosing between."}]},
{type:"multi",topic:"primitives",q:"Which statements about the three primitives are correct? Select all that apply.",
 options:[
 {t:"Tools are model-controlled and may have side effects",correct:true,why:"The model decides when to call them, which is why they carry the approval and authorisation burden."},
 {t:"Resources are application-controlled and read-only",correct:true,why:"The client decides how to fetch and use them — search, subset, or pass through whole."},
 {t:"Prompts are user-controlled and never auto-trigger",correct:true,why:"Explicit invocation only, which is why they typically appear as slash commands."},
 {t:"Resources are automatically loaded into every request",why:"The application decides. Nothing is automatic."}]},
{type:"tf",topic:"stdio",q:"Calling print() inside a stdio MCP server is harmless as long as the message is short.",answer:false,
 why:"stdout is the JSON-RPC channel. Any write to it corrupts the message stream and breaks the server, with an error that points nowhere near the cause. Use logging, which writes to stderr."},
{type:"mc",topic:"tool descriptions",q:"In the Python SDK, where does the tool description the model reads come from?",
 options:[
 {t:"The function's docstring — the SDK derives the tool definition from it and the type hints.",correct:true,why:"Which means the docstring isn't documentation, it's production prompt text. Everything about writing tool descriptions applies to it."},
 {t:"A separate JSON Schema file you maintain.",why:"You don't write the schema by hand; it's derived."},
 {t:"The function name only.",why:"The name is part of it, but the docstring carries the description."},
 {t:"A description= argument on the decorator.",why:"Not how the documented pattern works — the docstring is the source."}]},
{type:"mc",topic:"transports",q:"When is an HTTP MCP server the right choice over stdio?",
 options:[
 {t:"When it should be shared across a team with central credentials and auditable access.",correct:true,why:"One deployment instead of every developer running the code. The cost is that it's now a service: auth, TLS, rate limits, uptime."},
 {t:"When the server needs filesystem access.",why:"That argues for stdio, running locally as a subprocess."},
 {t:"When you want lower latency.",why:"A local subprocess is faster than a network call."},
 {t:"Always — stdio is deprecated.",why:"stdio is the right choice for local, per-developer tools and isn't going anywhere."}]},
{type:"multi",topic:"security",q:"Why is connecting a third-party MCP server a significant trust decision? Select all that apply.",
 options:[
 {t:"It runs with credentials you gave it and can act on real systems",correct:true,why:"Least privilege matters: a read-only token and one channel is a very different risk from admin on both."},
 {t:"Tool descriptions come from the server and land in the model's context",correct:true,why:"The subtle one. A compromised server can put instructions in a description, which is why authorisation is never inferred from what a tool says about itself."},
 {t:"A server that fetches external content is an injection path by construction",correct:true,why:"The fetched content enters a context that may drive tool calls, and it can change after you audited it."},
 {t:"MCP servers can modify the model's weights",why:"They cannot. They expose tools and data over a protocol."}]},
{type:"mc",topic:"scopes",q:"You add a server holding a personal API token and want it available only to you, in one project. Which scope?",
 options:[
 {t:"local — the default, stored in ~/.claude.json, not in the repo.",correct:true,why:"Exactly the case it exists for: credentials you don't want committed, scoped to one project."},
 {t:"project — committed in .mcp.json.",why:"That shares it with everyone via version control, along with the config referencing your token."},
 {t:"user — across all your projects.",why:"Right privacy, wrong breadth."},
 {t:"There is only one scope.",why:"There are three: local, project and user."}]},
{type:"tf",topic:"trust",q:"Committing a .mcp.json to a repository means the server starts automatically for anyone who clones it.",answer:false,
 why:"Claude Code requires the workspace to be trusted before honouring a checked-in approval; until then the server sits at pending approval. A repository cannot approve its own servers — that's a deliberate supply-chain control."},
{type:"short",topic:"tool design",q:"A colleague proposes one tool, careassist(action, payload), instead of three narrow ones. Give your argument against.",
 model:"It's clean for the author and worse for every consumer. The model has to infer valid action/payload combinations from prose instead of from a schema, so error rates rise. You can't permission or approve actions separately — reads and writes become one tool, which kills the approval gate. Failures are harder to attribute in traces. And tool selection is actually easier for a model with several narrow, specifically-described tools than one overloaded one, because each description can say precisely when to use it and when not to.",
 rubric:["Notes the schema/typing loss","Raises permissioning and approval granularity","Mentions traceability or debugging","Rebuts the assumption that fewer tools is simpler for the model"]}
]);
