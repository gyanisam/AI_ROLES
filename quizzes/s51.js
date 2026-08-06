QUIZ.register("s51", [
{type:"mc",topic:"thinking basics",q:"On a current thinking model, where does the reasoning happen and who pays for it?",
 options:[
 {t:"In separate thinking blocks before the answer, billed as output tokens even when not returned to you.",correct:true,why:"This is the whole economic shift. You pay for reasoning you often never see, and it counts against max_tokens alongside the answer."},
 {t:"In the answer text, as it always did.",why:"That's the single-pass model. A thinking model reasons in a separate channel first."},
 {t:"Internally, at no extra cost.",why:"Thinking tokens are billed as output. A model switch with no code change can multiply your bill."},
 {t:"Only if you ask it to reason step by step.",why:"On current models thinking is on by default — the instruction is redundant."}]},
{type:"multi",topic:"prompting changes",q:"Which Stage 14 habits are now redundant or harmful on a thinking model? Select all that apply.",
 options:[
 {t:"Adding 'let's think step by step'",correct:true,why:"The reasoning already happens. You're paying tokens to request something you're getting."},
 {t:"A reasoning field before the verdict field in your schema",correct:true,why:"Duplicates work already done and paid for in the thinking channel. Read the thinking block instead."},
 {t:"Self-consistency — sampling N times and voting",correct:true,why:"Mostly superseded for reasoning tasks, and far more expensive now since each sample pays for its own thinking."},
 {t:"Specifying the output format and an escape hatch",why:"Unchanged and still essential. Thinking makes the model better at the task; it doesn't tell the model what the task is."}]},
{type:"mc",topic:"effort",q:"Which endpoint is the clearest case for turning effort down or off?",
 options:[
 {t:"PHI redaction running on every inbound message.",correct:true,why:"Pattern work with a known answer, on a hot path. Deep reasoning buys nothing and costs latency where latency is most visible."},
 {t:"Resolving a conflict between two guidelines with different effective dates.",why:"Genuinely multi-step — comparing scope, dates and applicability. This is where thinking earns its cost."},
 {t:"The agent's planning step.",why:"Choosing the next tool from everything observed is the definition of a reasoning task."},
 {t:"The eval judge.",why:"A cheap judge produces confident wrong metrics, which is worse than no metrics."}]},
{type:"tf",topic:"visible reasoning",q:"The thinking text you see in the response is the model's actual chain of thought.",answer:false,
 why:"It's a summary, produced by a different model, and no display setting returns the raw chain of thought. You're also billed for the full thinking, not the summary — so the billed token count deliberately doesn't match what you can read. Useful for debugging your prompt; not an audit trail."},
{type:"mc",topic:"caching",q:"You tune effort per request based on question complexity. Why might costs rise rather than fall?",
 options:[
 {t:"The thinking configuration is rendered into the prompt, so changing it invalidates your cache breakpoints.",correct:true,why:"You lose the cached prefix and pay full input price to rebuild it — on a long system prompt that dwarfs the effort saving. Pick a setting per endpoint and hold it."},
 {t:"Lower effort costs more per token.",why:"Pricing per token doesn't change with effort."},
 {t:"Adaptive thinking ignores the effort setting.",why:"It uses it — effort is the depth control."},
 {t:"Effort changes require a new API key.",why:"Not a thing."}]},
{type:"mc",topic:"multi-turn",q:"Your agent works on turn one and errors on turn two. You rebuild message history from your database. Likely cause?",
 options:[
 {t:"Thinking blocks must be passed back exactly as received, including ones with an empty thinking field.",correct:true,why:"The API rejects modified blocks. Any code that reconstructs history from its own storage rather than echoing the response content will break here."},
 {t:"The conversation exceeded the context window.",why:"Would produce a different error, and turn two is early for that."},
 {t:"Thinking can't be used with multi-turn.",why:"It can — you just have to echo the blocks faithfully."},
 {t:"You need a new session ID per turn.",why:"The Messages API is stateless; there's no session to renew."}]},
{type:"multi",topic:"operational risk",q:"You're migrating a production system to a thinking model. What do you do BEFORE the switch? Select all that apply.",
 options:[
 {t:"Instrument thinking tokens separately from answer tokens",correct:true,why:"Otherwise a tripled bill arrives with no way to attribute it. Do this before, not after."},
 {t:"Set effort explicitly per endpoint rather than inheriting the default",correct:true,why:"The default is high on current models. Most endpoints in a real system aren't reasoning problems."},
 {t:"Re-run the eval at more than one effort setting",correct:true,why:"'More thinking is better' is an assumption worth testing on your own task. If high effort doesn't move the score, that's a finding."},
 {t:"Add 'think carefully' to every prompt to make use of the new capability",why:"Redundant at best. On some models a request to produce reasoning in the response text is refused outright."}]},
{type:"tf",topic:"deprecated interface",q:"Setting thinking: {type: 'enabled', budget_tokens: 10000} is the current way to control reasoning depth.",answer:false,
 why:"That fixed-budget mode is deprecated on the 4.6 models and rejected with a 400 on 4.7 and later. Current models use type: 'adaptive' with output_config effort. It's also a behavioural change, not just syntax: a fixed budget thinks every request, adaptive decides per request."},
{type:"mc",topic:"limits",q:"A thinking model gives a well-reasoned answer that's wrong because the corpus doesn't contain the fact. What does this tell you?",
 options:[
 {t:"Thinking doesn't fix missing information — a retrieval problem stays a retrieval problem.",correct:true,why:"Deeper reasoning over an inadequate context produces a more confident wrong answer, not a right one. Grounding checks and answerability testing still apply unchanged."},
 {t:"You need higher effort.",why:"More reasoning about absent information doesn't conjure it."},
 {t:"The thinking model is faulty.",why:"It did what it can do. The gap is upstream."},
 {t:"You should disable thinking for this endpoint.",why:"Wouldn't help either — the problem is the context, not the reasoning."}]},
{type:"short",topic:"cost",q:"Your team switched models and the monthly bill tripled with no code change. Diagnose and respond.",
 model:"The new model thinks by default and thinking is billed as output, so output tokens multiplied invisibly. I'd confirm by comparing thinking_tokens against total output, then look at where it's being spent — classification, extraction and RAG-over-retrieved-chunks almost never need deep reasoning, because the hard part happened upstream. Lower effort there, keep it high for conflict resolution, agent planning and the eval judge. Then I'd compare cost per successful answer rather than per request before concluding the model is too expensive: if it halved the escalation-to-human rate, tripled token cost may still be a win.",
 rubric:["Identifies thinking billed as output","Names the specific metric to check","Differentiates endpoints by whether reasoning is needed","Reframes to cost per successful outcome"]}
]);
