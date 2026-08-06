---
name: careassist-conventions
description: The conventions and invariants of the CareAssist codebase — prompt versioning, escape hatches, where authorisation is enforced, and what counts as done. Use when editing anything under src/careassist, adding a prompt, adding a tool, or changing retrieval or guardrail behaviour.
---

# CareAssist conventions

These are the decisions new contributors get wrong. Each one has a test.

## Prompts

- Prompts live in versioned files under `src/careassist/prompts/<name>/vN.md`.
  Never inline strings, never edited in place — a change means a NEW version
  file, because the version id goes into cache keys, traces and eval records.
- Every prompt MUST contain one of the strings in `registry.ESCAPE_HATCHES`.
  Without a permitted way to decline, the model's only available behaviour is
  to invent. `test_every_prompt_offers_an_escape_hatch` enforces this.
- `registry.render()` fails loudly on a missing placeholder. Do not add a
  fallback — a silently unfilled `{slot}` is a nasty production bug.

## Authorisation

- Enforced in `agents/tools.py::execute`, against the **session**, never
  against a tool argument. Tool arguments are model output, and model output
  is influenced by everything in context including retrieved documents.
- The same rule applies in `mcp/server.py`: the session is fixed in the
  server and no tool takes `groups` or `user_id` as a parameter.
- Retrieval filters by ACL, currency and date INSIDE the ranking query
  (`ChunkStore.scoped`), never after top-k. Filtering after ranking lets a
  restricted chunk displace a permitted one, silently.

## Retrieval and ingestion

- New retrieval behaviour needs a case in `evals/golden/` before it is done.
- Re-ingestion must handle all three cases: add, update (delete-then-add,
  never append) and delete. `store.delete_doc` also decrements document
  frequencies — skipping that skews BM25 with no error.
- Measure answerability separately from retrieval. If the content is not in
  any chunk, no retrieval change can help.

## Output

- Every quoted span in an answer is verified against the retrieved text
  (`verify_quotes`). It is a string search, costs nothing, and catches the
  highest-risk hallucination.
- The guardrail has four actions — allow, redact, block, escalate. Do not
  reduce it to allow/block; a proportionate guardrail is one that does not
  get switched off.

## Offline first

- Everything must run with no `ANTHROPIC_API_KEY`. If you add a code path
  that requires the network, add an offline branch in `llm.py` too.
- `make test` must stay under a second and require no network.

## Done means

Tests pass, a golden case exists if behaviour changed, and `make demo`
still runs clean.
