QUIZ.register("s34", [
  {
    type: "mc",
    topic: "Filter ordering",
    q: "In the hybrid retrieval query, why do ACL and date filters live in a CTE that runs before both searches?",
    options: [
      { t: "So restricted rows are never read at all — filtering afterwards means you've already retrieved them, and it silently shrinks the result count", correct: true, why: "Both the vector and keyword searches then operate only on rows the user may see. Post-filtering is the leak, and it also means asking for 50 and getting 12." },
      { t: "Because CTEs are faster than subqueries in Postgres", why: "Performance isn't the reason; correctness is." },
      { t: "Because pgvector requires a CTE", why: "It doesn't." },
      { t: "To make the SQL easier to read", why: "A side benefit at most." }
    ]
  },
  {
    type: "mc",
    topic: "Row-level security",
    q: "Your queries already filter on org_id. Why also enable RLS?",
    options: [
      { t: "Because eventually someone writes a query that forgets — RLS makes isolation a property of the database rather than of every developer remembering", correct: true, why: "\"We always remember the filter\" is not a control a security reviewer will accept in a multi-tenant healthcare system." },
      { t: "RLS makes queries faster", why: "It adds a small cost and can complicate query plans." },
      { t: "It's required to use pgvector", why: "Entirely unrelated." },
      { t: "It replaces the need for application-level filtering", why: "It's defence in depth — you want both layers." }
    ]
  },
  {
    type: "mc",
    topic: "Vector indexing",
    q: "Your corpus is 30,000 chunks. Should you build an HNSW index?",
    options: [
      { t: "No — sequential scan is fast enough at that size and has perfect recall, with no build time or memory cost", correct: true, why: "Don't index prematurely. Below roughly 50k chunks the index trades recall for speed you don't need." },
      { t: "Yes, always index vector columns", why: "You'd accept approximate recall to solve a performance problem you don't have." },
      { t: "Yes, but use IVFFlat instead", why: "Same objection, and IVFFlat needs representative data to build well." },
      { t: "Only if the vectors are over 1536 dimensions", why: "Dimension isn't the deciding factor; row count is." }
    ]
  },
  {
    type: "mc",
    topic: "Filter and index interaction",
    q: "With a highly selective ACL filter, your HNSW index makes queries SLOWER. Why?",
    options: [
      { t: "The planner walks the index and discards most candidates because they fail the filter, sometimes repeatedly", correct: true, why: "This is why you benchmark with real filters. A partial index per common filter, or a sequential scan over the small filtered set, can be substantially faster." },
      { t: "HNSW doesn't support filtered queries at all", why: "It supports them; the interaction is just sometimes unfavourable." },
      { t: "The index is corrupted", why: "Normal planner behaviour, not corruption." },
      { t: "Selective filters always disable index usage", why: "They don't — the planner chooses, and sometimes chooses badly for this shape." }
    ]
  },
  {
    type: "multi",
    topic: "Tables you can't backfill",
    q: "Which tables are painful or impossible to add retrospectively? (Select all that apply.)",
    options: [
      { t: "audit_log — you cannot reconstruct history you never recorded", correct: true, why: "The gap covers exactly the period before you noticed, which is the period an auditor will ask about." },
      { t: "citations linking messages to the chunks that produced them", correct: true, why: "Once an answer is generated without recording its sources, 'why did it say that?' is unanswerable forever." },
      { t: "runs with stopped_because and cost", correct: true, why: "Agent metrics for past runs are simply lost." },
      { t: "feedback", correct: true, why: "You can start collecting it, but you have no signal for anything already shipped." },
      { t: "users", why: "Nobody forgets this one, and it's trivially reconstructable from auth anyway." }
    ]
  },
  {
    type: "tf",
    topic: "Redis as a store",
    q: "Storing agent run results in Redis is fine because it's fast and the results are temporary.",
    answer: false,
    why: "Redis is a transport, not a system of record — assume it can lose data. Results, run state and anything needed for resume go in Postgres. Redis holds the cache, counters with TTLs, and the queue itself."
  },
  {
    type: "mc",
    topic: "Live migrations",
    q: "You need to add a NOT NULL column to a chunks table with 5 million rows on a live system. What's the safe sequence?",
    options: [
      { t: "Add it nullable, backfill in batches, then add the constraint in a later migration", correct: true, why: "Adding NOT NULL with a default can lock a large table long enough to take the service down. Batched backfill is also resumable if it fails part-way." },
      { t: "Add it NOT NULL with a default in one migration", why: "The lock is the problem — this is the version that causes an outage." },
      { t: "Create a new table and copy the data across", why: "Sometimes necessary for drastic changes, but far heavier than needed here." },
      { t: "Take the service down for the migration", why: "Avoidable with the three-step pattern." }
    ]
  },
  {
    type: "mc",
    topic: "Denormalising org_id",
    q: "Why put org_id on the chunks table when it's reachable via documents?",
    options: [
      { t: "So the tenant filter never needs a join — a filter that requires a join eventually gets skipped for convenience", correct: true, why: "Deliberate redundancy. It's the difference between a filter you always apply and one you sometimes forget." },
      { t: "Because Postgres can't join on foreign keys efficiently", why: "It joins perfectly well; the concern is human, not technical." },
      { t: "To satisfy third normal form", why: "It deliberately violates normalisation — that's the point." },
      { t: "Because RLS policies can't traverse foreign keys", why: "They can, but the policy is simpler and faster this way." }
    ]
  },
  {
    type: "short",
    topic: "Conversation memory",
    q: "How do you stop conversation context growing without bound, and what are the failure modes of the naive approach?",
    model: "Keep the recent turns verbatim — say the last ten — and replace everything older with a rolling summary that's stored and extended incrementally rather than regenerated each turn. The naive approach of sending the whole history has two problems that compound. Cost and latency grow linearly with conversation length, so a long session becomes progressively slower and more expensive for the same value. And quality degrades as the context fills, because of the lost-in-the-middle effect — material buried in a long prompt is used less reliably, so ironically the more history you send the more likely the model is to miss something in it. The second mistake is regenerating the summary on every turn, which means paying repeatedly for the same summarisation; storing it and extending it only when new turns fall out of the recent window fixes that. I'd also cap the total context tokens explicitly rather than trusting the turn count, since turns vary hugely in length.",
    rubric: [
      "Recent turns verbatim plus a stored rolling summary",
      "Names cost/latency growth as one failure mode",
      "Names quality degradation / lost-in-the-middle as the other",
      "Notes the mistake of regenerating the summary each turn"
    ]
  },
  {
    type: "mc",
    topic: "Traces and PHI",
    q: "What's commonly overlooked about observability traces in a healthcare system?",
    options: [
      { t: "Traces contain prompts, which may contain PHI — so they need the same retention and access controls as the database", correct: true, why: "Routinely forgotten. The trace store often has weaker access controls than the primary database while holding the same sensitive content." },
      { t: "Traces are too large to store", why: "Volume is manageable with sensible retention." },
      { t: "Traces slow down the application significantly", why: "Overhead is small." },
      { t: "Traces can't be exported for audit", why: "They can, and often should be." }
    ]
  }
]);
