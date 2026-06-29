---
name: pi-package-development
description: Build, review, validate, and release Pi packages that bundle TypeScript extensions, agent skills, prompt templates, and themes. Use when editing package.json pi manifests, SKILL.md files, Pi extension code, prompt templates, themes, CI, or npm/git package distribution.
license: MIT
compatibility: Pi coding agent package development with Node.js >=22.19.0.
---

# Pi Package Development

Use this skill when creating or modifying a Pi package.

## Operating principles

1. Treat a Pi package as executable code plus agent instructions, not as static content.
2. Keep resource declarations explicit in `package.json` under the `pi` key.
3. Keep package contents auditable with `npm pack --dry-run`.
4. Prefer source-distributed TypeScript extensions unless the project has a build requirement.
5. Avoid new runtime dependencies unless they materially simplify the extension or skill.
6. Never publish, tag, or change package credentials unless the user explicitly asks.

## Expected package resources

A complete package can include:

```text
extensions/    TypeScript or JavaScript extension entry points
skills/        skill directories containing SKILL.md
prompts/       non-recursive Markdown prompt templates
themes/        JSON TUI themes
```

The package manifest should include:

```json
{
  "keywords": ["pi-package"],
  "pi": {
    "extensions": ["./extensions/**/*.ts"],
    "skills": ["./skills"],
    "prompts": ["./prompts/*.md"],
    "themes": ["./themes/*.json"]
  }
}
```

## Development workflow

When asked to create or update package resources:

1. Inspect `package.json`, `README.md`, `AGENTS.md`, and the relevant resource files.
2. Confirm resource paths exist and match the `pi` manifest.
3. For extension code, check for safe startup behavior and no unrequested secret access.
4. For skills, validate `name` and `description` frontmatter.
5. For prompt templates, keep files directly under `prompts/` unless the manifest explicitly includes subdirectories.
6. Run validation commands when possible.

## Commands

From the package root:

```bash
npm run check
```

Focused package validation:

```bash
node scripts/check-package.mjs .
```

When this skill is loaded from an installed package, use the skill-local wrapper:

```bash
node skills/pi-package-development/scripts/check-package.mjs /path/to/package
```

Package file inspection:

```bash
npm pack --dry-run
npm pack --json --dry-run
```

## Extension checklist

For each extension:

- Exports a default factory function.
- Uses `ExtensionAPI` types from `@earendil-works/pi-coding-agent`.
- Uses `typebox` for custom tool parameters when registering tools.
- Does not start long-lived resources from the factory.
- Registers `session_shutdown` cleanup for any session-scoped resources.
- Provides clear tool names, labels, descriptions, and prompt snippets.
- Does not read `.env`, credential stores, SSH keys, npm tokens, or cloud credentials unless the user requested it.

## Skill checklist

For each skill:

- Directory contains `SKILL.md`.
- Frontmatter has `name` and `description`.
- `name` uses only lowercase letters, digits, and hyphens.
- `description` states exactly when to use the skill.
- Main instructions are concise.
- Large references live in `references/`.
- Helper scripts live in `scripts/` and are documented.

## Release checklist

Before release:

1. Verify `package.json` name, version, license, repository, homepage, and bugs URL.
2. Verify `keywords` includes `pi-package`.
3. Run `npm run check`.
4. Inspect `npm pack --dry-run` output.
5. Confirm `.pi`, sessions, caches, `.env`, and `node_modules` are not packaged.
6. Confirm changelog entries are accurate.
7. Confirm the GitHub Actions publish workflow matches the npm authentication method.

See [the package checklist](references/checklist.md) and [the resource model](references/resource-model.md) for more detail.
