QUIZ.register("s87", [
{type:"mc",topic:"why a graph",q:"Why does the question 'which clinicians treated patients who were on the recalled drug?' structurally defeat vector retrieval?",
 options:[
 {t:"The answer requires joining facts from different documents; no single chunk resembles the question, so there is nothing similar to retrieve.",correct:true,why:"Multi-hop questions are join problems, not similarity problems. A graph answers it as a traversal across explicit edges; top-k similarity has nothing to anchor on."},
 {t:"Medical text embeds poorly.",why:"Domain embedding quality is a real topic, but even perfect embeddings can't retrieve a chunk that doesn't exist — the joined fact was never written down in one place."},
 {t:"The question is too long to embed.",why:"Length isn't the issue; questions embed fine. The missing piece is the cross-document join."},
 {t:"It doesn't — hybrid search plus reranking handles it.",why:"Reranking reorders retrieved chunks; it cannot manufacture a chunk containing the recall→drug→patient→clinician chain."}]},
{type:"multi",topic:"why a graph",q:"Which question shapes justify adding a knowledge graph alongside vector retrieval? Select all that apply.",
 options:[
 {t:"Multi-hop questions whose answer spans several documents",correct:true,why:"The core case: joins over explicit relationships, answered by traversal."},
 {t:"Corpus-wide aggregation like 'main themes across all incident reports'",correct:true,why:"Top-k retrieval structurally can't see the whole corpus; pre-computed community summaries can."},
 {t:"'What connects X and Y?' path-finding between entities",correct:true,why:"A native graph query with no vector formulation at all."},
 {t:"Single-hop lookups like 'what does the leave policy say?'",why:"Hybrid search answers these well and cheaply. If your query log is mostly this shape, the graph buys a second system to maintain and little else."}]},
{type:"mc",topic:"extraction",q:"Why must every LLM-extracted edge carry provenance (source doc, span/quote, extractor version, confidence)?",
 options:[
 {t:"Extraction has a real error rate, so an edge is a claim, not a fact — provenance lets answers cite sources, lets wrong edges be verified and rejected, and lets a bad extractor run be purged.",correct:true,why:"Without provenance, a wrong edge is undetectable, unfixable, and citable forever. This is lineage discipline applied edge-by-edge."},
 {t:"Graph databases require it as part of the storage format.",why:"They don't — provenance is properties you choose to store. The requirement is epistemic, not technical."},
 {t:"It makes traversal queries faster.",why:"Provenance properties don't speed up traversal; if anything they add storage. The payoff is trust and repairability."},
 {t:"Only edges from unlicensed sources need it, for copyright reasons.",why:"The concern is correctness, not licensing — every extracted edge can be wrong, whatever its source."}]},
{type:"mc",topic:"extraction",q:"The source sentence is 'rumours that Acme may acquire Beta Corp were denied', and the extractor emits (Acme, ACQUIRED, Beta Corp). Which pipeline feature most directly enables catching this?",
 options:[
 {t:"The mandatory verbatim evidence quote on the edge — a verifier can compare the asserted edge against the quoted source and reject the flattened negation.",correct:true,why:"Negated/hypothetical statements flattened into asserted facts are a classic extraction error. The evidence quote is what makes the error visible without re-reading the corpus."},
 {t:"Community detection.",why:"Clustering happens after extraction and inherits its errors; it can't tell a true edge from a false one."},
 {t:"Using a larger context window during extraction.",why:"More context may reduce some errors but catches none. Catching requires a verification signal — the quote."},
 {t:"Entity resolution.",why:"Resolution fixes duplicate nodes ('Acme' vs 'ACME Inc'), not wrong relations between correctly-resolved entities."}]},
{type:"mc",topic:"extraction",q:"For building a graph of a large Python codebase (calls, imports, definitions), what does this stage recommend?",
 options:[
 {t:"Parser/AST extraction (tree-sitter or the language's ast) — deterministic, loss-free, cheap to re-run per commit, no provenance machinery needed; the repo's /graphify skill is the worked example.",correct:true,why:"Where a parser exists, LLM extraction only adds hallucinated edges and cost. Reserve the LLM for what parsing can't give, like summarising a function's purpose as node properties."},
 {t:"LLM extraction, because code is just another kind of text.",why:"Code has a grammar a parser consumes exactly. Asking a model to guess call graphs trades a free, correct answer for an expensive, fallible one."},
 {t:"Manual annotation by the team.",why:"Unscalable and instantly stale; the AST gives the same information mechanically on every commit."},
 {t:"No graph — grep is sufficient for code navigation.",why:"Grep finds text matches, not relationships; 'what breaks if I change this function' is exactly a traversal question."}]},
{type:"mc",topic:"graphrag pattern",q:"In Microsoft's GraphRAG, what do the pre-computed community summaries enable that plain retrieval cannot do at any k?",
 options:[
 {t:"Global search — answering corpus-wide questions by map-reducing over summaries of every community, i.e. corpus-level structure paid for once at index time.",correct:true,why:"Top-k retrieval can only ever see k chunks; 'main themes across the corpus' needs a view of everything, which the hierarchical summaries provide."},
 {t:"Faster single-hop lookups.",why:"Single-hop lookups don't touch community summaries; the vector path serves them fine."},
 {t:"Elimination of extraction errors.",why:"Summaries are built ON the extracted graph and inherit its errors — another reason provenance matters upstream."},
 {t:"Free real-time freshness.",why:"The opposite: summaries are another index-time artifact that must be re-generated when the corpus changes, adding to the staleness burden."}]},
{type:"multi",topic:"querying",q:"Before executing LLM-generated Cypher, the validator should check which of the following? Select all that apply.",
 options:[
 {t:"Every node label and relation type exists in the schema",correct:true,why:"Models invent plausible relation names; a schema-invalid query legally returns empty, which the answer layer misreads as 'no'."},
 {t:"The query is read-only (no CREATE/DELETE/SET)",correct:true,why:"A retrieval system should never let generated queries mutate the graph."},
 {t:"Variable-length paths are depth-capped and results size-limited",correct:true,why:"An unbounded *1.. path on a connected graph can touch nearly every node — a self-inflicted denial of service."},
 {t:"The query uses at most one MATCH clause",why:"Multiple MATCH clauses are normal, legitimate Cypher. Complexity limits should target depth and result size, not clause count."}]},
{type:"tf",topic:"querying",q:"If a validated traversal query returns no path between two entities, the system can safely answer that no connection exists.",answer:false,
 why:"With a known-incomplete graph, absence of an edge is often absence of extraction, not proof of absence. Say what the graph shows, hedge what it can't, and fall back to vector retrieval rather than delivering a confident no."},
{type:"mc",topic:"when not",q:"Why do knowledge graphs 'go stale faster than indexes'?",
 options:[
 {t:"One changed document can invalidate extracted edges, entity merges, and every community summary above them — refresh means re-extraction, re-resolution and re-summarisation, not just re-embedding a chunk.",correct:true,why:"A vector index refreshes locally (re-embed the changed chunks); graph structure couples documents together, so changes propagate. Budget the refresh pipeline before building, or the demo is fresh and production is a fossil."},
 {t:"Graph databases lose data over time.",why:"Storage is durable; the decay is semantic — the world changes and the derived structure lags."},
 {t:"They don't — graphs and vector indexes stale at the same rate.",why:"They derive different amounts of structure per document. More derivation, more invalidated artifacts per change."},
 {t:"Embeddings expire and must be renewed monthly.",why:"Embeddings don't expire on a clock; and this would affect the vector index, not distinguish the graph."}]},
{type:"multi",topic:"when not",q:"Which situations argue AGAINST building a knowledge graph? Select all that apply.",
 options:[
 {t:"The query log is overwhelmingly single-hop lookups",correct:true,why:"The graph roughly ties tuned RAG on single-hop, at higher cost. No multi-hop demand, no payoff."},
 {t:"The corpus is small enough that a long context window serves every question",correct:true,why:"Structure adds cost without capability when the whole corpus fits in the prompt."},
 {t:"There is no budget for a refresh pipeline and the corpus changes often",correct:true,why:"A stale graph answers confidently and wrong — the failure users actually meet. No refresh plan, no graph."},
 {t:"Extraction precision measured on your corpus is poor",correct:true,why:"A graph of wrong edges is worse than no graph. Measure precision on a hand-labelled sample first; noisy OCR or informal text can put a floor under quality."},
 {t:"Users ask 'what connects X and Y?' questions daily",why:"That's the argument FOR a graph — path-finding has no vector formulation at all."}]},
{type:"mc",topic:"evaluation",q:"What is the honest baseline for proving GraphRAG earns its pipeline?",
 options:[
 {t:"Your tuned production RAG stack — hybrid search, reranking, query rewriting — on a multi-hop and global QA set drawn from real query logs, with single-hop controls.",correct:true,why:"Beating naive top-k is a strawman win. The expected honest result: clear wins on multi-hop and global questions, rough parity at higher cost on single-hop — which argues for routing, and if the multi-hop delta doesn't appear, for no graph at all."},
 {t:"Naive top-k similarity search, to show the maximum improvement.",why:"Maximally flattering and minimally informative — nobody ships naive top-k after Stage 26."},
 {t:"No baseline — graph answers are qualitatively different.",why:"Different question class, same requirement: evidence. Without a baseline you can't justify the maintenance burden."},
 {t:"A benchmark from the GraphRAG paper, regardless of your own corpus.",why:"Public numbers calibrate expectations; the decision needs your corpus, your questions, your pipeline."}]},
{type:"short",topic:"judgement",q:"Your GraphRAG eval shows: multi-hop 78% vs tuned-RAG 41%; single-hop 84% vs 86%; global questions strong but ~15 LLM calls each. The corpus changes daily; refresh currently runs weekly. Recommend a path forward.",
 model:"The capability case is proven where it matters: multi-hop nearly doubles, so the graph earns its place for that question class. Single-hop parity at higher cost means routing, not replacement — classify incoming questions and send single-hop to the existing vector pipeline, multi-hop/global to the graph. The blocker is operational: daily corpus change with weekly refresh means up to six days of stale edges, merges and community summaries, and stale graphs answer confidently — the measured 78% won't hold mid-week. Condition shipping on an incremental refresh at least daily: re-extract changed documents, resolve new entities against existing nodes, re-run summaries for affected communities only. For global queries, gate volume or pre-compute answers to recurring globals given the ~15-call price. Keep the eval suite running after each refresh as the staleness alarm, and keep citation-faithfulness scoring so answers resting on unverifiable edges are caught.",
 rubric:["Recommends hybrid routing (vector for single-hop, graph for multi-hop/global) based on the parity result","Identifies weekly refresh vs daily change as the shipping blocker and proposes incremental daily refresh","Addresses global-query cost with gating or pre-computation","Keeps ongoing evaluation/citation checks as the staleness and faithfulness alarm"]}
]);
