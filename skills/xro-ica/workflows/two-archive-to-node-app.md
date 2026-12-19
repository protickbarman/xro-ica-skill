# Two-Archive to Node.js Application Workflow

## Purpose
Use this workflow when the user loads XRO ICA and supplies two source archives (typically an existing Node.js Instagram API archive and an Instagram web-bundle archive). The archives are research inputs, not files to copy into the delivered Skill package.

## Input resolution
1. Identify both archives by their actual uploaded names and formats. Do not assume both are ZIP files; `.tar.xz`, `.tgz`, `.7z`, and ZIP are possible.
2. If the user says “these two archives” and exactly two relevant source archives are attached, use those. If there are more than two plausible candidates, ask one concise question naming the candidates.
3. Keep the original archives read-only. Work on extracted copies in a separate workspace.
4. Never copy source archives, raw cookies, credentials, tokens, private messages, or account data into the XRO ICA Skill ZIP or generated deliverables.
5. Inventory filenames, sizes, hashes, package manifests, source directories, tests, build scripts and documentation before editing anything.
6. Exclude secrets and local environment files from reports and generated archives. If a source archive contains a cookie/session file, record only its path and that it was excluded; never print its contents.

## Phase A — Existing application audit
1. Detect language, runtime, package manager, framework, entry points and current commands.
2. Map the current project structure and public API surface.
3. Trace core request, state/session, cookie/storage, token/security-state, feature repositories and realtime components.
4. Identify working functionality and preserve it; do not replace the application wholesale.
5. Run the existing tests and baseline checks before changes. If no tests exist, add focused tests around current behavior before refactoring.
6. Record baseline errors separately from regressions introduced by XRO ICA changes.

## Phase B — Bundle intelligence
1. Inventory all bundles and compute hashes.
2. Detect module formats and extract module definitions conservatively.
3. Build module/export/dependency/caller inventories where evidence permits.
4. Search for browser runtime, resource loader, request transport, GraphQL/Relay, session, cookie, storage, feature, media, realtime, telemetry and security-related components.
5. For each important component, inspect implementation and callers; module names alone are not proof.
6. Correlate bundle evidence with the existing Node.js API and sanitized request/response samples.
7. Keep source locations, bundle versions, evidence class and confidence in a traceable ledger.

## Phase C — Product requirements and architecture
1. Derive application requirements from the user's stated goal and the two archives. Do not assume a feature merely because a bundle contains a module.
2. Produce a short requirements specification with user stories, acceptance criteria, non-functional requirements and explicit unknowns.
3. Design the application around the existing Node.js project where feasible.
4. Define frontend, backend, persistence, authentication, API boundaries, error handling, logging and deployment architecture only when the product actually needs them.
5. Prefer a small, coherent architecture over unnecessary services or dependencies.
6. Preserve the seven core handler boundaries: Transport; Session & Identity; Cookie & Storage; Token & Security State; AJAX & API; Runtime & Resource; Diagnostics & Configuration.
7. Keep feature modules (profile, feed, stories, messaging, search and other supported features) as consumers of shared handlers.
8. Separate browser-only responsibilities from Node-compatible responsibilities. Do not pretend a Node.js HTTP client is a full browser engine.

## Phase D — Implementation
1. Build a working, end-to-end Node.js application, not just a plan, when the user requests implementation.
2. Implement in small vertical slices: user-visible feature, API/service layer, persistence if required, tests, and documentation.
3. Write or update tests before changing behavior (red-green-refactor).
4. Use the repository's existing conventions and package manager. Avoid unnecessary rewrites.
5. Add typed interfaces or runtime validation at external boundaries where useful.
6. Add structured diagnostics and redact secrets by default.
7. Add safe sample data and local fixtures so the app can be demonstrated without live Instagram credentials.
8. Use official/authorized interfaces for live integrations where required. Do not assume private endpoints are stable or permitted for production use.
9. Keep user-facing features explicit about unavailable permissions, unsupported operations, expired sessions and server-side restrictions.
10. Do not claim a feature works until it has been implemented and tested.

## Phase E — Browser request workbench
When request inspection or modification is requested, support:
- Importing sanitized HAR files and user-supplied request/response fixtures.
- Viewing method, URL, query, headers, body shape, timing, status and response structure.
- Editing requests for local mock servers, owned test services or explicitly authorized endpoints.
- Comparing original and edited requests.
- Replaying requests in a controlled test environment.
- Validating response schemas and expected behavior.
- Correlating request traces with Node.js handler logs.
- Redacting credentials and personal data in exports.

Do not implement challenge bypass, access-control circumvention, account takeover, credential/session theft, or fabricated browser/device trust signals. For security challenges and bot-detection systems, provide architecture analysis, controlled test simulations, defensive validation, failure classification and remediation. A user's ownership of an account does not establish permission to bypass a platform's controls or affect its infrastructure.

## Phase F — Delivery and verification
1. Run unit tests, integration tests and build checks.
2. Run lint/type checks if configured.
3. Test the primary user journey locally with fixture data.
4. Verify install and start commands from a clean state.
5. Check that secrets and source archives are absent from the deliverable.
6. Produce a final project tree, setup guide, environment-variable example with placeholders, feature status table, known limitations and test results.
7. Package only the requested application artifacts. Keep source archives separate unless the user explicitly requests otherwise and inclusion is appropriate.
8. Provide a concise handoff: what works, how to run, how to test, what remains and exact output path.

## Required project artifacts
Depending on the actual application scope, deliver:
- `README.md` with prerequisites, setup, run, test and deployment instructions.
- `package.json` with reproducible scripts and pinned/compatible dependencies.
- `.env.example` containing placeholders only.
- Application source and configuration.
- Unit/integration tests and safe fixtures.
- API/architecture documentation.
- Security and privacy notes.
- A `BUILD-REPORT.md` containing evidence-backed decisions, tests, limitations and next steps.

## Completion gate
Do not declare completion unless:
- The app starts using documented commands.
- Core user flows have tests or documented manual verification.
- No secrets are included.
- Existing working behavior has not been silently removed.
- Source-derived claims have evidence references.
- The deliverable can be independently understood and run by the user.
