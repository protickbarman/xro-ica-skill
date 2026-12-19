# Evidence verification workflow

## Evidence classes
- `DIRECT_SOURCE`: implementation or configuration directly inspected.
- `CAPTURE`: sanitized request/response or runtime trace supplied by the user.
- `CROSS_REFERENCE`: independent source that corroborates a claim.
- `NAME_HINT`: module/file name only; useful for search, insufficient to verify behavior.
- `INFERENCE`: reasoned explanation that remains unproven.

## Status and confidence
- `VERIFIED`: directly supported by implementation or repeatable fixture evidence.
- `INFERRED`: plausible and supported, but missing direct proof.
- `UNVERIFIED`: lead or claim awaiting inspection.
- `CONFLICTED`: credible sources disagree.
- `UNKNOWN`: evidence is insufficient.

Confidence must not exceed the quality of the strongest supporting evidence. Record contradictions rather than choosing a preferred explanation. Include the exact version and location when available.
