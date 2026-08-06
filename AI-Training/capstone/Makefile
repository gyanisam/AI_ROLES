.PHONY: help setup test demo agent trajectory extract guardrails redteam eval gate contract curate profile ingest mcp ml film clean

help:
	@echo "make setup       create the venv and install (core only, no API key)"
	@echo "make test        run the test suite"
	@echo "make demo        end-to-end RAG answers with citations"
	@echo "make agent       agent run that pauses at the approval gate"
	@echo "make trajectory  t9: evaluate the agent's PATH, not just its answer"
	@echo "make extract     structured extraction + quote verification"
	@echo "make guardrails  the four guardrail actions"
	@echo "make redteam     t13: attack the guardrails, gate on containment"
	@echo "make eval        the evaluation harness"
	@echo "make gate        t12: eval + fail if below evals/thresholds.json"
	@echo "make contract    t11: reject bad documents at the door, with a reason"
	@echo "make curate      t14: build a fine-tuning dataset (curation, not training)"
	@echo "make profile     the seven data-profiling checks"
	@echo "make ingest      ingestion pipeline: add, update, delete, answerability"
	@echo "make ml          classical baseline + a planted leakage trap (needs .[ml])"
	@echo "make film        the shot list and the film budget"
	@echo "make mcp         run the MCP server on stdio (needs .[mcp])"
	@echo ""
	@echo "Everything above runs offline. No API key required."

setup:
	python3 -m venv .venv
	./.venv/bin/pip install -q --upgrade pip
	./.venv/bin/pip install -q -e ".[dev]"
	@echo "done. try: make test && make demo"

test:       ; ./.venv/bin/pytest -q
demo:       ; ./.venv/bin/python -m careassist.cli demo
agent:      ; ./.venv/bin/python -m careassist.cli agent
trajectory: ; ./.venv/bin/python -m careassist.cli trajectory
extract:    ; ./.venv/bin/python -m careassist.cli extract
guardrails: ; ./.venv/bin/python -m careassist.cli guardrails
redteam:    ; ./.venv/bin/python -m careassist.cli redteam
eval:       ; ./.venv/bin/python -m careassist.cli eval
gate:       ; ./.venv/bin/python evals/run_eval.py --gate
contract:   ; ./.venv/bin/python -m careassist.cli contract
curate:     ; ./.venv/bin/python -m careassist.cli curate
profile:    ; ./.venv/bin/python -m careassist.cli profile
ingest:     ; ./.venv/bin/python -m careassist.cli ingest
mcp:        ; ./.venv/bin/pip install -q -e ".[mcp]" && ./.venv/bin/python mcp/server.py
ml:         ; ./.venv/bin/pip install -q -e ".[ml]" && ./.venv/bin/python -m careassist.ml.readmission
film:       ; ./.venv/bin/python studio/style.py --budget

clean:
	rm -rf .venv .pytest_cache .coverage evals/RESULTS.json evals/finetune
	find . -name __pycache__ -type d -prune -exec rm -rf {} +
