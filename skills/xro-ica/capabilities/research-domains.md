# Domain operating guide

## Source and module analysis
Start with archive inventory and hashes. Identify bundler signatures only when supported by visible evidence. Extract module IDs, exports and dependency arrays conservatively. Preserve source offsets. Treat opaque IDs as opaque. Validate extraction against manually inspected samples.

## Browser/runtime architecture
Describe what each component owns, what triggers it, its inputs/outputs, dependencies and lifecycle. Separate browser-specific execution (DOM, window, resource insertion) from reusable application logic. For Node.js, map responsibilities rather than copying browser implementations wholesale.

## Network and data
For each request record timestamp/order, method, host/path, sanitized query/body shape, content type, status, response shape, duration if available and correlation identifiers. Do not retain secret values. Link request and response only when the capture provides a reliable association.

## Authentication/session/storage
Track issuer, purpose, scope, lifetime, persistence, refresh/expiry and invalidation. Keep account identity, device/app identity, analytics identity and session identity in distinct fields. Never infer token generation from token storage code.

## API/features/media
Map feature → operation/endpoint → parameters → response → state update → follow-up requests. For media, distinguish selection, upload, processing, delivery and playback responsibilities. Avoid inferring undocumented protocol details.

## Security and integrity
Explain component responsibilities and defensive implications. Do not turn signal names or collector code into evasion instructions. Distinguish client signal collection from server-side scoring or enforcement; the latter requires separate evidence.

## Performance and configuration
Identify cache ownership, invalidation triggers, resource timing, event lifecycle, experiments and config sources. Do not assume a feature flag is globally active merely because a module exists.

## Implementation mapping
For every proposal, map to the existing codebase and classify it as: `required`, `optional`, `research-only`, or `not-applicable`. Include interface, dependency, migration risk and tests.
