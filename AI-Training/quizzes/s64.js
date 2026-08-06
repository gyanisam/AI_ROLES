QUIZ.register("s64", [
{type:"mc",topic:"the loop",q:"In the tool-use loop, what does stop_reason 'tool_use' mean, and what must your code do?",
 options:[
 {t:"The model is requesting tool calls — execute every tool_use block, append one tool_result per block with matching ids, and call the API again.",correct:true,why:"The loop's core contract. The model may request several tools in one turn; all get answered in the very next user message."},
 {t:"The model finished and used a tool along the way.",why:"That's end_turn. tool_use means the model is waiting on results and the trajectory continues."},
 {t:"A tool failed and needs a retry.",why:"Tool failures are yours to detect in the executor; the API doesn't know your tools failed."},
 {t:"The model hit its token limit mid-tool.",why:"That's max_tokens, a different stop_reason with different handling."}]},
{type:"mc",topic:"protocol",q:"Your loop gets a 400: 'tool_use ids were found without tool_result blocks'. Most likely cause?",
 options:[
 {t:"The model requested multiple tools in one turn and your code only answered the first, or the ids don't match.",correct:true,why:"The classic bookkeeping bug: every tool_use block needs a matching tool_result in the next user message, carried by id."},
 {t:"The tool crashed.",why:"A crashed tool should still produce a tool_result — an error string. The API never sees your tool's health, only missing results."},
 {t:"The context window overflowed.",why:"That's a different error about token limits."},
 {t:"The model hallucinated a tool that doesn't exist.",why:"Unknown tool names still get a tool_result (an error string from your allowlist). The 400 is about missing results, not bad names."}]},
{type:"mc",topic:"error handling",q:"The search tool times out mid-trajectory. Correct handling?",
 options:[
 {t:"Return an error string as the tool_result — e.g. 'search timed out, try a narrower query' — and let the model adapt.",correct:true,why:"Tool-level failures are information: the model can retry differently, use another tool, or report honestly. Crashing the loop wastes the whole trajectory over a recoverable event."},
 {t:"Raise an exception and abort the run.",why:"Aborts are reserved for your invariants — budget, auth, protocol. A tool timeout is recoverable by the model."},
 {t:"Silently return an empty string.",why:"The model can't distinguish 'nothing found' from 'search broke' — and may confidently report that no records exist."},
 {t:"Retry the same call forever until it succeeds.",why:"Unbounded retries with no budget awareness. Transient infra gets bounded backoff; then the model gets told."}]},
{type:"multi",topic:"error handling",q:"Which failures should ABORT the run rather than being returned to the model? Select all that apply.",
 options:[
 {t:"The cost budget is exceeded",correct:true,why:"An invariant you set. Budgets are never negotiable with the thing being bounded."},
 {t:"The executor detects an unauthorised write attempt",correct:true,why:"An auth violation isn't something to 'work around' — it aborts (or at minimum hard-blocks and flags), and it should alert."},
 {t:"A search returns no results",why:"Normal information. The model should be told and should report it, not have the run killed."},
 {t:"The API returns a 529 (overloaded)",why:"Transient infrastructure: retry with backoff outside the model. Neither abort nor model-visible."}]},
{type:"mc",topic:"caching",q:"Why is prompt caching disproportionately valuable for agents compared to single calls?",
 options:[
 {t:"The growing conversation prefix is resent on every step, and caching cuts the cost of that repeated prefix by ~90%.",correct:true,why:"An agent pays for its whole history each step — roughly quadratic growth. Caching the stable prefix (system, tools, earlier turns) routinely cuts agent input bills 5–10×."},
 {t:"It makes the model deterministic.",why:"Caching affects price and latency, not sampling."},
 {t:"It lets the agent remember previous tasks.",why:"Caching is a billing/latency mechanism for repeated prefixes, not memory."},
 {t:"It increases the context window.",why:"The window is unchanged; you just pay less for re-sent tokens."}]},
{type:"mc",topic:"context",q:"Your 30-step agent degrades in quality late in trajectories and costs too much. First structural fix?",
 options:[
 {t:"Trim old tool results to stubs (keeping recent ones), since the model already extracted what mattered from them.",correct:true,why:"Old tool dumps are dead weight that costs money every step and dilutes attention. Trimming is the cheapest countermeasure, before compaction or redesign."},
 {t:"Switch to the model with the biggest context window.",why:"The window is headroom, not a strategy — cost still grows quadratically and attention over clutter still degrades."},
 {t:"Raise max_tokens.",why:"That's the output cap per call; it does nothing about the growing input."},
 {t:"Remove the step limit so it can finish faster.",why:"Removing bounds never speeds anything up; it just unbounds the failure."}]},
{type:"tf",topic:"memory",q:"For state that must reliably survive a long agent run, the conversation transcript is the right place to keep it.",answer:false,
 why:"The transcript gets trimmed and compacted — it's a cache, not memory. State that must survive belongs externalised: a scratchpad file or a save_note/read_notes tool pair the agent reads back."},
{type:"mc",topic:"gates",q:"For a production agent, what's the practical shape of a human approval gate on writes?",
 options:[
 {t:"Persist the full loop state, return 'awaiting approval', and resume when the human decides.",correct:true,why:"Pause-and-resume. It's why loop state must be serialisable, and it plugs into the queue design at delivery. Synchronous blocking only works for dev tools."},
 {t:"A system-prompt instruction to always ask first.",why:"A request to the model, not a control on it. Enforcement lives in the executor."},
 {t:"Block the worker thread on input() until someone answers.",why:"Fine on your laptop; in production it holds a worker hostage for hours."},
 {t:"Let the write happen, then email the human.",why:"Notification after the fact is auditing, not a gate. Fine for reversible writes in a sandbox — useless for the actions gates exist for."}]},
{type:"mc",topic:"frameworks",q:"The strongest reason to hand-roll the loop instead of adopting an agent framework?",
 options:[
 {t:"Full visibility — you can always answer 'what exactly was in the context?', which is the question every hard agent bug reduces to.",correct:true,why:"The honest core of the trade. Frameworks earn their place when their persistence/HITL machinery replaces real work AND they can still show you the raw messages array."},
 {t:"Frameworks are always slower at runtime.",why:"Overhead is usually negligible next to model latency. The cost is opacity and upgrade churn, not speed."},
 {t:"Frameworks can't do tool use.",why:"They all do; it's their core feature."},
 {t:"Hand-rolled code needs no maintenance.",why:"The opposite — you own persistence, caching, and gate plumbing forever. That's the price of the visibility."}]},
{type:"short",topic:"executor design",q:"Name the checks a production tool executor performs between 'the model asked for tool X' and 'the result goes back in context', in order.",
 model:"1) Allowlist: is X a known tool at all — unknown names return an error, never a guess. 2) Authorisation: is this action permitted for THIS session, decided from session state, never from model-supplied arguments or tool self-descriptions. 3) Gate: if X is a gated write, pause for (or request) human approval before executing. 4) Execution with containment: run with a timeout, catching failures and converting them to error strings the model can react to — while genuine invariant breaches (auth, budget) abort instead. 5) Result bounding: truncate oversized outputs with an explicit '[truncated]' marker so no single tool can flood the context, then return the string.",
 rubric:["Allowlist check for unknown tools","Session-based authorisation, explicitly not from model-supplied args","Gate on writes before execution","Timeout/exception handling returning error strings to the model","Result size bounding with explicit truncation"]}
]);
