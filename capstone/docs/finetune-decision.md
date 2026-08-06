# Fine-tuning decision memo — CareAssist (Stage 82-83, t14)

A one-page record of a decision that is usually made by momentum. Fill the
blanks for a real project; the CareAssist answers are filled in as the worked
example.

## 1. What would we fine-tune, and instead of what?

Fine-tuning competes with **prompting** and **retrieval**, and loses most of
the time. State the alternative explicitly.

- CareAssist: the task is *answer clinical questions grounded in current
  guidelines, with citations*. That is a **retrieval** problem — the facts
  change (a guideline is retracted, Stage 50's delete case) and the answer
  must cite its source. Fine-tuning bakes facts into weights: no citation,
  and stale the moment a guideline updates. **Decision: do not fine-tune the
  answering model.**

## 2. The three times it IS the right answer (Stage 53)

Fine-tune when you need one of:
1. **A consistent output format or behaviour** a prompt can't reliably hold.
2. **A specialised classification** with thousands of labels, where a tuned
   small model beats a prompted large one on cost and latency.
3. **Cost at scale** — distilling a large-model behaviour into a small model
   for high-volume, stable tasks.

CareAssist's *urgency classifier* (routing outreach notes) is the one
component that fits case 2 — narrow, stable, high-volume, no citation needed.
So the curation pipeline here targets **that**, not the RAG answerer.

## 3. Data readiness (Stage 61 applied to training data)

- Enough labelled examples? A rule of thumb is low-thousands for a small
  classifier; CareAssist's synthetic corpus is far too small — **noted as the
  blocker**, honestly. The pipeline is real; the volume is a demo.
- Grouped split so no document straddles train and eval (`curate.py`). This is
  the fine-tuning form of the Stage 58 leakage trap.
- No PII in training data — filtered in `curate.py`; fine-tuning on
  identifiable data bakes it into the weights unrecoverably.
- Dedup — near-duplicates inflate apparent dataset size and teach nothing.

## 4. How we'd evaluate the tuned model

Against the SAME held-out eval set every candidate sees, on the metric the
task is graded by (Stage 84) — not on training loss, which measures
memorisation. For the urgency classifier: per-class recall, because missing an
urgent case is the expensive error (Stage 61's threshold logic).

## 5. The retraining loop (Stage 85)

A tuned model is not done. It drifts as case mix changes; plan the retraining
cadence and the trigger (per-class recall dropping below the gate) at ship
time, funded as delivery — not discovered when someone complains.

## Decision

**Do not fine-tune the answerer (use RAG). Fine-tuning is justified only for
the urgency classifier, and is blocked today on label volume.** The artefact
that demonstrates the skill is the curation pipeline (`ml/curate.py`) and this
memo — dataset discipline is the fine-tuning skill that transfers; owning a
GPU is not.
