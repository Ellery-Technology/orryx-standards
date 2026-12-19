# Delivery record

Use the owning issue, specification or design record. Keep one copy and link it from each change. A small fix can use a single row. Split parallel work by ownership and dependencies.

## Requirement

- ID, accountable owner, intended user, outcome and excluded actions
- Current baseline, success measure, threshold and failure that must stop release
- Owners of affected repositories and authorised scope of work

## Specification

- Interface, permitted inputs and effects, error handling, dependencies and rollback
- Test command, expected positive result, negative case, exact build and evidence location
- Accepted standards revision actually loaded by each runner, stronger local rules and [language decision](LANGUAGE_REVIEW.md) where applicable
- For AI changes, link the [capability contract and acceptance evidence](../decisions/ADR-STACK-004-ai-delivery.md). Include data rights, approved routes, versions, stop authority, manual fallback and the baseline and candidate results.

## Swarms

Start each row when its inputs and permissions are available. Give each change one writer. Assign a separate reviewer. Share only approved references across project boundaries.

| Requirement | Owner and write scope | Needs | Output and handoff | Proof and reviewer | State |
|---|---|---|---|---|---|
| | | | | | ready / active / blocked / verified |

Record the specific missing input for a blocked row and continue independent work. Recheck the integrated revision. Distinguish local tests, required CI, release approval and observed deployment. A passing local check establishes only the result it exercised.
