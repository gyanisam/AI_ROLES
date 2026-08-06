QUIZ.register("s76", [
{type:"mc",topic:"latency budgets",q:"Users say 'the AI is slow'. What's the correct first step?",
 options:[
 {t:"Instrument and decompose: network, retrieval/pre-work, time to first token, decode, post-work.",correct:true,why:"You can't optimise a budget you haven't measured. Teams routinely buy infrastructure while 60% of the time is the model writing long answers."},
 {t:"Switch to a faster model.",why:"Maybe the right lever — but only the decomposition can tell you. If retrieval is the hog, the model swap wastes quality for nothing."},
 {t:"Add more servers.",why:"Your servers are rarely the bottleneck for API-served models."},
 {t:"Enable streaming.",why:"A great perceived-latency fix, but it's step three or four — it doesn't tell you where the time goes."}]},
{type:"mc",topic:"output length",q:"Why is capping output length usually the single biggest latency lever?",
 options:[
 {t:"Decode is sequential — each output token is a forward pass, so time to last token scales with output length.",correct:true,why:"A 500-token answer costs roughly double the decode of a 250-token one — and the same lever cuts cost simultaneously."},
 {t:"Long outputs overflow the context window.",why:"A different constraint; the latency cost applies well before any overflow."},
 {t:"Providers throttle long responses.",why:"No — it's physics of autoregressive decoding, not policy."},
 {t:"Shorter answers cache better.",why:"Caching is orthogonal; the decode-time argument stands without any cache."}]},
{type:"mc",topic:"ttft vs ttlt",q:"Which levers move time-to-first-token (TTFT)?",
 options:[
 {t:"Prompt length, prompt caching, and model choice — not output length.",correct:true,why:"TTFT is queue plus prefill. Output length governs time to LAST token; streaming makes users judge you mostly on TTFT."},
 {t:"Output token cap.",why:"That moves time to last token; the first token arrives at the same moment."},
 {t:"Guardrail post-processing.",why:"Post-work happens after generation — it delays the final result, not the first token."},
 {t:"Database write speed.",why:"Storage is post-work."}]},
{type:"multi",topic:"caching layers",q:"Which statements about the three caching layers are correct? Select all that apply.",
 options:[
 {t:"Provider prompt caching reuses the processed prefix; the output is still generated fresh",correct:true,why:"That's why it's behaviour-safe — it skips prefill, not generation. Pays when a stable prefix is reused within the TTL."},
 {t:"An exact response cache is only safe if the key includes everything that shaped the answer",correct:true,why:"Release version, corpus version, user identity/role, locale. Omit user scoping and you've built a data leak."},
 {t:"A semantic cache serves stored answers to queries that are merely similar",correct:true,why:"Which is both its power (paraphrase hits) and its danger (importantly-different queries within the threshold)."},
 {t:"Semantic caching is the safe default; exact caching is the risky one",why:"Backwards. Exact caching with an honest key is the free lunch; semantic caching needs a threshold study, exclusions and invalidation wiring."}]},
{type:"mc",topic:"semantic staleness",q:"Why is staleness worse in a semantic cache than an exact one?",
 options:[
 {t:"A stale entry is re-broadcast to an expanding neighbourhood of future similar queries, not just one repeated input.",correct:true,why:"After a doc change or a bad release, the wrong answer keeps matching new paraphrases indefinitely — key entries by release and corpus version and flush on rollback/re-ingestion."},
 {t:"Semantic caches have no TTL support.",why:"They support TTLs fine; TTLs alone are just insufficient."},
 {t:"Embeddings expire.",why:"Embeddings don't expire; the content behind the cached answer changes."},
 {t:"It isn't — staleness is identical in both.",why:"The blast radius differs: exact staleness hits one key; semantic staleness hits a similarity neighbourhood."}]},
{type:"tf",topic:"batch API",q:"Moving a nightly bulk pipeline from the interactive API to the provider's batch API typically halves its token cost.",answer:true,
 why:"Batch processing is priced around 50% off in exchange for async turnaround (up to 24h). Finding tenants' batchable traffic hiding on the interactive API is often the easiest cost win a platform team can make."},
{type:"mc",topic:"gpu economics",q:"Two rented GPUs cost $7/hr and sustain 2400 tok/s at full batch, but average 35% utilisation. Roughly what is cost per 1M output tokens?",
 options:[
 {t:"About $2.30",correct:true,why:"Effective throughput 840 tok/s ≈ 3.02M tokens/hr; $7 / 3.02 ≈ $2.31. Utilisation is the whole game — at 10% the same box costs ~$8.10/1M."},
 {t:"About $0.80",why:"That's the cost at 100% utilisation — a number nobody actually achieves and the classic dishonest quote."},
 {t:"About $7.00",why:"That's the hourly cost; you have to divide by tokens actually served."},
 {t:"Can't be computed without model size.",why:"Model size is already baked into the measured tokens/sec."}]},
{type:"mc",topic:"utilisation",q:"Why can an API provider serve the same model cheaper per token than your dedicated GPUs?",
 options:[
 {t:"They aggregate thousands of customers' uncorrelated traffic, so their fleet runs near capacity while yours idles through troughs.",correct:true,why:"Cost per token is inversely proportional to utilisation, and GPUs bill idle. Scale purchasing and mature serving stacks add to it, but utilisation is the dominant term."},
 {t:"They use secret faster hardware.",why:"Largely the same GPU classes you can rent."},
 {t:"They subsidise all inference at a loss.",why:"Not a durable explanation, and not needed — the utilisation math suffices."},
 {t:"They skip safety processing.",why:"No — and safety overhead isn't the cost driver."}]},
{type:"multi",topic:"tenant protection",q:"How does a platform stop one tenant's incident becoming everyone's outage? Select all that apply.",
 options:[
 {t:"Per-tenant token budgets and concurrency caps below the shared provider limit",correct:true,why:"A runaway retry loop then exhausts its own allocation, not the org's quota."},
 {t:"Exponential backoff with jitter and circuit breakers on 429/529s",correct:true,why:"Fleets retrying hot turn a provider hiccup into a self-inflicted outage."},
 {t:"Separate pools or strict priority for interactive vs batch",correct:true,why:"Otherwise bulk jobs eat interactive headroom exactly at peak."},
 {t:"Letting all tenants share one API key with no limits, for simplicity",why:"That's precisely the shared failure domain the platform exists to prevent."}]},
{type:"tf",topic:"gate discipline",q:"Serving optimisations like output capping or routing to a smaller model can ship without eval gating, since they don't change the prompt.",answer:false,
 why:"They change behaviour — a capped or smaller-model answer can be a worse answer. Every quality-affecting serving lever goes through the Stage 75 gate like any release change."},
{type:"short",topic:"self-host math",q:"A team wants to self-host at 800M tokens/month. API price $3.00/1M; self-host $2.30/1M at an optimistic 35% utilisation. Walk the decision.",
 model:"Savings are (3.00 − 2.30) × 800 = $560/month. Any ongoing engineering above roughly 0.07 FTE erases that, and real serving ops cost several times more — so on cost alone it's a clear no. Also check the comparison is fair: quality parity via evals (if the open model needs more tokens or retries, its effective price rises), and compare against the optimised API bill (routing, prompt caching, batch discounts) rather than the current one. Revisit at ~10× volume or if a non-cost driver appears — data residency, air-gap, fine-tuned model ownership — which are legitimate reasons but should be named as such, not dressed as savings. Deliver the ruling as a dated document since all inputs move.",
 rubric:["Computes monthly savings and compares to engineering cost","Flags quality parity / effective price via evals","Compares against the optimised API bill","Names non-cost drivers as separate legitimate justifications"]}
]);
