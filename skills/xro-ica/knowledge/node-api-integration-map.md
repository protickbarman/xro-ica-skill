# Node.js API Integration Map

Use this map as an initial orientation for the previously inspected API archive. Always verify current source before editing.

| Existing area | Initial responsibility | XRO ICA integration direction |
|---|---|---|
| `dist/core/request.js` | HTTP request/response handling | Preserve public behavior; add tested transport lifecycle, normalized errors, safe diagnostics and controlled test adapters where needed. |
| `dist/core/state.js` | Session/device/client state | Separate account, session, device/app and analytics identities; define persistence and expiry clearly. |
| `dist/core/client.js` | Client orchestration | Keep as composition boundary; avoid creating a competing client singleton. |
| `dist/core/utils.js` | Shared helpers | Extract only stable reusable behavior; add tests before changing shared functions. |
| `dist/realtime/` | Realtime commands and messaging | Preserve protocol boundaries; add fixture-based parsing and lifecycle tests. |
| `dist/mqttot/` | MQTT-related transport | Document connection lifecycle and error handling; do not assume undocumented server behavior. |
| `dist/errors/` | Error definitions | Normalize known errors and keep unknown server responses observable without leaking secrets. |
| Feature repositories | Feature-specific API calls | Keep feature modules as consumers of shared handlers. |

## Seven handler boundaries

1. Transport Handler.
2. Session & Identity Handler.
3. Cookie & Storage Handler.
4. Token & Security State Handler.
5. AJAX & API Handler.
6. Runtime & Resource Handler.
7. Diagnostics & Configuration Handler.

## Integration rules

- Do not rewrite the whole API before understanding it.
- Preserve compatibility and add regression tests.
- Prefer local fixtures and mock servers for request lifecycle tests.
- Do not store raw cookies or tokens in logs or test fixtures.
- Keep browser-only UI/runtime code out of the Node.js server unless a real browser execution requirement exists.
