# Node.js implementation mapping workflow

For each verified browser/Instagram responsibility:
1. Locate the closest existing API module and describe its current responsibility.
2. Decide whether the behavior belongs in one of the seven core handlers or a feature module.
3. Define a Node-compatible interface and lifecycle; do not copy DOM-only machinery.
4. Separate server-issued state from locally generated correlation identifiers.
5. Define storage scope, expiry, cleanup and redaction requirements.
6. Add fixtures and tests before changing behavior.
7. Preserve backward compatibility or document a migration.
8. Mark the change `required`, `optional`, `research-only` or `not-applicable`.
9. Do not implement fingerprint spoofing, challenge bypass or anti-abuse evasion.
