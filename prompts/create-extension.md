---
description: Create a new Pi TypeScript extension with safe defaults
argument-hint: "<extension-name> [purpose]"
---

Create a new Pi extension named `$1` for this purpose: ${@:2}.

Requirements:

- Place it under `extensions/$1/index.ts` unless a single-file extension is clearly better.
- Export a default function that receives `ExtensionAPI`.
- Use top-level imports only.
- Do not start timers, sockets, processes, or file watchers from the factory.
- If registering tools, use `typebox` parameter schemas and clear `description` and `promptSnippet` text.
- If adding runtime dependencies, update `dependencies`; if importing Pi core packages, update `peerDependencies` with `"*"`.
- Update `README.md` with usage.
- Run or describe `npm run check:type` and `npm run package:dry-run`.
