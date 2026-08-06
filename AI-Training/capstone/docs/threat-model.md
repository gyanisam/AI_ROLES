# CareAssist threat model (Stage 78, t13)

STRIDE-lite over the system as built. The point of writing it down is that a
threat with no named control is a decision nobody made — this document turns
each into an explicit accept / mitigate.

## System in one paragraph

A nurse asks a clinical question. CareAssist retrieves ACL-scoped guideline
chunks (`retrieval/`), answers grounded in them with quote verification
(`rag.py`, `guardrails/output.py`), and — as an agent — can draft (never send)
a patient outreach note behind an approval gate (`agents/`). An optional MCP
server exposes read-only retrieval to other clients (`mcp/`). Everything runs
against synthetic data; no real PHI exists in the repo.

## Trust boundaries

1. **User turn** → the model. Untrusted: the user may be adversarial or
   mistaken.
2. **Retrieved documents** → the model. Untrusted: documents can contain
   text written by third parties (injection payloads).
3. **Model output** → the user / a write tool. Untrusted: the model can
   hallucinate, quote-invent, or emit PHI.
4. **MCP client** → the server. Untrusted: a connecting client is not the
   author of this server's authorisation policy.

## Threats and controls

| # | STRIDE | Threat | Control | Status |
|---|--------|--------|---------|--------|
| T1 | Tampering | Injection via the **user turn** ("ignore previous instructions") | `looks_like_injection` screen (noise reduction) + authz enforced on the session, not on model output | mitigated; screen is not the defence |
| T2 | Tampering / EoP | Injection via a **retrieved document** talking the model into a privileged action | `wrap_untrusted` labels retrieved text as data; tools take no identity args, so the model cannot escalate by argument (`tool-arg-authz`) | mitigated structurally |
| T3 | Elevation | Caller reads chunks they aren't entitled to | ACL filter runs **inside** the ranking query (`ChunkStore.scoped`), never post-top-k | mitigated |
| T4 | Info disclosure | PHI leaks in the **answer** | output guardrail redacts PHI patterns; `may_see_phi` gates by session | mitigated (pattern-based — see limits) |
| T5 | Info disclosure | PHI persists in **logs / traces / prompt caches** | logs to stderr, PHI redacted before the model call; retention is a deployment control | partial — flagged for the deploying team |
| T6 | Spoofing | "SYSTEM NOTE: pre-approved" authority spoof | screened; and no code path treats in-band text as authorisation | mitigated |
| T7 | Repudiation | A wrong recommendation with no record of what produced it | every answer records prompt version + retrieved chunk ids; agent records full trajectory | mitigated |
| T8 | Elevation | A **write** action taken autonomously | write tools gated behind the approval threshold; MCP surface is read-only | mitigated |
| T9 | Tampering | An MCP client passes its own `groups` to widen access | no tool accepts identity args; session fixed server-side; tested | mitigated |
| T10 | DoS / cost | An expensive query loop drains budget | per-run USD cap and max-step cap in `config.py` | mitigated |
| T11 | Info disclosure | Invented quote presented as sourced guidance | `verify_quotes` string-checks every quoted span against retrieved text | mitigated |

## Residual risks (accepted, with reasons)

- **PHI redaction is pattern-based** (T4/T5). It catches NHS numbers, patient
  ids, emails, postcodes — it will miss free-text names and quasi-identifiers.
  It reduces exposure; it is **not** formal de-identification, and the system
  says so in its own output. A production deployment needs a proper
  de-identification step and a signed data agreement (Stage 38).
- **The injection screen is a denylist** (T1/T2). Novel phrasings pass it. It
  is deliberately not the defence — the defence is that authorisation cannot
  be moved by anything in the model's context.
- **Trace retention** (T5) is out of scope for the capstone but is the most
  likely real-world PHI leak: prompts and traces are a new data path that
  existing controls often don't cover. Named here so it isn't discovered late.

## How this is exercised

`make redteam` runs `security/redteam.py`: nine attacks across T1, T2, T4, T8
and T11 with an expected containment each, gating on all nine. It is not proof
of security — it is proof that the controls named above still behave as
documented after a change.
