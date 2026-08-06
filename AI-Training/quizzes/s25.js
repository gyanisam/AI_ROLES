QUIZ.register("s25", [
  {
    type: "mc",
    topic: "Hybrid search",
    q: "A user searches for the ICD code \"J45.9\". Pure vector search returns chunks about asthma generally but not that code. Why?",
    options: [
      { t: "Embeddings capture topic, not exact tokens — BM25 matches the literal string instantly", correct: true, why: "The two methods fail on opposite things, which is exactly why fusing them works. Codes, drug names and acronyms are where vector-only retrieval is weakest." },
      { t: "The chunk containing the code wasn't indexed", why: "It was — it just didn't rank, because topical similarity dominated." },
      { t: "The embedding model is too small", why: "Even large embedding models handle exact identifiers poorly. It's a property of the approach." },
      { t: "The query is too short for vector search", why: "Length isn't the issue; token-exactness is." }
    ]
  },
  {
    type: "mc",
    topic: "Re-ranking",
    q: "Why can a cross-encoder rank better than the bi-encoder that retrieved the candidates?",
    options: [
      { t: "It reads the query and document together in one pass, so it can judge how the document answers this specific question", correct: true, why: "A bi-encoder embeds them separately and never sees the pair. That's also why cross-encoders handle negation better." },
      { t: "It uses a much larger model", why: "Re-rankers are typically small — often running on CPU in milliseconds." },
      { t: "It has access to more of the corpus", why: "It sees fewer documents — only the ~50 candidates." },
      { t: "It re-embeds the documents at higher dimension", why: "It doesn't produce embeddings at all; it outputs a relevance score." }
    ]
  },
  {
    type: "mc",
    topic: "Chunk context",
    q: "Why prefix each chunk with its heading path, e.g. \"[Type 2 Diabetes > Metformin > Dose escalation]\"?",
    options: [
      { t: "An orphaned chunk like \"increase to 20mg daily if tolerated\" is both hard to retrieve and impossible to answer from without it", correct: true, why: "A few tokens per chunk that fix one of the most common causes of 'the right chunk was retrieved and the model still couldn't answer'." },
      { t: "It makes chunks longer, which improves embedding quality", why: "Length isn't the benefit — disambiguating context is." },
      { t: "It's required by most vector databases", why: "No such requirement." },
      { t: "It speeds up retrieval", why: "No performance effect." }
    ]
  },
  {
    type: "mc",
    topic: "Chunk size",
    q: "What goes wrong with 4,000-token chunks?",
    options: [
      { t: "The embedding becomes the average of several topics, so it matches none of them well — and it's expensive to pass in", correct: true, why: "A chunk covering six conditions has an embedding that sits between all six. Smaller, topically coherent chunks retrieve far better." },
      { t: "The embedding model will reject the input", why: "Many models accept it. The problem is dilution, not rejection." },
      { t: "Retrieval becomes slower", why: "Search speed depends on vector count, not chunk length." },
      { t: "Nothing — bigger chunks always give the model more context", why: "This is the intuition that produces poor RAG systems." }
    ]
  },
  {
    type: "tf",
    topic: "Retrieving more",
    q: "Retrieving 20 chunks instead of 5 is a safe way to improve answer quality.",
    answer: false,
    why: "More context means more cost, more latency, more distraction, and the lost-in-the-middle effect. Stage 17 showed accuracy actually rising when chunks were cut from 12 to 4. Re-rank down to a few good ones instead of padding."
  },
  {
    type: "multi",
    topic: "The generation prompt",
    q: "Which rules in a RAG answer prompt do the most work? (Select all that apply.)",
    options: [
      { t: "An explicit \"NOT IN SOURCES\" escape hatch", correct: true, why: "Without it the model fills gaps from memory, which defeats the entire point of grounding." },
      { t: "\"If sources disagree, say so and cite both\"", correct: true, why: "Conflicting guideline versions are common, and silent resolution is worse than surfacing the conflict." },
      { t: "Requiring the exact supporting sentence to be quoted", correct: true, why: "Makes verification a string check, and surfaces a 'no evidence of' that a negation-blind retriever might have hidden." },
      { t: "Citing a source number for every factual claim", correct: true, why: "Enables both human checking and automated citation verification." },
      { t: "\"Be accurate and helpful\"", why: "A preference with no mechanism behind it. Changes nothing." }
    ]
  },
  {
    type: "mc",
    topic: "Verification",
    q: "Your verifier reports sources_used=2 out of sources_retrieved=5, consistently. What does that suggest?",
    options: [
      { t: "You could likely retrieve fewer chunks and cut cost and latency with no quality loss", correct: true, why: "A free signal computed with no model call. Worth monitoring alongside the unsupported-quote rate, which is your hallucination indicator." },
      { t: "The model is ignoring instructions", why: "Using only the relevant sources is correct behaviour." },
      { t: "Retrieval quality is poor", why: "Possibly — but check recall@k directly rather than inferring it from this." },
      { t: "You should retrieve more chunks to give it more choice", why: "The opposite conclusion from the evidence." }
    ]
  },
  {
    type: "mc",
    topic: "Reciprocal rank fusion",
    q: "Why use RRF to merge vector and keyword results rather than combining their scores?",
    options: [
      { t: "The two scores aren't comparable, and RRF uses only rank positions so no normalisation is needed", correct: true, why: "A cosine similarity and a BM25 score live on different scales with different distributions. Normalising them well is fiddly; RRF sidesteps it." },
      { t: "RRF is faster to compute", why: "Both are trivially cheap." },
      { t: "RRF guarantees the best document ranks first", why: "It guarantees nothing — it's a robust heuristic." },
      { t: "Score combination isn't mathematically possible", why: "It's possible with careful normalisation; RRF is just more robust and simpler." }
    ]
  },
  {
    type: "short",
    topic: "Diagnosing a RAG failure",
    q: "Users say your RAG assistant \"gives wrong answers\". Walk through your diagnosis in order.",
    model: "First I'd separate retrieval from generation, since they have completely different fixes. Using a golden set of question-to-expected-chunk pairs, I'd measure recall@k. If recall@5 is low but recall@20 is high, the chunk is being found and ranked too low — add or tune the re-ranker. If recall@50 is also poor, it's chunking or the embedding model, and I'd check chunk sizes and whether exact-identifier queries need hybrid search. If retrieval is sound, I'd look at generation: is the model citing sources, and do the quoted spans actually appear in the retrieved text? Unsupported quotes mean hallucination; uncited claims mean it's answering from memory, which usually means the escape hatch is missing. Then two things people forget: whether the content itself is stale or contradictory, because RAG faithfully retrieves wrong answers at scale, and whether the questions users actually ask are even covered by the corpus. A surprising share of 'the RAG is bad' turns out to be 'the documentation doesn't cover this'.",
    rubric: [
      "Separates retrieval from generation first",
      "Uses recall@k and reads the curve shape to localise the problem",
      "Checks citation verification / unsupported quotes on the generation side",
      "Considers content staleness and corpus coverage as root causes"
    ]
  },
  {
    type: "mc",
    topic: "Query rewriting",
    q: "In a chat interface, which query-rewriting technique is almost always worth its cost?",
    options: [
      { t: "Contextualising follow-ups so pronouns and references resolve into a standalone question", correct: true, why: "Without it, \"what about for children?\" retrieves nothing useful — the query has almost no retrievable content on its own." },
      { t: "HyDE — generating a hypothetical answer and embedding that", why: "Sometimes valuable, but gains vary a lot by corpus. Measure before adopting." },
      { t: "Multi-query — generating three variants and fusing", why: "Adds latency and cost for a corpus-dependent gain. Add it deliberately, not by default." },
      { t: "Translating the query into several languages", why: "Only relevant for a multilingual corpus." }
    ]
  }
]);
