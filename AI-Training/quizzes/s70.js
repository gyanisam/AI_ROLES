QUIZ.register("s70", [
{type:"mc",topic:"readiness",q:"An executive asks 'is our data AI-ready?'. What's the correct framing of the answer?",
 options:[
 {t:"Readiness is relative to a use case: measure the dimensions (freshness, completeness, rights…) against what this use case needs.",correct:true,why:"A corpus perfect for RAG can be useless for fine-tuning. There is no use-case-free readiness score."},
 {t:"Compute an overall data quality score out of 100.",why:"A single score hides exactly the per-dimension, per-use-case information the decision needs."},
 {t:"If teams use the data daily, it's ready.",why:"Humans route around nulls, inconsistencies and duplicates. Pipelines don't."},
 {t:"Data is ready once it's in a data warehouse.",why:"Location says nothing about freshness, completeness, deletions or rights."}]},
{type:"multi",topic:"readiness dimensions",q:"Which of these belong in an AI-readiness assessment? Select all that apply.",
 options:[
 {t:"Whether you have the legal right to use each source for this purpose",correct:true,why:"Rights and sensitivity are the checks that can kill a project after all the engineering succeeded. Assess them first."},
 {t:"Whether each source has a named owner who will announce changes",correct:true,why:"Unowned sources break silently. Ownership is a readiness dimension, not an org-chart nicety."},
 {t:"Whether the source offers any deletion signal",correct:true,why:"No deletion signal means the erasure path has to be invented — better discovered at assessment than at GDPR-request time."},
 {t:"Whether the data is stored in a modern cloud platform",why:"Platform choice is orthogonal. On-prem Postgres can be perfectly AI-ready; a cloud lake full of unowned PII isn't."}]},
{type:"mc",topic:"contracts",q:"What turns a data contract from a wish into an instrument?",
 options:[
 {t:"Machinery that fails loudly when reality diverges from it — per-batch validation gates or CI checks.",correct:true,why:"An unenforced contract is documentation that rots. The gates in Stage 72 are the contract, executed."},
 {t:"Sign-off from both team leads.",why:"Helpful socially, but nothing detects divergence."},
 {t:"Writing it in YAML rather than prose.",why:"Format aids enforcement but isn't enforcement."},
 {t:"Storing it in a schema registry.",why:"Storage without checks still fails silently."}]},
{type:"mc",topic:"contracts",q:"Which contract clause do AI systems most often need that traditional analytics consumers rarely fought for?",
 options:[
 {t:"The deletions clause — how removals are signalled and how fast derived stores must purge.",correct:true,why:"Derived stores (chunks, embeddings, caches) multiply copies, and GDPR erasure depends on the signal existing."},
 {t:"Column naming conventions.",why:"Nice, not load-bearing."},
 {t:"A guaranteed row-delivery order.",why:"Rarely matters for corpus ingestion, and idempotent loads don't need it."},
 {t:"An uptime SLA on the source database.",why:"Useful, but batch pipelines tolerate source downtime by design."}]},
{type:"mc",topic:"architecture",q:"What is the deciding question when choosing batch vs streaming vs CDC?",
 options:[
 {t:"What staleness the use case tolerates, and what the source actually offers.",correct:true,why:"Architecture follows from tolerance and source capability. Everything else is fashion."},
 {t:"Which is most modern.",why:"The failure mode this stage warns against by name."},
 {t:"Which the team has used before.",why:"A real input to cost, but not the deciding question."},
 {t:"Which handles the largest volume.",why:"All three scale; volume alone rarely discriminates."}]},
{type:"mc",topic:"CDC",q:"What does change data capture give you that polling a database with 'updated since X' queries cannot?",
 options:[
 {t:"Deletes — a removed row stops appearing in incremental queries, but CDC emits an explicit delete event from the replication log.",correct:true,why:"Incremental polling is structurally blind to deletions. CDC sees every insert, update and delete because it reads the log, not the tables."},
 {t:"Lower load on your own pipeline.",why:"CDC shifts load off the source's query path; your side still processes every change."},
 {t:"Automatic schema migration.",why:"Schema changes are one of CDC's operational headaches, not something it solves."},
 {t:"Exactly-once delivery.",why:"CDC pipelines are typically at-least-once; idempotent consumers remain necessary."}]},
{type:"tf",topic:"defaults",q:"For a document corpus that changes a few times a week, incremental batch on a schedule is usually the right architecture.",answer:true,
 why:"Staleness tolerance of hours-to-a-day is met by a scheduled job with none of streaming's operational surface (lag, rebalancing, on-call). Streaming earns its keep only when minutes-level freshness is genuinely required."},
{type:"tf",topic:"raw storage",q:"Landing raw documents immutably before parsing and chunking mainly wastes storage, since you only need the chunks.",answer:false,
 why:"Chunkers, parsers and embedding models all get revised. With raw preserved, each revision is a local re-derivation; without it, each means re-fetching every source — slow, costly, and sometimes impossible. Raw storage is the cheap insurance the whole track leans on."},
{type:"mc",topic:"source inventory",q:"Why does the source inventory record a named owner for every source, rather than just a team name or a system URL?",
 options:[
 {t:"A named owner is who announces schema changes, answers rights questions and gets paged when the contract breaks — unowned sources change silently and break you downstream.",correct:true,why:"Ownership is the social half of the data contract. Every other inventory column (freshness, sensitivity, deletion signal) needs a human who can vouch for it and warn you when it shifts."},
 {t:"Compliance frameworks require a name in the spreadsheet.",why:"Some do, but the operational reason is upstream-change notification, not box-ticking."},
 {t:"So blame can be assigned when the pipeline fails.",why:"The point is prevention — advance notice of change — not attribution after the fact."},
 {t:"Team names are too long for the inventory column.",why:"Formatting is not the issue; accountability and a notification path are."}]},
{type:"short",topic:"design doc",q:"Name four sections a pipeline design doc should contain before any code is written, and say which one prevents scope re-litigation.",
 model:"Use case and staleness tolerance (every architecture choice traces to it); the source inventory with owners, sensitivity and measured readiness numbers; the chosen architecture per source with one-sentence justifications; the deletion/erasure path drawn end to end; quality gates and failure behaviour; a cost estimate including the re-embedding contingency; and 'what we're explicitly not doing'. The last one — the excluded sources and why — is the section that prevents scope re-litigation, because the exclusion decisions are written down with their reasons.",
 rubric:["Names at least four plausible sections","Includes staleness tolerance or the inventory","Mentions the deletion/erasure path or gates","Identifies the not-doing section as the scope defence"]}
]);
