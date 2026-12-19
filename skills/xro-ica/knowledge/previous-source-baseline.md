# Previous source archive baseline (historical reference)

This is a compact, evidence-qualified baseline from the previously supplied source materials. It is not a substitute for re-inventorying the exact archives supplied in a future task. If the archive contents or versions differ, refresh this report.

## Existing Node.js API archive

Observed archive: `insta-bot-api.zip`.

- Archive listing contained 176 entries.
- `package.json` identified the package as `instagram-bot-api`, version `1.0.1`, with `dist/index.js` as its main entry and `node dist/index.js` as its start command.
- The package declared a placeholder test script that exits with an error; do not treat the upstream project as having a working test suite until tests are added and run.
- Dependencies include Axios, tough-cookie, node-persist, MQTT-related packages, protobufjs, form-data, UUID and other utilities.
- The archive listing included a `cookies.json` file. Treat it as sensitive. Never read its values into reports, never copy it into examples, and never include it in generated Skill or application packages.
- Observed code areas include `dist/core/`, `dist/realtime/`, `dist/mqttot/`, `dist/errors/`, and feature repositories under `dist/`.

Previously inspected implementation locations:
- `dist/core/request.js`: request/response transport and error handling.
- `dist/core/state.js`: client/session/device state responsibilities.
- `dist/core/client.js`: client orchestration.
- `dist/core/utils.js`: shared utility functions.
- `dist/index.js`: package entry point.
- `dist/mqttot/` and `dist/realtime/`: realtime/MQTT-related implementation.

Treat these as navigation hints. Re-open the actual file before relying on a specific implementation detail.

## Instagram web-bundle archive

Observed archive: `instagram-bundles-236.tar.xz`.

- Archive size was approximately 3.7 MB.
- Archive listing contained 236 JavaScript bundle files.
- A previous inventory of these bundles reported 45,868 module-definition occurrences and 12,269 unique module names.
- Previous category assignment was primarily name/dependency based. It is a navigation index, not proof that every module's implementation semantics were understood.
- Previous analysis grouped modules into UI, network/API, shared utilities, authentication/session, media, analytics, feed/social, advertising, navigation, browser/runtime, messaging, stories/reels, search, experimentation, privacy/safety, diagnostics, bootloader, storage, notifications, profiles, localization, payments/business and integrity/anti-abuse domains.

Important prior leads that require direct source reinspection before implementation include `PolarisInstajax`, `AsyncRequest`, `getAsyncHeaders`, `IGWebSession`, `WebSession`, `WebStorage`, `ClientAjaxIdsUpdater`, `FalcoUtils`, `AnalyticsCoreData`, `Bootloader`-related resources, and `BD*` signal-collection modules.

## Important limitations

- A module name or category is not enough to establish behavior.
- A client-side signal collector does not prove server-side risk scoring or enforcement logic.
- A browser resource loader is not automatically required in a Node.js API.
- A server-issued token must not be described as locally generated unless source evidence proves that.
- Re-inventory and hash the exact user-provided archives for every new implementation task.
