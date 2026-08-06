QUIZ.register("s73", [
{type:"mc",topic:"ACL placement",q:"Where must the permissions filter run in vector retrieval?",
 options:[
 {t:"Inside the similarity query itself, so restricted chunks never enter the candidate set.",correct:true,why:"Filter after top-k and a relevant restricted document displaces permitted ones — and restricted content sits in memory one bug from the context window. Structural prevention beats post-hoc cleanup."},
 {t:"On the top-k results, before generation.",why:"The classic bug: quality loss (displaced results) and a leak surface, and it hides in testing because the restricted doc usually isn't top hit for benign queries."},
 {t:"In the prompt, instructing the model to ignore unauthorised content.",why:"Content in context is content leaked. Instructions are not access control."},
 {t:"In the UI layer.",why:"Hides citations while the answer carries the information."}]},
{type:"mc",topic:"identity",q:"Where does the user_groups value in the ACL filter come from?",
 options:[
 {t:"The authenticated session or token — never from model output or freely-settable request parameters.",correct:true,why:"Same rule as tool-call authorisation: model output is influenced by everything in context, including retrieved documents, so it can't carry identity."},
 {t:"The model's tool-call arguments.",why:"Model output is untrusted for authorisation, always."},
 {t:"A groups field in the request body the client sets.",why:"Then any client grants itself any group."},
 {t:"The document's own metadata.",why:"Document metadata says who may see it; the session says who is asking. You need both, from their own sources."}]},
{type:"multi",topic:"ACL ops",q:"What makes ACL-aware retrieval real in production rather than a diagram? Select all that apply.",
 options:[
 {t:"Syncing access_groups from the source on a schedule, since permissions change after ingestion",correct:true,why:"A chunk carrying last month's ACL is a leak on a timer. The resync is metadata-only — cheap, no re-embedding."},
 {t:"Testing retrieval quality as the most restricted user, not an admin",correct:true,why:"Both the post-filter leak and filtered-ANN starvation are invisible from an unrestricted account."},
 {t:"Deny-by-default: null access_groups matches no one, and a gate enforces the field is populated",correct:true,why:"Fail closed. An unlabelled chunk visible to everyone is the wrong default in every serious estate."},
 {t:"Caching each user's full permitted corpus in the application for speed",why:"A copy of restricted data outside the filter path — a new leak surface and a sync problem."}]},
{type:"mc",topic:"filtered ANN",q:"A user with very narrow permissions gets only 2 results when k=8, though many permitted documents exist. Likely cause?",
 options:[
 {t:"The ANN index produced its candidates before the filter applied, and few survived — the filtered-scan starvation problem; enable iterative scanning or raise the candidate budget.",correct:true,why:"Approximate indexes fetch a candidate set, then the WHERE clause prunes it. Selective filters need the index to keep fetching (pgvector's iterative_scan) or a larger ef_search."},
 {t:"The user's documents were never embedded.",why:"Possible but the stated symptom — permitted docs exist — points at candidate starvation."},
 {t:"Cosine distance doesn't work with WHERE clauses.",why:"It works; the interaction with approximate candidate generation is the subtlety."},
 {t:"k=8 is too large.",why:"k is fine; the candidate pool feeding it was too small after filtering."}]},
{type:"mc",topic:"erasure scope",q:"Which stores are in scope for a GDPR erasure cascade in a RAG estate?",
 options:[
 {t:"Everything derived from the subject's data: raw landed copies, document rows, chunks with their embeddings and index entries, answer caches, eval fixtures — with a written policy for backups.",correct:true,why:"Derived stores multiply copies; erasure means enumerating all of them and producing evidence. Eval fixtures are the store everyone forgets."},
 {t:"Just the source system — downstream copies are the processor's problem.",why:"You are the processor. Downstream copies are exactly your problem."},
 {t:"The vector store only, since that's what retrieval reads.",why:"Raw copies, caches and fixtures still hold the data."},
 {t:"Chunk text but not embeddings, since vectors aren't personal data.",why:"Embeddings are derived from and stored alongside the text per chunk; treat them as the data they encode."}]},
{type:"tf",topic:"raw store",q:"Because the raw landing zone is immutable by design, it is exempt from erasure requests.",answer:false,
 why:"'Immutable' meant 'not mutated by pipelines', not 'exempt from law'. The raw store needs a delete path, and it's in the erasure cascade's store list."},
{type:"mc",topic:"lineage",q:"A source document turns out to be wrong. Which lineage direction scopes the damage, and what query shape is it?",
 options:[
 {t:"Forward lineage: from the doc_id to everything derived — its chunks, cached answers citing it — and by version stamp to everything a bad parser touched.",correct:true,why:"The blast-radius query. Backward lineage answers the opposite question: this chunk was in an answer, where did it come from."},
 {t:"Backward lineage from the chunk to its source.",why:"That's provenance for a served answer, not damage scoping for a bad source."},
 {t:"There's no query — you re-ingest everything.",why:"Version stamps and doc_id joins exist precisely so you don't."},
 {t:"Check the application logs.",why:"Logs show what was served, not what exists derived in stores."}]},
{type:"mc",topic:"cost",q:"Why does the vector database instance often cost several times the relational store holding the same corpus?",
 options:[
 {t:"It's RAM-priced: an HNSW index needs to be memory-resident for its latency, so the instance is sized by index footprint (chunks × dimension × 4 bytes plus graph overhead), not disk.",correct:true,why:"The levers follow: fewer/larger chunks, smaller-dimension models (eval-checked), quantization, or accepting disk-bound latency for cold data."},
 {t:"Vector data is bigger on disk.",why:"It is bigger, but disk is cheap. Memory residency is what drives the bill."},
 {t:"Vector databases bill per query.",why:"Some managed ones do, but the structural driver is index RAM."},
 {t:"It shouldn't — someone misconfigured it.",why:"A 4× ratio is normal for a hot HNSW index. Explain it, don't apologise for it."}]},
{type:"tf",topic:"runbook",q:"A runbook is trustworthy once a senior engineer has reviewed it.",answer:false,
 why:"Trustworthy means executed: someone without context runs a real erasure request and a quarantine recovery from the runbook alone, and every question they ask is filed as a runbook bug. Review checks prose; the drill checks the system."},
{type:"short",topic:"erasure design",q:"You're designing ingestion for support tickets that mention customers by name. What must you build at ingestion time so that erasure requests are executable later, and what happens if you don't?",
 model:"Capture a subject-to-document mapping at ingestion: extract or carry subject identifiers (customer IDs, ideally not just free-text names) into a subject_ids metadata field on each document. That makes erasure 'look up doc_ids for the subject, run the cascade' — deletable in hours with per-store evidence logged. Without it, the first request means scanning the entire corpus, including free text, to find every mention — slow, error-prone, and running against a statutory clock; you also can't produce evidence of completeness. Secondary requirements: a deletion path in every derived store (raw, chunks/embeddings, caches, fixtures), an erasure log, and an agreed backup policy — but the mapping is the piece that must exist from day one because it can't be cheaply retrofitted.",
 rubric:["Subject-to-document mapping captured at ingestion","Consequence: full-corpus scan under a legal deadline, no completeness evidence","Mentions cascade across derived stores and evidence/logging","Notes it's hard to retrofit"]}
]);
