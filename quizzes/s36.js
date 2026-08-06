QUIZ.register("s36", [
  {
    type: "mc",
    topic: "Cache isolation",
    q: "Your LLM cache is keyed on the question and model only. What's the security consequence?",
    options: [
      { t: "Org B can receive an answer generated from org A's documents — a cache hit bypasses every other isolation layer", correct: true, why: "The most commonly missed multi-tenancy leak. Database filters, retrieval ACLs and row-level security are all irrelevant if the answer comes from cache." },
      { t: "Nothing — the cache only stores public answers", why: "It stores whatever was generated, including from restricted sources." },
      { t: "The cache hit rate will be too low", why: "It'll be too high, and dangerously so." },
      { t: "Redis will run out of memory", why: "A capacity concern, not the issue here." }
    ]
  },
  {
    type: "mc",
    topic: "Token storage",
    q: "Where should a browser store the access token?",
    options: [
      { t: "In memory only — never localStorage, which any script on the page can read", correct: true, why: "localStorage turns any XSS bug into full account compromise. The refresh token goes in an httpOnly Secure SameSite cookie so JavaScript can't reach it either." },
      { t: "localStorage, so it survives a page refresh", why: "Convenience at the cost of making XSS catastrophic. Use the refresh token to re-obtain it instead." },
      { t: "sessionStorage, which is more secure than localStorage", why: "Still readable by any script on the page — the same vulnerability with a shorter lifetime." },
      { t: "A non-httpOnly cookie so the frontend can read it", why: "Readable by scripts, which defeats the main protection a cookie offers." }
    ]
  },
  {
    type: "mc",
    topic: "JWT revocation",
    q: "How do you make stateless JWTs revocable without reintroducing a growing state table?",
    options: [
      { t: "Keep access tokens short-lived (~15 min) and hold revocation entries in Redis with a matching TTL", correct: true, why: "The revocation entry only needs to outlive the token, so it self-expires. Stateless on the hot path, real logout when needed." },
      { t: "Store every issued token in a database and check it on each request", why: "That's just sessions with extra steps, and the table grows without bound." },
      { t: "You can't — JWTs are inherently unrevocable", why: "A common claim, and the short-TTL plus revocation-list pattern solves it cheaply." },
      { t: "Rotate the signing key whenever a user logs out", why: "That invalidates every user's token, not one." }
    ]
  },
  {
    type: "multi",
    topic: "Permission layers",
    q: "Why isn't role-based access alone sufficient for a RAG system? (Select all that apply.)",
    options: [
      { t: "A role says what kind of user someone is, not which specific documents they may see", correct: true, why: "\"Nurses can use the assistant\" tells you nothing about 40,000 documents with different sensitivities." },
      { t: "Per-document ACL groups are needed in the retrieval query itself", correct: true, why: "And filtered before ranking, so restricted chunks are never read." },
      { t: "Tenant isolation is a separate concern from role", correct: true, why: "Cross-tenant leakage is a different and worse failure than over-broad role permissions." },
      { t: "Documents within one org can legitimately have different audiences", correct: true, why: "HR files, restricted research, other departments' policies." },
      { t: "Roles cannot be represented in a JWT", why: "They can, and are — the claim is fine; the granularity is the issue." }
    ]
  },
  {
    type: "tf",
    topic: "Prompt-based authorisation",
    q: "Telling the model in the system prompt which patients a user may access is an acceptable authorisation control.",
    answer: false,
    why: "Anything expressible in a prompt can be argued with by other text in the context, including retrieved documents. Entitlement comes from verified token claims and is enforced in the query and the tool executor — the model is never consulted about permissions."
  },
  {
    type: "mc",
    topic: "Separation of duties",
    q: "Why prevent a user from approving their own agent-run request?",
    options: [
      { t: "Self-approval defeats the purpose of an approval gate — it's a standard control in any process with one", correct: true, why: "Four lines of code, and it signals you've thought about the process the software sits inside rather than just the software." },
      { t: "It prevents a race condition in the database", why: "Not a concurrency issue." },
      { t: "Approvals must always be asynchronous", why: "Timing isn't the point; independence is." },
      { t: "It reduces the audit log size", why: "Irrelevant." }
    ]
  },
  {
    type: "mc",
    topic: "Spend caps",
    q: "Why can a single request slightly overshoot the daily spend cap?",
    options: [
      { t: "You can't know a call's cost until it completes, so the check is against spend so far — cap max_tokens to bound the overshoot", correct: true, why: "Check before, record after. Bounding max_tokens makes the worst-case overshoot known rather than unlimited." },
      { t: "Redis counters are eventually consistent", why: "INCRBYFLOAT is atomic; that's not the cause." },
      { t: "The cap only applies to the next day", why: "It applies to the current day's accumulated spend." },
      { t: "It shouldn't be possible at all", why: "It's inherent to checking before a cost you can't yet know." }
    ]
  },
  {
    type: "mc",
    topic: "Audit log content",
    q: "What should the audit log record when a user views a document?",
    options: [
      { t: "Actor, action, document id, request id, timestamp — a reference, never the document's contents", correct: true, why: "An audit log containing PHI is a second copy of your most sensitive data, usually with weaker access controls than the primary store." },
      { t: "The full document text, so the audit is self-contained", why: "Creates exactly the duplicate-PHI problem to avoid." },
      { t: "Just the timestamp, to minimise stored data", why: "Useless for audit — you can't answer who saw what." },
      { t: "Nothing — document views are too high-volume to log", why: "Access to sensitive records is precisely what audit exists for." }
    ]
  },
  {
    type: "short",
    topic: "Proving isolation",
    q: "A security reviewer asks how you know tenants can't see each other's data. What do you show them?",
    model: "A test suite covering every path a leak could take, running in CI on every push with no model calls so it's fast and can never be skipped. Direct API access: fetch org B's resource with org A's token and assert a 404 rather than a 403, so existence isn't confirmed to someone probing ids. Retrieval: seed a restricted chunk and assert it never appears in citations for a user lacking the ACL group. Database: run a query that deliberately omits the org filter and assert row-level security returns nothing, which is what proves the second layer actually works rather than merely being enabled. Cache: same question from two orgs must produce two entries, since a shared key bypasses everything else. Object storage: attempt to fetch another tenant's file URL. And I'd point out that logs and traces contain prompts, so they need the same access controls as the database — that's the one most often overlooked. Then the audit log, so if isolation ever did fail we could establish exactly what was accessed.",
    rubric: [
      "Names multiple paths: API, retrieval, database, cache, storage",
      "404 rather than 403 on ownership checks",
      "Tests RLS with a deliberately buggy query",
      "Includes the cache key as an isolation boundary",
      "Mentions logs/traces and the audit trail"
    ]
  },
  {
    type: "mc",
    topic: "Build vs buy",
    q: "What's the strongest argument for using a hosted identity provider?",
    options: [
      { t: "Auth has a long tail of security detail — MFA, lockout, breach detection, SSO — and building it spends your effort in the wrong place", correct: true, why: "Enterprises will require SSO/SAML, which is a substantial project alone. \"We built our own auth\" doesn't impress a security reviewer." },
      { t: "It's cheaper at all scales", why: "Not always — the argument is security and time, not cost." },
      { t: "It removes the need for authorisation logic", why: "It handles authentication; authorisation is still entirely yours." },
      { t: "It guarantees regulatory compliance", why: "It helps, but compliance is broader than authentication." }
    ]
  }
]);
