QUIZ.register("s24", [
  {
    type: "mc",
    topic: "Embedding limitations",
    q: "\"Patient had an MI\" and \"no evidence of MI\" score 0.91 cosine similarity. What does this tell you?",
    options: [
      { t: "Embeddings encode topic, and negation is not a topic — so retrieval can return the opposite of what was asked", correct: true, why: "In clinical, legal or financial retrieval this is a safety issue. Mitigate with re-ranking, required source quotes, and a human in the loop where it matters." },
      { t: "The embedding model is broken and should be replaced", why: "Essentially every text embedding model behaves this way. It's a property of the approach." },
      { t: "The similarity threshold should be raised above 0.91", why: "Synonyms score 0.94 — you'd exclude genuine matches and still catch the negation." },
      { t: "It means the two statements are semantically equivalent", why: "They're opposites. That's precisely the problem." }
    ]
  },
  {
    type: "mc",
    topic: "Permission filtering",
    q: "Where must an ACL check happen in a vector search?",
    options: [
      { t: "In the query's WHERE clause, before ranking", correct: true, why: "Filter afterwards and you've already retrieved documents the user shouldn't see. Asking the model to be discreet isn't a control at all." },
      { t: "In Python, after retrieving the top k", why: "You've already pulled and loaded restricted content, and it may reach logs. It also silently reduces your result count." },
      { t: "In the system prompt, instructing the model which documents to ignore", why: "A suggestion, not a control — and anything in the context can argue with it." },
      { t: "At document ingestion time only", why: "Ingestion sets the ACLs; the query must still enforce them per user." }
    ]
  },
  {
    type: "mc",
    topic: "Distance measures",
    q: "Why is cosine the default for text retrieval rather than Euclidean distance?",
    options: [
      { t: "Direction carries the meaning while magnitude mostly reflects text length, and cosine normalises length out", correct: true, why: "A long document and a short sentence on the same topic should score alike. Euclidean would penalise the length difference." },
      { t: "Cosine is faster to compute", why: "It's slightly slower than dot product — which is why some stores normalise on ingest and use dot product instead." },
      { t: "Euclidean distance can't handle high dimensions", why: "It computes fine; it just measures something less useful here." },
      { t: "Cosine always returns a value between 0 and 1", why: "It ranges from −1 to 1." }
    ]
  },
  {
    type: "multi",
    topic: "Metadata you'll wish you stored",
    q: "Beyond the text and vector, which fields prevent real production failures? (Select all that apply.)",
    options: [
      { t: "acl_groups — who is allowed to see this chunk", correct: true, why: "Enables filtering before ranking, which is the difference between correct and leaky retrieval." },
      { t: "effective_date — when this document applies from", correct: true, why: "Semantic similarity has no sense of time. Without it, 'what changed this quarter' can return a 2023 document." },
      { t: "superseded_by — whether a newer version exists", correct: true, why: "Conflicting policy versions are common, and the model has no way to know which is current." },
      { t: "embed_model — which model produced this vector", correct: true, why: "Otherwise you can't tell which vectors are stale after a model change." },
      { t: "word_count — how long the chunk is", why: "Occasionally handy for debugging, but it prevents no failures." }
    ]
  },
  {
    type: "tf",
    topic: "Index choice",
    q: "You should add an HNSW index as soon as you set up your vector store, regardless of corpus size.",
    answer: false,
    why: "Below roughly 100,000 vectors, exact search is fast enough and has perfect recall. An approximate index trades recall for speed you don't need yet, plus build time and memory. Don't index prematurely."
  },
  {
    type: "mc",
    topic: "Reading the recall curve",
    q: "Your golden set gives recall@5 = 71% and recall@20 = 91%. What does that gap tell you?",
    options: [
      { t: "The right chunk is usually being found but ranked too low — a re-ranker should recover most of that 20 points", correct: true, why: "This is the specific signature that makes re-ranking the cheapest big win in RAG. If recall@50 were also poor, it'd be a chunking or embedding problem instead." },
      { t: "The embedding model is unsuitable and should be replaced", why: "A bad embedding model would show poor recall even at k=50." },
      { t: "You should always retrieve 20 chunks instead of 5", why: "More context means more cost, more latency and more distraction — and the lost-in-the-middle effect. Re-rank down to 5 instead." },
      { t: "The golden set is too small to interpret", why: "Possibly worth checking, but the curve shape is a genuine and common diagnostic signal." }
    ]
  },
  {
    type: "mc",
    topic: "Changing embedding models",
    q: "Why is the choice of embedding model expensive to reverse?",
    options: [
      { t: "Changing it invalidates the entire index — every document must be re-embedded, costing money and time proportional to corpus size", correct: true, why: "Test two or three candidates on a small golden set before embedding ten million chunks. It's one of the few genuinely hard-to-undo choices in RAG." },
      { t: "Vector databases can only be configured once", why: "They can be rebuilt; the cost is the re-embedding, not the database." },
      { t: "Different models use incompatible distance metrics", why: "Most use cosine. The incompatibility is that the vectors themselves mean different things." },
      { t: "It isn't — you can mix vectors from different models in one index", why: "You absolutely cannot. Vectors from different models are not comparable." }
    ]
  },
  {
    type: "mc",
    topic: "Evaluating retrieval",
    q: "Why measure retrieval separately from final answer quality?",
    options: [
      { t: "A bad answer can come from bad retrieval or bad generation, and those have completely different fixes", correct: true, why: "If recall@5 is 71%, then 29% of questions are unanswerable regardless of the prompt — and no prompt engineering will help." },
      { t: "Retrieval metrics are easier to compute", why: "True, but the reason is diagnostic attribution." },
      { t: "Answer quality can't be measured", why: "It can — that's Stage 29. The point is separating the two signals." },
      { t: "Retrieval is the only part that matters", why: "Both matter; you just can't fix them together." }
    ]
  },
  {
    type: "short",
    topic: "Designing for correctness",
    q: "A hospital wants RAG over clinical guidelines. Name three retrieval design decisions you'd make specifically because it's clinical, and why.",
    model: "First, defend against the negation problem: embeddings put 'no evidence of infection' right next to 'evidence of infection', so I'd add a re-ranker, require the model to quote the exact source span in its answer, and keep a clinician in the loop for anything acted on. Seeing the quoted 'no' is what makes the failure visible. Second, version handling — guidelines get superseded and a retrieved obsolete protocol is worse than no answer, so I'd store effective_date and superseded_by and filter out superseded chunks in the query rather than hoping the model notices. Third, permissions and audit: filter by ACL in the SQL before ranking, never after, and log which chunks were retrieved for every answer so a clinical safety review can reconstruct what the system saw. I'd also measure retrieval on its own with a clinician-labelled golden set, because in this setting a silent recall failure is the dangerous one.",
    rubric: [
      "Negation defence: re-ranking, source quotes, human in the loop",
      "Version/currency handling via effective_date and superseded_by",
      "ACL filtering in the query, plus audit logging of retrieved chunks",
      "Separate retrieval evaluation with domain-expert labels"
    ]
  },
  {
    type: "mc",
    topic: "Embedding cache",
    q: "Why must the embedding cache key include the model name, not just the text?",
    options: [
      { t: "Different models produce different vectors for the same text, so a text-only key would serve incompatible vectors after a model change", correct: true, why: "Same failure shape as leaving the prompt version out of an LLM cache key — silently wrong, with no error anywhere." },
      { t: "To make the hash longer and reduce collisions", why: "Collision risk on SHA-256 isn't the concern." },
      { t: "Because providers require it", why: "No provider requirement — it's a correctness decision you make." },
      { t: "It doesn't need to — vectors are model-independent", why: "They're entirely model-specific and not comparable across models." }
    ]
  }
]);
