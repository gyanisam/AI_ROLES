QUIZ.register("s67", [
{type:"mc",topic:"when to build",q:"What is the strongest single justification for wrapping a capability in an MCP server rather than a plain function?",
 options:[
 {t:"Multiple clients you don't control need the same capability.",correct:true,why:"Reuse across clients is the one thing the protocol layer buys. One consumer you also own is better served by a function — simpler, faster, easier to test."},
 {t:"MCP servers are more secure than functions.",why:"MCP adds no security by itself; auth and authorisation remain your design work either way."},
 {t:"The capability involves an external API.",why:"Functions call external APIs perfectly well. The question is who consumes the capability, not what it touches."},
 {t:"The team wants experience with the protocol.",why:"An honest motive, but it produces servers with one consumer and no adoption plan — the tell of a résumé project."}]},
{type:"mc",topic:"primitives",q:"Your server exposes a corpus manifest (sources, coverage dates) that every client wants at session start. Which primitive, and why?",
 options:[
 {t:"A resource — read-only, always wanted, so the client should fetch it without spending a model turn.",correct:true,why:"Resources are application-controlled. Making the model call a tool for context it always needs costs a turn and an approval prompt per session."},
 {t:"A tool, so the model can decide when it needs the manifest.",why:"The model doesn't need to decide — the client always wants it. That's the definition of a resource case."},
 {t:"A prompt the user invokes to load the manifest.",why:"Prompts are user-invoked workflow templates, not data delivery."},
 {t:"Bake it into every tool description.",why:"That taxes every request's context with data that belongs in an addressable, fetch-on-demand resource."}]},
{type:"multi",topic:"schemas",q:"Which choices make an input schema easier for a model to use correctly? Select all that apply.",
 options:[
 {t:"Enums (Literal types) for closed value sets",correct:true,why:"An enum makes invalid values structurally impossible instead of merely discouraged in prose."},
 {t:"Defaults for parameters most calls don't need to vary",correct:true,why:"Every optional parameter is a decision you're asking the model to make; defaults remove decisions."},
 {t:"An example value in the description",correct:true,why:"One example measurably cuts format errors — the cheapest quality win in tool design."},
 {t:"Many optional parameters for maximum flexibility",why:"Flexible for a human reading docs; a coin-flip generator for a model choosing arguments."}]},
{type:"tf",topic:"identity",q:"It's acceptable to add a user_id parameter to a tool as long as the description tells the model to fill it in honestly.",answer:false,
 why:"Tool arguments are model output, and model output is influenced by everything in context — including injected content. Identity comes from the session (transport auth or environment), resolved inside the tool implementation, never from a model-filled parameter."},
{type:"mc",topic:"scoping",q:"What is the practical test for whether a server's scope is right?",
 options:[
 {t:"You can give it an honest name that doesn't contain 'and'.",correct:true,why:"A server is a unit of trust, deployment and context cost. 'careassist-guidelines' is a scope; 'internal-tools' is a confession that two servers got merged."},
 {t:"It has fewer than 50 tools.",why:"50 tools is a huge context tax. The working range for a coherent capability is roughly 3–10."},
 {t:"All the tools share one credential.",why:"Sharing a credential across mixed risk levels is a reason to split, not evidence of good scope."},
 {t:"It covers everything one team owns.",why:"Team ownership and capability coherence are different axes; a team can own several servers."}]},
{type:"mc",topic:"transport & auth",q:"Why should transport be decided during design rather than at deployment time?",
 options:[
 {t:"Because transport determines the auth story — env vars per user on stdio vs OAuth 2.1 on HTTP — and retrofitting auth is the most expensive change to a shipped server.",correct:true,why:"stdio inherits each user's local identity and environment; HTTP must establish identity per request. Tools designed assuming one don't migrate cleanly to the other."},
 {t:"Because stdio servers can't be rewritten as HTTP servers.",why:"The FastMCP code is nearly identical across transports — it's the auth design that doesn't transfer."},
 {t:"Because HTTP is always the right long-term answer.",why:"stdio remains right for local, per-developer, filesystem-touching tools indefinitely."},
 {t:"Because clients only support one transport.",why:"Major clients support both; the choice is about identity, credentials and operations."}]},
{type:"multi",topic:"context cost",q:"Why does a kitchen-sink server with 40 tools hurt its consumers? Select all that apply.",
 options:[
 {t:"Every connected server's tool definitions load into the model's context",correct:true,why:"Consumers pay the token tax on every conversation, including ones that needed a single tool."},
 {t:"More similarly-described tools make selection measurably harder",correct:true,why:"Tool choice runs largely on names and descriptions; crowding degrades it."},
 {t:"Mixed trust levels force all-or-nothing adoption",correct:true,why:"A client connects to the whole server; teams that want the safe reads must also accept the scary writes."},
 {t:"MCP limits servers to 10 tools",why:"No such protocol limit exists — the 3–10 guidance is design advice about coherence and cost."}]},
{type:"mc",topic:"descriptions",q:"Which element is most commonly missing from tool descriptions, with the biggest behavioural cost?",
 options:[
 {t:"When NOT to use the tool, and what an empty result means.",correct:true,why:"Without them the model reaches for the wrong tool confidently, and treats empty results as glitches — retrying or answering from memory."},
 {t:"The implementation language.",why:"Irrelevant to the caller and a waste of context on every request."},
 {t:"The author's contact details.",why:"Belongs in the README, not in production prompt text."},
 {t:"A full JSON example of the response.",why:"Sometimes useful, but far less load-bearing than the negative guidance and empty-result contract."}]},
{type:"tf",topic:"design doc",q:"An out-of-scope list in the server design doc is mostly a formality.",answer:false,
 why:"It's one of the highest-value sections: it pre-answers scope-creep requests, tells consumers what not to expect, and gives the security review a boundary to check against. If you can't write it, the scope isn't decided yet."},
{type:"short",topic:"design",q:"You're designing an MCP server over a read-heavy analytics database. Sketch the primitive split and one contract decision about result size.",
 model:"Schema and table catalogue as resources — read-only, always wanted as context, addressable by URI, no model turn spent. Query execution as a tool (the model decides when and with what SQL or parameters), read-only credentials so writes are structurally impossible. If writes were ever needed they'd be a separate tool on a separate scope so they can be permissioned and confirmed independently. Result-size contract: cap rows returned (e.g. 50) with an explicit truncation notice — 'showing 50 of 12,000; add filters or use page=2' — plus pagination parameters, and state this behaviour in the description so the model treats truncation as actionable rather than as an error.",
 rubric:["Schema/catalogue as resources with the model-turn argument","Query execution as a tool, ideally with read-only credentials","Separation or exclusion of write capability","Explicit truncation/pagination promised in the description"]}
]);
