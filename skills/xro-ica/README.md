# XRO ICA v2.1

**Instagram Technical Intelligence, Live Validation & Node.js Application Engineering — one standalone master skill.**

XRO ICA is designed to inspect two user-provided source archives, reconstruct evidence-backed architecture, and build or improve a complete Node.js web application. It explicitly requires live validation of the actual application when an authorized running or deployed target is available; mock-only results must never be represented as live verification.

## What it does
- Audits existing Node.js application source and preserves working behavior.
- Inventories and analyzes Instagram web JavaScript bundles and module dependencies.
- Reconstructs browser, request, response, session, storage and API architecture from evidence.
- Provides security, access-control, bot-detection and challenge-state research for defensive testing and authorized environments.
- Provides browser request inspection, editing, local replay and response validation.
- Performs allowlisted live HTTP health checks and directs real-browser end-to-end checks against the user's actual app.
- Tests documented official external APIs where valid credentials and permissions are available.
- Maps findings into seven shared Node.js handlers.
- Builds, tests, documents and packages actual application features when implementation is requested.
- Maintains traceable research and project memory.

## Input archives
At task time, provide the existing Node.js API/application archive and the Instagram web-bundle/source archive. The skill identifies archive formats and roles from contents and keeps originals read-only. Source archives are not included in this Skill ZIP.

## Requirements
- Node.js 18 or newer
- No third-party dependencies for included analysis tools

## Quick start
```bash
npm test
node tools/bundle-inventory.js ./path/to/unpacked-bundles
node tools/har-analyzer.js ./path/to/capture.har
node tools/dependency-analyzer.js ./path/to/module-manifest.json
node tools/schema-extractor.js ./path/to/sample.json
node tools/project-audit.js ./path/to/extracted-node-project
```

## Live check
Allowlist the hostname of the user's own running application or authorized service, then run:
```bash
XRO_ICA_ALLOWED_HOSTS=localhost,my-app.example node tools/live-smoke-check.js --url https://my-app.example/health
```
The checker supports GET and HEAD only. Real browser workflows must be exercised using Playwright or an equivalent browser engine against the actual app. Record live and local results separately.

## Included local tools
- `bundle-inventory.js`: recursive inventory, SHA-256, file sizes and extensions.
- `har-analyzer.js`: sanitized request/response inventory; sensitive values redacted.
- `dependency-analyzer.js`: dependency graph summary from a JSON module manifest.
- `schema-extractor.js`: conservative JSON Schema inference from a JSON sample.
- `project-audit.js`: Node.js project inventory and sensitive-path warnings without printing secret contents.
- `live-smoke-check.js`: allowlisted, read-only HTTP(S) health/reachability check.

## Live validation and security
A static demo or mock-only test is not sufficient when live validation is requested. Validate the real application and authorized integrations. Instagram live testing may use documented official APIs and user-provided live captures; the skill does not defeat live bot detection, bypass live challenges or circumvent access controls. See `workflows/live-validation.md` and `workflows/security-testing-and-integrity.md`.

## Deliverables
The Skill package contains only XRO ICA files. User source archives, credentials and application files remain separate task inputs. When asked to build an application, deliver actual runnable code and tests, plus live-validation evidence when an authorized target is available.
