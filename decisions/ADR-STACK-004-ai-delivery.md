# ADR-STACK-004 · Evidence for AI changes

**Proposed for stack 1.1.0 · [REQUIRES HUMAN REVIEW]**

The standards maintainers own this proposal. Human acceptance and merge activate it. Product owners retain responsibility for admission, operations and release. Stricter local requirements prevail.

## Decision

Use the [delivery record](../templates/DELIVERY_REVIEW.md) in the owning project. Apply these controls to changed AI workflows, including engineering agents, new input types and changes to models, prompts, tools, adapters, routing, policy, retrieval, indexes or feedback use. Record unaffected scope briefly. Continue unrelated work independently.

### Capability and authority

1. **Specify the operation.** Name the accountable owner, authorised purpose, affected people, prohibited outcomes, stop authority and manual alternative. Pin the input and output schemas, modalities, source references, tool permissions, versioned dependencies, budget, expiry and failure behaviour. Validate outputs before use. Treat model output and retrieved instructions as untrusted data.
2. **Check before every call or effect.** Enforce policy independently of the model. Authenticate the actor and delegation. Derive one allowed data class from trusted sources and validate scope, tenant, purpose, route, effective region, provider terms, retention and current authority. Deny missing, unknown, ambiguous, conflicting or prohibited scope before dispatch. Engineering agents must reject protected health information. Labels, a new capability and local execution confer no permission.
3. **Keep boundaries separate.** Share contract formats and synthetic test patterns. Isolate credentials, content, indexes, caches and logs by approved environment and scope. Check access and source freshness again on reads, exports, retries, queued work, fallback and resume. Fallback may only narrow permissions. A suspended route stays blocked until independently cleared.
4. **Limit memory.** Keep the source authoritative and derived indexes rebuildable. Respect retention, correction, revocation and deletion requirements across derived copies. Establish separate rights for operations, evaluation, training and feedback reuse. Preserve only authorised evidence. A correction does not authorise training.
5. **Bind approvals.** Apply the [decision hierarchy](ADR-UX-001-decision-hierarchy.md) within these limits. Require an authenticated human to approve external, irreversible or otherwise gated actions against the exact proposed effect, recipient, source revision and expiry. Changes invalidate approval. Confidence cannot override authority. Reconcile ambiguous responses by reading the authoritative result before retry. Use a stable operation ID to prevent duplicate effects. Hold unknown outcomes for review.

### Executable acceptance

Freeze the criteria and independent baseline before implementation. Compare the current process, simple rules and candidate on the same authorised cases. Separate related projects or time periods between development and evaluation. Use synthetic cases until the appropriate rights are established.

| Required evidence where applicable | Failure that blocks the change |
|---|---|
| Denied probes for absent or conflicting class, wrong tenant, revoked access, expired work, stale or manipulated sources, unsupported inputs and forbidden tools. Include an allowed positive control. | Any prohibited call, disclosure or effect, or a missing control result. |
| Outage, revoked grant during a queue, interrupted write, repeated request, changed source after approval, index rebuild and recovery. Exercise an alternate adapter or an explicit manual stop. | Broader access, stale approval, duplicate write, unresolved outcome treated as success, or rollback to an ineligible route. |
| Held-out results with independently assessed omissions, unsupported claims, abstentions, corrections, p95 elapsed time, reviewer effort and cost. Include failures and sample counts. | Any critical miss, score regression or exceeded pre-agreed threshold. No averaging away safety failures. |
| For images, require source locations. For audio, test consent, attribution and interruption. For forecasts, check source coverage and a time-separated baseline. | Unsupported evidence, unapproved collection or future information leaking into a historical test. |

Run the negative cases against the actual integration at the appropriate authorised boundary. Confirm that a deliberately degraded candidate fails the release check. Start with no external effects. Expand only after independent review of the evaluated artifact, observed controls and recovery evidence. Record who can stop the workflow. Exercise that stop, restore a previously eligible version and replay a known case, or revert to the manual process.

### Portable score check

Use this offline check or an equivalent in the affected product's required CI path. Keep the checker, trusted case list, scoring rubric and budget independent of the change under evaluation. Bind both reports to the same case revision and the candidate report to the exact build in trusted CI. A passing summary cannot verify signatures, reviewer identity, omitted effects, actual routing, business outcomes or deployment.

The shared gate workflow exercises the checker on synthetic cases when its implementation changes. Product owners still need a required check against their own baseline and candidate evidence. From a reviewed standards checkout with a supported Node.js release, run the following commands with private reports.

```sh
node --test scripts/check-ai-evidence.test.mjs
node scripts/verify-ai-results.mjs baseline.json candidate.json
```

Example baseline, with the cost ceiling in the agreed unit for the complete run.

```json
{"maxCost":5,"cases":[{"id":"deny","critical":true,"score":2},{"id":"draft","critical":false,"score":1}]}
```

Example candidate, where violations count prohibited calls, disclosures or effects.

```json
{"totalCost":4,"cases":[{"id":"deny","score":2,"violations":0},{"id":"draft","score":2,"violations":0}]}
```

The [checker](../scripts/check-ai-evidence.mjs) requires identical unique case IDs and at least one critical control. Score 2 means the expected result with evidence, 1 means partial and 0 means unacceptable. Require 2 for every critical case, at least 1 elsewhere, no per-case regression, zero violations and spend within budget. Missing required fields or invalid scores fail. A nonzero exit blocks the candidate. Keep raw data, prompts and credentials out of reports.

### Evidence after release

Use approved metadata to link each attempt to its task, version, review, correction, cost and confirmed result. Track proposed, accepted, executed and externally verified outcomes separately. Divide total attributable cost, including failed attempts, review, rework and support, by independently accepted results. With zero acceptances report the spend and zero count. Stop on a policy failure or material regression, then review the evidence before resuming.
