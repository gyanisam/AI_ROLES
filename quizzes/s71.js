QUIZ.register("s71", [
{type:"mc",topic:"idempotency",q:"What does it mean for an ingestion step to be idempotent, and why is it the foundational property?",
 options:[
 {t:"Running it twice on the same input leaves the same state as once — and reruns (crashes, retries, backfills) are the normal life of a pipeline.",correct:true,why:"Once reruns are free, checkpoint overlap, at-least-once delivery and backfills all become safe. Everything else in the stage leans on it."},
 {t:"It never fails.",why:"It will fail. Idempotency is about what rerunning after failure does."},
 {t:"It processes each record exactly once.",why:"Exactly-once is what idempotency makes unnecessary — re-processing becomes harmless instead of forbidden."},
 {t:"It runs in constant time.",why:"Performance property, unrelated."}]},
{type:"mc",topic:"replacement unit",q:"A document changed and was re-chunked. Why is delete-all-chunks-then-insert (per document) safer than upserting each chunk?",
 options:[
 {t:"Chunk boundaries shift, so old chunks with no new counterpart survive as orphans serving stale text under upsert.",correct:true,why:"Upsert only overwrites keys that reappear. The document is the stable unit of replacement; its chunks are not."},
 {t:"Deletes are faster than upserts.",why:"Not the point, and often untrue."},
 {t:"Upserts don't work with vector columns.",why:"They work fine."},
 {t:"It avoids needing transactions.",why:"Backwards — delete-then-insert must be one transaction to avoid serving a half-replaced document."}]},
{type:"multi",topic:"checkpointing",q:"Which practices keep incremental sync correct? Select all that apply.",
 options:[
 {t:"Query with an overlap window (checkpoint minus a few minutes) rather than a strict greater-than",correct:true,why:"Clock skew and same-timestamp races silently drop boundary records; overlap plus idempotent writes removes the bug class for free."},
 {t:"Checkpoint on the max source timestamp actually received, not your own clock",correct:true,why:"Your 'now' and the source's 'now' diverge; checkpointing your clock can skip records written 'in the past'."},
 {t:"Persist the checkpoint transactionally with (or after) the data writes",correct:true,why:"A checkpoint that advances past unwritten data is a silent gap forever."},
 {t:"Advance the checkpoint at the start of the run so a crash doesn't repeat work",why:"Exactly wrong — that converts a crash into permanent data loss. Repeating work is what idempotency makes cheap."}]},
{type:"mc",topic:"deletions",q:"Your incremental sync polls 'updated since checkpoint'. How do deleted source records appear to it?",
 options:[
 {t:"They don't — deleted rows simply stop appearing, which is why deletions need their own mechanism (tombstones, CDC, or key reconciliation).",correct:true,why:"The structural blind spot of incremental polling. Without a designed deletion path, your corpus only ever grows and diverges."},
 {t:"As rows with null fields.",why:"A hard delete returns nothing at all."},
 {t:"As rows with updated_at set to the deletion time.",why:"Only if the source soft-deletes with tombstones — which is the mechanism you have to negotiate for, not a default."},
 {t:"The database raises an error on the next query.",why:"Nothing errors. That's the problem."}]},
{type:"mc",topic:"parsing",q:"A scanned PDF goes through text extraction. What's the dangerous default behaviour, and the fix?",
 options:[
 {t:"It yields near-empty text and 'ingests fine' — the fix is parsers that report confidence (extracted chars, needs_ocr) so gates can reject or route to OCR.",correct:true,why:"A visible failure became an invisible one: the document exists in the corpus and is simply never retrieved. Parsers must measure themselves."},
 {t:"It crashes the pipeline.",why:"If only. A crash would at least be loud."},
 {t:"It produces garbled text that embeddings can't encode.",why:"Embeddings encode anything. Scanned pages mostly produce near-empty text, not garble."},
 {t:"It's automatically OCRed by pymupdf.",why:"OCR is a separate step you must invoke and pay for."}]},
{type:"multi",topic:"chunking",q:"Why does structure-aware chunking with heading paths beat fixed-size windows on document corpora? Select all that apply.",
 options:[
 {t:"Chunks align with coherent units instead of cutting mid-thought",correct:true,why:"Retrieval matches whole ideas and generation receives complete ones."},
 {t:"Prepending the heading path lets a context-poor sentence embed near queries about its section's topic",correct:true,why:"'Dose adjustment is not required' is unfindable alone; under 'Metformin › Renal impairment' it embeds where it belongs."},
 {t:"It eliminates the need for a maximum chunk size",why:"Sections still overflow the budget and need splitting — structure-aware chunkers keep a max size."},
 {t:"Dropping sub-minimum fragments keeps weak match-everything chunks out of top-k",correct:true,why:"Tiny chunks are noise that displaces real results."}]},
{type:"tf",topic:"streaming",q:"With at-least-once delivery from Kafka, duplicate messages indicate a misconfigured cluster.",answer:false,
 why:"Duplicates are the design: a crash between processing and offset commit causes redelivery on restart. That's why idempotent loads are non-negotiable for streaming consumers — they turn expected duplicates into no-ops."},
{type:"mc",topic:"backfills",q:"After a parser bug fix, what makes 'reset the checkpoint and rerun' a safe backfill rather than an incident?",
 options:[
 {t:"Idempotent loads (re-processing is harmless) plus per-batch checkpoint advancement (a crash resumes, not restarts) plus version stamps that scope which rows needed re-processing.",correct:true,why:"The three disciplines of the stage, composed. Without them a backfill duplicates the corpus, restarts from zero on failure, or re-embeds everything for no reason."},
 {t:"Taking the retrieval service down during the backfill.",why:"Downtime doesn't fix duplication or resumability, and delete-and-replace per document keeps serving consistent."},
 {t:"Running the backfill on a copy of the database.",why:"Delays the same problems to the swap-over step."},
 {t:"Backfills are inherently unsafe and should be avoided.",why:"Backfills are routine in a well-built pipeline. That's the point of building it well."}]},
{type:"mc",topic:"deletion propagation",q:"Your source offers no deletion events of any kind. What's the standard fallback, and what does it cost?",
 options:[
 {t:"Scheduled key reconciliation — list all current source keys, diff against your store, treat the missing ones as deletions and log them; the cost is a full key scan per cycle and deletion latency equal to the schedule.",correct:true,why:"When there's no tombstone or CDC delete event, reconciliation is the only structural answer. The staleness of deletions is now bounded by how often you run the diff — which is why the schedule belongs in the design doc."},
 {t:"Assume documents are never really deleted and skip the problem.",why:"Deleted documents keep answering queries forever — and the GDPR erasure path in Stage 73 has nothing to stand on."},
 {t:"Switch the source to streaming.",why:"Streaming ingestion of inserts and updates still says nothing about deletes if the source never emits them."},
 {t:"Manually delete rows when someone complains.",why:"Complaint-driven erasure is an incident process, not a mechanism."}]},
{type:"short",topic:"pipeline design",q:"You inherit a 'pipeline' that appends chunks on every run with auto-increment IDs and no checkpoint. List the failures it will produce and the three changes you'd make first.",
 model:"Failures: every rerun duplicates the corpus, so retrieval top-k fills with repeated passages; there's no incremental sync, so every run re-processes (and re-embeds) everything at full cost; changed documents accumulate stale chunks beside new ones; deleted documents never disappear; and a crash mid-run leaves partial state that the next append compounds. Changes: (1) deterministic IDs and document-granularity delete-then-insert in a transaction, making loads idempotent — prove it with the run-twice-and-diff test; (2) checkpointed incremental sync with an overlap window, checkpointed on source time; (3) a deletion mechanism — tombstones if the source offers them, otherwise scheduled key reconciliation with a deletion log. Then stamp parser/chunker versions so future fixes can be scoped.",
 rubric:["Identifies duplication from append-only reruns","Identifies cost/waste of full re-processing and stale/orphaned chunks","Prescribes idempotent document-level replacement","Prescribes checkpointing with overlap and a deletion mechanism"]}
]);
