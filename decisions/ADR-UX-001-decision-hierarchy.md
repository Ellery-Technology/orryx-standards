# ADR-UX-001: The Decision Hierarchy

**Status:** Accepted (declared by Alex, 2026-07-21)
**Applies to:** Every Orryx venture — Pillarworks, Triora, Orryx products, and all future ventures.

> **Proposed clarification · [REQUIRES HUMAN REVIEW]** — The following revisions to rules 3–6 take effect with [ADR-STACK-004](ADR-STACK-004-ai-delivery.md). Existing limits on permission, privacy, human approval and retention continue to apply.

## Principle

> Every unnecessary human action is a product failure.

Whenever a human is required to act, the system must attempt to move the interaction **down** this hierarchy before shipping it:

```
Level 0   AI completes automatically.            (No human involvement.)
Level 1   AI completes and informs the user.
Level 2   AI recommends one option.              (User clicks Approve.)
Level 3   AI presents 2–3 ranked options.        (User selects one.)
Level 4   Human provides missing context.        (AI completes the work.)
Level 5   Human performs the task manually.      (Only when genuinely unavoidable.)
```

The design goal is to push as many interactions as possible toward **Levels 0–2** while preserving transparency and allowing easy review or reversal where appropriate. Products should feel intelligent without taking away user control.

## Rules

1. **Every new interaction must state its level.** Specs, PRs, and design reviews classify each human touchpoint (click, read, type, decide, configure, confirm, search, navigate, wait, remember) with a level and a one-line justification for why it can't be one level lower.
2. **Level 5 requires justification.** Manual work ships only with a written reason it is genuinely unavoidable, and a note on what would move it down (more data, higher confidence, org memory).
3. **Confidence informs presentation.** Calibrate thresholds for each feature. Apply them only within the permissions and review level already granted. High confidence cannot authorise an action.
4. **Memory has a scope.** Reuse current preferences only for an authorised purpose, tenant and retention period. Respect revocation and corrections. Ask again when evidence is stale or missing.
5. **L2/L3 card contract.** Show the recommendation, sources, basis for confidence, expected impact, uncertainty, alternatives and approval, rejection or edit controls. An edit requires a fresh decision.
6. **Reversibility limits autonomy.** Require known recovery for L0/L1. Irreversible or outward-facing actions cap at L2 and require explicit human approval bound to the exact action. A stricter local rule always applies.

## Consequences

- Reviews (design, code, product) may block a feature for shipping an interaction at a higher level than necessary.
- "Add a settings page / form / wizard" is a smell — the default answer is infer, remember, or recommend.
- Instrumentation should track level distribution per workflow so automation % is measurable over time.
