QUIZ.register("s55", [
{type:"mc",topic:"the real reason",q:"Which reason for self-hosting decides a project rather than being a trade-off?",
 options:[
 {t:"The data cannot leave the boundary and no agreement permits it reaching a hosted API.",correct:true,why:"No amount of engineering elsewhere fixes a lawful-basis problem. Everything else is a comparison; this is a constraint."},
 {t:"Latency — removing the network hop.",why:"The round trip is tens of milliseconds against generation time. Real for on-device, rarely decisive server-side."},
 {t:"Control and avoiding vendor lock-in.",why:"Usually enthusiasm wearing a suit unless you can name the specific thing the API prevents. Deprecation risk is the fair version of it."},
 {t:"Volume makes it cheaper.",why:"Genuinely real, but at a utilisation threshold most teams never reach — so it's a calculation, not a given."}]},
{type:"mc",topic:"cost model",q:"Why does a per-token cost comparison flatter self-hosting?",
 options:[
 {t:"It assumes the GPU is saturated, but a GPU bills whether or not you send it traffic.",correct:true,why:"The answer is a curve in utilisation. At full load self-hosting is dramatically cheaper; at 1% — which describes most internal tools — it's an order of magnitude worse."},
 {t:"Token counting differs between providers.",why:"Minor, and it cuts both ways."},
 {t:"GPUs are billed per token too.",why:"They're billed per hour. That's the entire point."},
 {t:"Hosted providers hide their real prices.",why:"Published per-token pricing is the easy side of this comparison."}]},
{type:"multi",topic:"hidden costs",q:"What belongs in a self-hosting cost model beyond the GPU hourly rate? Select all that apply.",
 options:[
 {t:"Redundancy — one GPU is a single point of failure",correct:true,why:"Realistically two instances, which doubles the number you just calculated."},
 {t:"The engineer who serves, monitors, upgrades and is on call for it",correct:true,why:"Recurring, and routinely left out. A fair comparison includes a salary line."},
 {t:"Slow autoscaling, because model loading takes minutes",correct:true,why:"You can't scale to zero and back the way you can with an API, so you over-provision."},
 {t:"Per-token charges from the model's licence",why:"Open-weight models don't bill per token. Licences may restrict use, but not meter it."}]},
{type:"mc",topic:"serving",q:"Why does vLLM beat a naive one-request-at-a-time server by roughly an order of magnitude?",
 options:[
 {t:"Continuous batching lets new requests join as others finish, and paged KV-cache management fits far more concurrent sequences.",correct:true,why:"Both raise throughput on the same hardware — which directly moves the utilisation number the whole cost argument depends on."},
 {t:"It uses a faster version of the model.",why:"Same weights. The difference is entirely in how requests are scheduled and memory is managed."},
 {t:"It quantises automatically.",why:"Quantisation is a separate choice you make deliberately."},
 {t:"It caches responses.",why:"Response caching is an application concern, not what makes the serving engine fast."}]},
{type:"tf",topic:"model choice",q:"When self-hosting, start with the largest model your GPU can fit.",answer:false,
 why:"Invert it — start with the smallest model that passes your eval and go up only when the eval says you must. An 8B that passes is far cheaper to serve than a 70B that passes more comfortably, and on a narrow task, especially after fine-tuning, small models are startlingly competitive."},
{type:"mc",topic:"quantisation",q:"What's the honest position on 4-bit quantisation?",
 options:[
 {t:"The quality cost is small but real and task-dependent — measure it on your own eval rather than trusting a benchmark.",correct:true,why:"8-bit is usually negligible; 4-bit is what makes a capable model fit affordable hardware, and it isn't free."},
 {t:"It's free — no measurable quality loss.",why:"True enough at 8-bit, overstated at 4-bit."},
 {t:"It degrades quality too much to use in production.",why:"Overcorrection. 4-bit is what makes many production deployments viable at all."},
 {t:"It only affects speed, not quality.",why:"It reduces memory primarily, and it does affect quality."}]},
{type:"mc",topic:"migration",q:"What should switching from a hosted API to a self-hosted model require in your application code?",
 options:[
 {t:"Changing a base URL — open models serve an OpenAI-compatible endpoint.",correct:true,why:"If it requires more than that, the abstraction from Stage 1 was wrong. Retries, cost accounting, caching and the eval harness should all work unchanged."},
 {t:"Rewriting the prompt layer for the new model family.",why:"Prompts may need tuning, but that's iteration, not a rewrite — and it's separate from the plumbing."},
 {t:"A new client library and request format.",why:"The compatible endpoint exists precisely to avoid this."},
 {t:"Removing the retry and cost-accounting logic.",why:"You need those more when you own the serving, not less."}]},
{type:"multi",topic:"alternatives",q:"Governance says patient data can't reach a third party. Which routes should you evaluate before self-hosting everything? Select all that apply.",
 options:[
 {t:"Work out what fraction of traffic actually contains patient data",correct:true,why:"Usually far less than assumed — so the constraint may apply to 15% of the system, not all of it."},
 {t:"A hybrid: hosted for the unrestricted majority, self-hosted for the rest",correct:true,why:"Keeps frontier quality where it's allowed and pays the self-hosting cost only where you must."},
 {t:"Pursue an agreement that makes hosted use lawful",correct:true,why:"Several providers offer one. Six weeks of procurement often beats an indefinite GPU and on-call commitment — and raising it is part of the job."},
 {t:"Redact identifiers with regex and send everything to the API",why:"Regex is exposure reduction, not de-identification, and whether it suffices is governance's call rather than yours."}]},
{type:"tf",topic:"compliance",q:"Self-hosting makes your system compliant.",answer:false,
 why:"It removes one specific risk — data leaving your boundary. Access control, audit trails, retention, and everything else in Stage 38 remain entirely yours to build, and are now more your problem than before rather than less."},
{type:"short",topic:"the recommendation",q:"A colleague claims self-hosting will cut your costs 90%. What do you ask, and what do you propose?",
 model:"First, what utilisation they assumed — the per-token figure only holds at high sustained load, and a GPU bills while idle, so at 10% it's roughly a wash and at 1% it's an order of magnitude worse than the API. Then whether the comparison includes redundancy and the engineer's time, since one GPU is a single point of failure and someone is on call for it. Rather than argue, I'd propose measuring: take our actual request pattern, compute effective cost per million tokens at that utilisation, and find the break-even volume. If we're nowhere near it the conversation is over in an afternoon, and if we are, we've got the number that justifies the work.",
 rubric:["Asks about utilisation specifically","Names redundancy and staffing as missing costs","Proposes measuring rather than arguing","Frames it as a break-even calculation"]}
]);
