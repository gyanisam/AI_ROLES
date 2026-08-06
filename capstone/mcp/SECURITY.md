# CareAssist MCP server — security notes (Stage 69, t10)

An MCP server is an integration surface: every client that connects inherits
whatever this file gets wrong. These are the decisions, each with the failure
it prevents.

## 1. Authorisation is fixed in the server, never taken as an argument

No tool accepts `user_id`, `groups`, `role` or any other caller-identity
parameter. The session (which groups the caller may read as) is constructed in
`server.py` at startup.

**Why:** tool arguments are model output, and model output is influenced by
everything in the model's context — including retrieved documents. A tool
signature like `search(query, groups)` means a poisoned document can escalate
its own privileges by talking the model into passing `groups=["hr","exec"]`.
This is enforced mechanically: `tests/test_mcp_server.py` fails if any tool
schema grows an identity-shaped parameter, and the repo-level
`verify.py --code` re-checks it (`tool-arg-authz`).

## 2. ACL filtering happens inside the ranking query

`ChunkStore.scoped` applies group/currency filters *before* top-k, never
after. Filtering after ranking lets a restricted chunk displace a permitted
one — the caller sees fewer results and never learns why, and a change in
corpus composition can silently leak titles or snippets.

## 3. Read-only by design

Both tools are reads. There is deliberately no write-capable tool on this
surface: a write tool exposed over MCP would execute under whatever approval
model the *client* implements, which this server cannot verify. Writes stay in
the in-process agent (`agents/tools.py`), where the approval gate is ours.

## 4. Retrieved text is data, not instructions

Results are returned as quoted excerpts with source attribution. Clients are
expected to wrap them as untrusted content (`guardrails/injection.py`
provides `wrap_untrusted`); this server never embeds imperative framing around
document text.

## 5. stdout is the protocol channel

The server logs to stderr only. Anything printed to stdout corrupts the
JSON-RPC stream — the classic first-hour MCP bug (Stage 68).

## 6. The manifest is tested, not aspirational

`manifest.json` lists the tools and their parameters. A test asserts the
manifest matches what `server.py` actually registers, so the document that
clients and reviewers read cannot drift from the code.

## Known limitations (stated, not hidden)

- stdio transport only; no network exposure and therefore no TLS/auth story —
  by scope, not oversight. An HTTP deployment would need bearer auth, rate
  limiting and per-client sessions before anything else.
- The demo session is a fixed clinical-group reader. Multi-tenant use requires
  one server process (or one session) per principal — never a shared process
  that switches identity on request.
