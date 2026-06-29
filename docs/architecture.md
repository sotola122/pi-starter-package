# Architecture

## Purpose

This repository is a starter for one distributable Pi package. It demonstrates the package boundary, development-time project settings, CI checks, and release workflow.

## Runtime model

Pi loads package resources from `package.json`:

```json
{
  "pi": {
    "extensions": ["./extensions/**/*.ts"],
    "skills": ["./skills"],
    "prompts": ["./prompts/*.md"],
    "themes": ["./themes/*.json"]
  }
}
```

The package does not build a `dist/` directory. Pi loads TypeScript extensions directly.

## Resource directories

### `extensions/`

TypeScript modules that export a default factory function. Extensions can register tools, commands, event handlers, UI customizations, and provider definitions.

### `skills/`

Self-contained agent skills. Each skill is a directory with a `SKILL.md` file, plus optional `scripts/`, `references/`, and `assets/`.

### `prompts/`

Prompt templates. Discovery is non-recursive, so this template keeps all package prompt templates directly under `prompts/`.

### `themes/`

Theme JSON files. A theme must define all required color tokens.

### `scripts/`

Repository-level validation helpers. These are included in the published package because the included skill can reference them.

### `.pi/`

Development-only project Pi settings. The package `files` list intentionally excludes `.pi/`, so local trust settings and caches are not published to npm.

## Packaging strategy

This starter uses source distribution:

- TypeScript extension source is packaged directly.
- No generated `dist/` output is published.
- Runtime Pi imports are peer dependencies.
- Development-only type-checking packages are exact-pinned dev dependencies.

Switch to compiled distribution only when you need generated files, private source, or compatibility with tooling that cannot load TypeScript.
