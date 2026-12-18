# Component language decision

Use this form in the owning roadmap, design record or issue. Follow [STACK § Language review](https://github.com/Ellery-Technology/orryx-standards/blob/main/STACK.md#language-review) and [ADR-STACK-003](https://github.com/Ellery-Technology/orryx-standards/blob/main/decisions/ADR-STACK-003-language-review.md). Keep private evidence in its approved location.

## Keep the current stack

One entry suffices. Identify the component and owner, state the constraint and why the current runtime meets it, and name an event that would justify review. Stop here unless proposing a trial.

## Rust trial or admission

| Record | Evidence to supply |
|---|---|
| Scope | Owner, reviewer, revision, supported targets, interface and user-visible requirement |
| Alternatives | Existing tool, tuned baseline, rejected options and reasons |
| Test design | Chosen metric, workload sizes and distribution, repetitions, cold and warm costs, variation and other budgets |
| Results | Baseline and candidate p95 or peak memory including conversion. Calculate (baseline − candidate) / baseline for a positive baseline. Require ≥25% or evidence resolving an explicit deployment constraint. |
| Correctness | Output and error comparisons, boundary cases, resource limits, unexplained differences and resolution |
| Support | Toolchain, dependencies, licensing, target builds, tests, native interface and unsafe review |
| Release | Decision, applicable approvals, exception reference, fallback exercise and concrete reversion trigger |

Select keep, profile, trial, adopt or revert. A trial alone confers no permission to ship.

## Separate Rattle experiment

Record a time limit, owner, trusted synthetic example, environment and pinned revision. State the proposition, bounds, omitted properties, assumptions, counterexample, failed mutation and independent reproduction result. Capture tests worth keeping. Close the isolated experiment without introducing product, CI, deployment or assurance dependencies.
