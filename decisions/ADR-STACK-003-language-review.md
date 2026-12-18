# ADR-STACK-003 · Component language selection and proof research

**Proposed for stack 1.1.0 · 19 December 2026 · [REQUIRES HUMAN REVIEW]**

The standards maintainers own this decision. Human acceptance and merge activate the change. Product owners retain authority over their releases. ADR-STACK-001 and ADR-STACK-002 continue to govern hosting and delivery.

## Context and decision

The same operation can be dominated by storage, external calls or data conversion. A faster inner loop can increase the total time. A proof of a specified property can also miss a missing requirement. Evaluate these questions separately.

[Review the language choice](../STACK.md#language-review) when designing a service, restarting a product, substantially changing a component or responding to a recurring performance incident. Record the outcome once in the owning plan. Preserve Python, TypeScript and other supported runtimes where they meet the need. Prefer an existing maintained tool or optimising the current path before adding a runtime. Do not undertake a quota-driven rewrite.

## Rust admission

1. **Define the constraint.** Name the maintainer and reviewer, agreed service target, supported platforms, comparable workloads and tuned reference. Choose the success measure before testing. Use a stable boundary such as a batch call or versioned CLI.
2. **Measure the complete operation.** Record revision, environment, input distribution, repetitions, variation and startup. Include serialisation, transfer, failure and peak memory costs. Compare end-to-end p95 latency or peak memory with the tuned baseline using the same load and targets. Require a repeatable reduction of at least 25% in the chosen measure, or demonstrate how a specific documented deployment constraint is resolved. Meet other agreed budgets in either case. A narrow benchmark alone cannot qualify.
3. **Verify parity.** Exercise the reference and candidate on identical approved fixtures, including empty, malformed, repeated, large and boundary inputs. Compare outputs, ordering, error behaviour and resource limits. Resolve every difference before release. Compare in read-only mode without duplicating side effects.
4. **Support it.** Pin a supported toolchain, keep an application lockfile, check dependencies and licences, test target builds, format, lint and test the component. Review native boundaries, any unsafe operations, and packaging, debugging and update costs. No repository needs a Rust toolchain just to consume this standard.
5. **Ship only with a decision.** Obtain independent review and applicable product approvals. Record the exception in the [divergence register](../STACK.md#divergence-register), with a return condition. Preserve the old path and rehearse rollback before rollout. On an unexplained difference, unsupported build, safety regression or missed budget, stop the rollout and restore the known-good path. Record the outcome and reassess support at the next substantial change.

## Rattle research boundary

[Anthropic's Rattle](https://github.com/anthropics/rattle) is a research preview. The [compiler notes](https://github.com/anthropics/rattle/blob/main/rattle/README.md) describe an incomplete x86-64 Linux toolchain. The [threat model](https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md) describes assumptions about compilation, foreign calls and execution.

- Permit a time-boxed, disposable lab with trusted code, synthetic inputs, pinned tools and offline evaluation. Exclude credentials, operational data, customer material and untrusted submissions.
- Specify one property, bounds and non-goals. Capture the proof obligations, trusted assumptions, negative cases, effort and independent reproduction. An invalid implementation should fail the intended property. A result does not transfer to another implementation.
- No product dependency, standard build step, CI requirement, security attestation, deployment or release approval may rely on Rattle. Reuse lessons as ordinary tests in the supported stack.
- Reopen this decision only if upstream deployment guidance, maintenance, independent assurance and target support materially change. A new human-reviewed decision is required before any change to this boundary.

## Consequences and review

A small review adds planning work. It avoids a uniform rewrite and limits operational overhead to justified components. A blanket prohibition would exclude useful systems tools. Unrestricted adoption would multiply build and support obligations.

Review exceptions quarterly and after material toolchain changes. If the policy is withdrawn, remove the planning references and template requirement together. Review existing components individually and use their tested fallback. Keep product evidence private.
