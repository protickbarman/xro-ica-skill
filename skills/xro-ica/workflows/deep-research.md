# Deep research workflow

1. **Question lock:** formulate one falsifiable technical question and define out-of-scope areas.
2. **Evidence inventory:** list exact files/samples and versions; note missing inputs.
3. **Lead generation:** search names, exports, imports, callers, strings and references. Leads are not conclusions.
4. **Implementation inspection:** read the relevant function/class and surrounding control flow.
5. **Relationship tracing:** inspect dependencies, callers, state reads/writes and event triggers.
6. **Cross-check:** compare other bundles, runtime config and sanitized request/response samples.
7. **Alternative explanations:** record at least one plausible alternative for ambiguous behavior.
8. **Confidence assignment:** verified only when direct implementation or multiple independent evidence sources support the claim.
9. **Output:** use the standard report format in `SKILL.md`.
10. **Memory update:** add durable claims, source references, limitations and unresolved questions.
