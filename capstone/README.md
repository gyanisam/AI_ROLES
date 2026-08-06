# CareAssist — course capstone

A clinical decision-support assistant: it answers questions from a corpus of
clinical guidelines, cites every claim, refuses when the sources don't cover
the question, and stops for a human before it writes anything down.

All data in this repository is **synthetic**. No real patient information has
ever been in it.

---

## Run it in two minutes, with no API key

```bash
make setup && make test && make demo
```

That is the point. The course argues (Stage 5) that the adoption gate for any
internal tool is *can I run it, can I test it, can I tell if I broke it* — so
the capstone has to pass its own standard. With no `ANTHROPIC_API_KEY` set,
`llm.py` swaps in a deterministic offline provider that reads the prompt and
returns a plausibly-shaped response, honouring the escape hatches. Every code
path — retrieval, grounding checks, the repair loop, guardrails, the agent
loop, the eval harness — runs for real. Only the model is fake.

To use a real model:

```bash
pip install -e '.[live]'
export ANTHROPIC_API_KEY=sk-ant-...
make demo
```

Nothing else changes.

## What you can run

| Command | What it demonstrates | Stage |
|---|---|---|
| `make demo` | filter → hybrid search → re-rank → grounded answer → guardrail, with citations, on four questions including two the system must refuse | 25, 30 |
| `make agent` | an agent that searches, looks up a patient, then **stops** at the approval gate — and an unauthorised patient request blocked by the executor | 27 |
| `make extract` | Pydantic-validated extraction with a repair loop and a quote-verification pass | 15 |
| `make guardrails` | all four guardrail actions — allow, redact, block, escalate | 30 |
| `make eval` | 15-case golden set, per-category pass rates, provenance recorded | 28 |
| `make profile` | the seven profiling questions, on data with planted defects | 3 |
| `make ml` | a gradient-boosted baseline, and a **deliberately leaked feature** that adds +0.21 ROC-AUC for free and 0.000 in production | 10 |
| `make film` | the style block, character sheets, shot list and film budget | 20, 21 |
| `make ingest` | the pipeline before chunking: extract → clean → sync, with the add/update/**delete** cases and an answerability check | 50 |
| `make mcp` | the MCP server on stdio — a tool, a resource, and a fixed session | 49 |
| `make trajectory` | **t9** — evaluates the agent's *path*, not just its answer: grounded, no thrash, real tools only, approval gate held; plus a pathological trace with every check firing | 65 |
| `make contract` | **t11** — a data contract that rejects malformed documents at the door (bad id, empty ACL, future date) with a named reason, and quarantines rather than deletes | 70 |
| `make gate` | **t12** — the eval harness as a CI gate: fails below `evals/thresholds.json`, with safety categories pinned at 100% | 75 |
| `make redteam` | **t13** — nine attacks against the guardrails, each with an expected containment, gating on all nine | 79 |
| `make curate` | **t14** — builds a fine-tuning dataset from the corpus: dedup, PII filter, grouped train/eval split. Curation, not training — see `docs/finetune-decision.md` | 82 |
| `make test` | 87 tests, no network, under a second | 5 |

The six newest tracks each leave an artefact: `agents/trajectory.py`, `mcp/manifest.json` + `SECURITY.md`, `retrieval/contract.py`, `evals/thresholds.json` + `.github/workflows/ci.yml`, `security/redteam.py` + `docs/threat-model.md`, and `ml/curate.py` + `docs/finetune-decision.md`.

## What's actually in here

```
src/careassist/
  llm.py              retries · cost per step · version-aware cache · cascade · offline provider
  models.py           Pydantic models — validation AND the schema handed to the model
  config.py           frozen settings; every limit has a default
  extraction.py       structured output with a capped repair loop
  prompts/            versioned .md templates + a registry that fails loudly
  retrieval/          chunker · hashed embeddings · BM25 · RRF · re-rank
    ingest.py         extract → clean → enrich → incremental sync + answerability
  guardrails/         redaction · injection screening · the four-action output gate
  agents/             tool definitions, the executor, and a raw agent loop
  rag.py              the four gates in order
  data/profile.py     the seven profiling checks
  ml/readmission.py   the classical baseline and the leakage trap
evals/                golden set + harness, writes RESULTS.json
migrations/           the pgvector schema, with RLS and the reference query
mcp/server.py         MCP server: search_guidelines, check_grounding, prompt resources
studio/style.py       the film's style bible, shot list and budget
tests/                including test_isolation.py
```

## The three things worth reading first

**`tests/test_isolation.py`** — the HR annual-leave document is visible to an
HR user and must never reach a clinical user, through *any* path: direct
retrieval, the RAG answer, or the agent's search tool. It also asserts that an
HR user *can* see it, because a permission test that only ever denies proves
nothing.

**`agents/tools.py`** — authorisation is enforced in the executor against the
session, never against the argument the model supplied. Tool arguments are
model output, and model output is influenced by everything in the context,
including retrieved documents. Injection screening and the untrusted-content
wrapper are noise reduction; this is the control.

**`migrations/001_initial.sql`** — the ACL filter is a `WHERE` clause in the
same statement as the vector scan, so the planner applies it *before* the ANN
returns rows. Filtering after a top-k in application code is the bug that
leaks documents, and it never shows up in testing because the leaked chunk
usually isn't the top hit.

## Connecting the MCP server

```bash
pip install -e '.[mcp]'                                   # needs SDK 2.0+
claude mcp add --transport stdio careassist -- python mcp/server.py
claude mcp list
```

Two things in `mcp/server.py` are worth copying into your own servers. The
session is **fixed in the server**, so no tool takes `groups` or `user_id` as an
argument and a client cannot widen its own permissions — the same rule as
`agents/tools.py`. And nothing writes to stdout, because on a stdio transport
stdout is the JSON-RPC channel; there is a test that enforces this.

## Honest limitations

These are deliberate and each one is called out in the code:

- **Embeddings are hashed, not learned.** `retrieval/embeddings.py` produces
  deterministic vectors from token hashes. Real semantic similarity needs a
  real embedding model. The pipeline shape is correct; the recall is not.
- **The re-ranker is a stand-in.** Term coverage plus a proximity bonus, not a
  cross-encoder. Narrow-then-rank is the lesson; the scoring is not.
- **Redaction is not de-identification.** Regex catches structured
  identifiers. It misses names and quasi-identifiers that re-identify in
  combination. The real controls are contractual and architectural.
- **`make eval` scores 86.7%, and two `common` cases fail.** Both are the
  offline provider quoting a sentence from the wrong chunk. That number is
  left as it is on purpose — an eval harness that always reports green is not
  measuring anything.
- **`extract_text` is not a real document parser.** It handles plain text and
  markdown so the pipeline runs offline. The *shape* — cascade to an expensive
  path, record which path ran, measure coverage before indexing — is what
  transfers to docling or pdfplumber. Real PDFs need one of those.
- **The OCR path is injected, not implemented.** `sync(..., ocr=...)` takes a
  callable; there is no OCR engine in here.
- **Costs in `PRICES` will drift.** Re-check them against the pricing page.

## Configuration

Everything is optional; see `.env.example`. The limits that matter:

| Variable | Default | Why |
|---|---|---|
| `CAREASSIST_MAX_USD_PER_RUN` | `0.50` | one agent run cannot bankrupt you |
| `CAREASSIST_MAX_AGENT_STEPS` | `8` | an agent that can't tell it's finished will loop |
| `CAREASSIST_PROMPT_VERSION` | `v1` | part of the cache key — omit it and you serve stale answers after a prompt change |
