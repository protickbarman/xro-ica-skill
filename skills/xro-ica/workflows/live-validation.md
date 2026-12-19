# Live Validation Workflow

## Purpose
A demo made only from mocks is not enough when the user requests a working application. Validate the real running or deployed Node.js application with a real browser and live HTTP checks whenever the target is available and authorized.

## Validation ladder
1. Run unit and integration tests locally.
2. Start the actual app and verify its health/readiness endpoints.
3. Run real-browser journeys against the actual app using Playwright or an equivalent browser engine: sign-in with a dedicated test account, primary workflows, navigation, forms, error states, responsive layout, console and network errors.
4. Test the deployed backend against disposable test data. Verify persistence and cleanup.
5. Test external integrations through documented official APIs or sanctioned test environments using secrets supplied via environment variables.
6. For Instagram, validate official API integrations with valid permissions and inspect user-provided live browser captures. Do not turn live checks into bypasses of platform bot detection, challenges or access controls.
7. Save sanitized, timestamped evidence and rerun checks after fixes.

## Target authorization
Before sending traffic, record the authorized hostname, owner/permission basis, allowed methods, test account, data scope, rate ceiling and stop conditions. Do not assume account ownership authorizes unrestricted testing of Instagram infrastructure. Do not replay captured third-party requests automatically. State-changing tests require explicit authorization and disposable test data.

## Evidence status
Use exactly one status per result:
- `LIVE_VERIFIED`: checked against a real authorized running target.
- `LOCAL_VERIFIED`: checked against local code or a local test server.
- `UNVERIFIED`: not executed.
- `BLOCKED_BY_PREREQUISITE`: blocked by missing access, credentials, network, target or permission.

Record timestamp, target host (no query string), test case, expected result, actual result, duration, status, sanitized evidence and follow-up. Never store raw credentials, cookies or authorization headers.

## Included smoke checker
```bash
XRO_ICA_ALLOWED_HOSTS=localhost,my-app.example node tools/live-smoke-check.js --url https://my-app.example/health
```
The checker performs allowlisted GET/HEAD reachability checks only. It does not replace full browser journeys. Use Playwright in the application project for those journeys and record real results.

## Completion rule
Never label a mock-only run as live verified. If no authorized live target is available, finish all possible local work, state the exact prerequisite, and provide the precise command or setup needed to complete live verification.
