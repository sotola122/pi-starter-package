# Development Guide

## First setup

```bash
npm install --ignore-scripts
npm run check
```

## Local Pi loading

From the repository root:

```bash
pi
```

Project trust is required because `.pi/settings.json` asks Pi to load the local package.

Temporary extension-only test:

```bash
pi -e ./extensions/pi-package-tools/index.ts
```

## Add an extension

1. Create `extensions/<name>/index.ts` or `extensions/<name>.ts`.
2. Export a default function that receives `ExtensionAPI`.
3. Register tools, commands, or event handlers.
4. Run `npm run check:type`.
5. Run `pi -e ./extensions/<name>/index.ts` for a focused smoke test.

## Add a skill

1. Create `skills/<skill-name>/SKILL.md`.
2. Use lowercase hyphenated names.
3. Keep `description` specific.
4. Put long docs in `references/`.
5. Run `npm run check:skills`.

## Add a prompt template

1. Create `prompts/<command>.md`.
2. Add frontmatter with `description` and optional `argument-hint`.
3. Keep the file directly under `prompts/` unless you also update `package.json`.

## Add a theme

1. Create `themes/<theme-name>.json`.
2. Include all required color tokens.
3. Select it through Pi settings or `/settings`.

## Release validation

```bash
npm run check
npm run package:inspect
```

Verify no local settings, sessions, caches, secrets, or test-only files are included in the tarball.
