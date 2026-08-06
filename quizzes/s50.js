QUIZ.register("s50", [
{type:"mc",topic:"ingestion pipeline",q:"Retrieval recall@k is 0.94 but users report wrong answers. What should you check first?",
 options:[
 {t:"Whether the answer survived extraction — read the retrieved chunk next to the original page.",correct:true,why:"High recall against a golden set built from the same extracted text only proves you can retrieve your own garbage. Extraction sets the ceiling."},
 {t:"Increase k.",why:"More of the same damaged content."},
 {t:"Add a re-ranker.",why:"Re-ranks chunks whose content is already wrong."},
 {t:"Switch embedding models.",why:"Retrieval is already working — that's what 0.94 says."}]},
{type:"mc",topic:"tables",q:"Why is a flattened table worse than a table that failed to extract at all?",
 options:[
 {t:"It's confidently wrong — the words are present so it retrieves and reads plausibly, but the row-to-column meaning is gone.",correct:true,why:"A missing table is a visible gap the escape hatch can report. A flattened dosing table turns a safety constraint into a random pairing of numbers."},
 {t:"It uses more tokens.",why:"True and trivial next to the correctness problem."},
 {t:"It breaks the chunker.",why:"The chunker handles it fine, which is part of the problem."},
 {t:"It can't be embedded.",why:"It embeds perfectly well. That's why it's dangerous."}]},
{type:"mc",topic:"scanned documents",q:"How do you detect that a PDF has no text layer and needs OCR?",
 options:[
 {t:"Characters extracted per page — far below a normal density means a scan, not a short document.",correct:true,why:"Cheap, deterministic, and it routes only the tail to the expensive path. Log every escalation so silent empties become visible."},
 {t:"Check the file extension.",why:"Both are .pdf."},
 {t:"Try to extract and treat an exception as the signal.",why:"Extractors usually return an empty string rather than raising, which is exactly how a scan indexes as a successful ingest of nothing."},
 {t:"Check the file size.",why:"Scans are often larger, but size doesn't distinguish reliably."}]},
{type:"multi",topic:"boilerplate",q:"A footer on every page reading 'Page 4 of 82 — CONFIDENTIAL' damages retrieval how? Select all that apply.",
 options:[
 {t:"It wastes tokens in every chunk",correct:true,why:"The obvious cost, and the smallest."},
 {t:"It makes chunks look similar, breaking near-duplicate detection",correct:true,why:"Your top-k fills with the same passage from different pages."},
 {t:"It makes chunks match queries about the boilerplate itself",correct:true,why:"The most damaging. Ask which policies are confidential and you retrieve eighty-two footers."},
 {t:"It corrupts the embedding model",why:"Nothing is corrupted. The embeddings faithfully represent text you didn't want."}]},
{type:"mc",topic:"metadata",q:"Which metadata field, if missing, most often produces confidently wrong answers?",
 options:[
 {t:"effective_date — without it you can't filter out superseded guidance.",correct:true,why:"Permissions get attention because they're a security conversation. Currency quietly produces answers from the 2019 version that are indistinguishable from correct ones."},
 {t:"page number.",why:"Hurts citation quality, not correctness."},
 {t:"file size.",why:"Not used in retrieval."},
 {t:"ingestion timestamp.",why:"When you indexed it says nothing about when the guidance applied."}]},
{type:"tf",topic:"enrichment",q:"Metadata can be added to the index later, so it's fine to capture only what you currently need.",answer:false,
 why:"Adding a field later means re-ingesting and re-embedding everything. Capturing extra metadata at ingest is nearly free; retrofitting it is a project."},
{type:"mc",topic:"re-ingestion",q:"Which case do teams most often forget when building incremental sync?",
 options:[
 {t:"Deletion — a document removed at source stays answerable forever.",correct:true,why:"Add and update are obvious because someone reports them. Nobody reports that a retracted policy is still being cited, which in a clinical or legal corpus is the most serious of the three."},
 {t:"Adding new documents.",why:"The first thing anyone implements."},
 {t:"Hashing content.",why:"An optimisation, and usually the reason people build sync in the first place."},
 {t:"Embedding.",why:"Unavoidable — you can't skip it."}]},
{type:"mc",topic:"re-ingestion",q:"When a document changes, why delete its old chunks before adding the new ones?",
 options:[
 {t:"Appending leaves both versions retrievable, and the stale one often wins.",correct:true,why:"You end up with a corpus that contradicts itself and no metadata to arbitrate."},
 {t:"To save storage.",why:"Storage is the cheapest thing in the pipeline."},
 {t:"The index rejects duplicate IDs.",why:"Most stores happily accept them, which is why this is a silent bug."},
 {t:"Embeddings expire.",why:"They don't."}]},
{type:"multi",topic:"measurement",q:"Which checks measure ingestion rather than retrieval? Select all that apply.",
 options:[
 {t:"Coverage — documents in versus documents indexed",correct:true,why:"The gap is your silent-failure count, and on a real corpus it is never zero."},
 {t:"Answerability — is the expected content present in ANY chunk",correct:true,why:"Splits the problem cheaply: if it isn't present, no retrieval work can help."},
 {t:"A human spot-check of extracted text against the original pages",correct:true,why:"Tedious, unskippable, and it finds things no metric does."},
 {t:"recall@k against the golden set",why:"That measures retrieval — and it can look excellent over badly extracted text."}]},
{type:"short",topic:"long context",q:"A stakeholder says 'models have huge context windows now, just put the whole document in.' Respond.",
 model:"For a small, stable corpus that genuinely fits, they might be right, and I'd rather test it than argue — it's less machinery and fewer failure modes. But it doesn't scale past a few hundred pages, you pay full input cost on every request instead of once at ingest, and quality degrades as the window fills. The thing that usually decides it is permissions: if different users may see different documents, 'the whole document' isn't a fixed object and you're filtering again, which is retrieval. And there's a trap in the premise — stuffing context only skips extraction if the document is already clean text. A badly parsed PDF is just as wrong in a long context as in a chunk.",
 rubric:["Concedes the case where it's genuinely right","Names cost-per-request versus cost-at-ingest","Raises permissions as the deciding factor","Notes that extraction quality still applies"]}
]);
