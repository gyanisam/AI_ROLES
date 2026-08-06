# AI-ready

A multi-role AI training site. Open `AI-Training/index.html` (or run `AI-Training/run.sh`) and pick your target AI role — the home page shows each role as a card, and selecting one reveals the ordered track flow, curated materials, practical scenarios and interview preparation for that role.

Roles covered: AI Solution Engineer, AI Program / Delivery Manager, AI Product Manager, AI Engineering Manager, Solutions Architect / Forward-Deployed Engineer, AI Data Engineer, MLOps / AI Platform Engineer, AI Business Analyst / Consultant, ML Engineer / Researcher.

Everything is plain HTML/CSS/JS — no build step, works over `file://`. Progress lives in your browser's localStorage (export it from the Progress page).

## Project knowledge graph (Graphify)

The repo includes [Graphify](https://graphify.net/) so AI coding assistants can query a knowledge graph of the project instead of grepping it.

- Skill installed at `~/.claude/skills/graphify` — type `/graphify .` in Claude Code.
- Local CLI: `.graphify-venv/bin/graphify` (Python venv at repo root).
- Generated output in `graphify-out/`: `graph.html` (interactive map), `graph.json` (queryable graph), `GRAPH_REPORT.md`.

The current graph is **code-only** (AST, no API key needed). To also extract concepts from the 90+ HTML/Markdown docs and PDFs, set an LLM API key (e.g. `ANTHROPIC_API_KEY`) in your shell and re-run:

```bash
.graphify-venv/bin/graphify . --update
```
