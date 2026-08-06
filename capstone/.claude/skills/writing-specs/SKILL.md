---
name: writing-specs
description: Writes and reviews feature specifications, acceptance criteria and architecture decision records before implementation. Use when the user asks for a spec, an ADR, acceptance criteria, or a plan for a feature, or when they ask you to build something non-trivial that has no spec yet.
---

# Writing specs

The full reference is `AI-Training/spec-driven.html`. This is the operative
part: what to produce, and what to refuse to produce.

## Match ceremony to reversibility

Do not write a spec for everything. Say so when one isn't warranted.

| Change | What "spec" means |
|---|---|
| Typo, log line, dependency bump | nothing |
| Bug fix | a failing test — that IS the spec |
| Small feature, one file | three lines: what, why, how we'll know |
| Multi-module feature | the feature spec below |
| Expensive to reverse | an ADR |
| Anything an agent implements unsupervised | spec AND tests first, always |

## Feature spec sections

Problem · Why now · Proposal · **Not doing** · Acceptance criteria ·
Failure behaviour · Out-of-scope risks · Open questions.

Two of these carry most of the value and are the two people skip:

- **Not doing** — the adjacent things a reader will assume are included.
  Never omit this section.
- **Open questions** — mark blocking ones BLOCKING. Ask them rather than
  choosing for the user.

## Acceptance criteria

Every criterion must be checkable by someone else without asking the author.
Reject and rewrite anything that is an adjective.

- BAD: "should be fast", "handle errors gracefully", "make it robust"
- GOOD: "p95 under 800ms at 20 concurrent requests"
- GOOD: "on a 429, retry 3x with full jitter, then surface a typed error"
- GOOD: "recall@5 >= 0.85 on golden/clinical_qa_v1, up from 0.71"

Each criterion should become one named test. Write them in
given/when/then form where the behaviour is conditional.

Always include the failure case, not just the happy path. For anything
involving a model, state explicitly what happens when it does not know.

## ADRs

Only for decisions that are expensive to reverse. Sections: Context ·
Options considered (including "do nothing") · Decision · Consequences ·
**Revisit when**.

The rejected options are the point. "Rejected" is not a reason — give the
specific one. Without a "Revisit when" trigger, an ADR quietly becomes
permanent.

## Order of work

1. Spec — the human decides what.
2. Plan — you draft the file list, order, risks, and **anything ambiguous
   you would otherwise have to guess at**. List those rather than choosing.
3. Failing tests — one per criterion. Show they fail for the right reason.
4. Implementation — only now.
5. Verify against the spec: for each criterion, where it is implemented,
   which test covers it, or that it is not done. Then list anything you
   built that the spec did not ask for.

Never skip 2 or 3 when the user asked for a spec-driven change.

## Rules

- If the spec contradicts the codebase, say so. Do not resolve it silently.
- Never modify a test to make it pass. If a test looks wrong, stop and say so.
- If you cannot name who is affected by the problem, say so — there may not
  be a problem worth solving.
- Do not specify the implementation in the spec. Name behaviour, not classes.
- One page. A spec nobody reads is worse than none, because it manufactures
  the appearance of agreement.
