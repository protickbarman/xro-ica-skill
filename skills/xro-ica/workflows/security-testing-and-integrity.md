# Security, Bot-Detection and Access-Control Research Workflow

## Scope
Support ethical security research on source code, owned test applications, local mocks, sanctioned test environments and explicitly authorized interfaces.

## Research coverage
- Bot-detection architecture and signal collection responsibilities.
- Client-side signal collection versus server-side risk scoring and enforcement.
- Security challenge states, transitions, error classes and recovery UX.
- Authentication and authorization boundaries.
- CSRF, session binding, cookie attributes and token lifecycle.
- Permission checks, role checks and resource ownership validation.
- Rate-limit behavior and backoff as observed in owned services or approved test environments.
- Browser integrity and runtime assumptions at an architectural level.
- Security logging, privacy, redaction and incident evidence.

## Testing method
1. Define the authorized target and test scope.
2. Use synthetic accounts and data in local or sanctioned environments where possible.
3. Create reproducible fixtures for normal, expired, malformed, missing-permission and rejected states.
4. Test both positive and negative authorization cases.
5. Verify that server-side authorization is enforced independently of client UI state.
6. Simulate challenge states with mock responses; test user messaging and recovery paths without defeating a live challenge.
7. Test detection components for correct classification using synthetic signals and expected outcomes.
8. Record impact, evidence, reproducibility, severity and remediation.
9. Re-test after fixes and retain regression tests.

## Allowed implementation outcomes
- Detection and diagnostic dashboards.
- Signal schema inspection and validation.
- Synthetic signal generators for local tests.
- Mock challenge and recovery state machines.
- Access-control test suites.
- Secure session/cookie handling for legitimate sessions.
- Rate-limit-respecting client behavior for owned services.
- Vulnerability reports and remediation patches.

## Excluded outcomes
Do not create code or operational instructions to defeat live bot detection, bypass a platform's security challenge, circumvent access controls, forge trusted identity/device/browser signals, steal or replay another person's credentials, or evade rate limits. When a requested test needs one of these, reproduce the relevant state in a mock or sanctioned lab and continue with defensive validation.

## Finding format
`id | target | precondition | test | observed result | expected result | evidence | severity | remediation | regression test`
