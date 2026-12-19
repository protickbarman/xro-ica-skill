# XRO ICA Skill

OpenHands / Agent Skills package for **XRO ICA v2.1** - Instagram technical intelligence, live validation and Node.js application engineering.

- Skill entrypoint: `skills/xro-ica/SKILL.md`
- Local tools: Node.js 18+ (no third-party dependencies)
- Source archives, credentials and captures are **not** part of this package; they are task inputs.

## Install in OpenHands Cloud

Registered as a marketplace (Settings -> Skills), or load it per conversation:

```
https://app.all-hands.dev/launch?plugin_source=github:protickbarman/xro-ica-skill&plugin_ref=main&plugin_repo_path=skills/xro-ica
```

## Quick start

```bash
cd skills/xro-ica
npm test
node tools/bundle-inventory.js ./path/to/unpacked-bundles
node tools/har-analyzer.js ./path/to/capture.har
node tools/project-audit.js ./path/to/extracted-node-project
```
