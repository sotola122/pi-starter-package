# Pi Package Starter

Starter project for building a distributable [Pi](https://pi.dev/) package.

This template packages four Pi resource types:

- TypeScript extensions in `extensions/`
- agent skills in `skills/`
- prompt templates in `prompts/`
- TUI themes in `themes/`

The package is intentionally small: Pi can load TypeScript extensions directly, so this starter does not compile extension code into `dist/` before publishing.

## Requirements

- Node.js `>=22.19.0`
- npm
- Pi coding agent installed locally

```bash
npm install -g --ignore-scripts @earendil-works/pi-coding-agent
```

## Install dependencies

```bash
npm install --ignore-scripts
```

The project pins direct development dependencies and keeps install scripts disabled by default.

## Develop locally

Run Pi from this repository root:

```bash
pi
```

The checked-in `.pi/settings.json` loads this package with the local path `../` relative to `.pi/settings.json`. Pi will ask whether to trust the project before loading project-local settings and resources.

You can also test without installing the package:

```bash
pi -e ./extensions/pi-package-tools/index.ts
```

## Validate

```bash
npm run check
```

This runs:

```bash
npm run check:format
npm run check:type
npm run check:skills
npm run package:dry-run
npm run smoke:local
```

## Package layout

```text
.
├── package.json
├── extensions/
│   └── pi-package-tools/
│       └── index.ts
├── skills/
│   └── pi-package-development/
│       ├── SKILL.md
│       ├── references/
│       └── scripts/
├── prompts/
├── themes/
├── scripts/
├── docs/
├── .pi/settings.json
├── .github/workflows/
├── AGENTS.md
└── README.md
```

## Pi manifest

`package.json` exposes the package resources through the `pi` key:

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

The `pi-package` keyword makes the package easier to discover in package galleries.

## Included extension

`extensions/pi-package-tools/index.ts` registers:

- a `pi_package_check` tool that inspects a package manifest and resource paths
- a `/pi-package-check` command that runs the same checks interactively

## Included skill

`skills/pi-package-development/SKILL.md` teaches the agent how to build, review, and release Pi packages. It includes a checklist and a helper script.

Use it explicitly:

```text
/skill:pi-package-development review this package
```

## Included prompt templates

- `/review-package`
- `/create-extension`
- `/create-skill`
- `/release-check`

## Publishing to npm

1. Replace `@your-scope/pi-package-starter` in `package.json`.
2. Update `repository`, `homepage`, and `bugs`.
3. Run `npm run check`.
4. Run `npm pack --dry-run` and inspect the file list.
5. Create a GitHub Release or run the publish workflow manually.

The release workflow is configured for npm trusted publishing / OIDC provenance. Configure a trusted publisher for this repository in npm before using it, or adapt the workflow to use a short-lived automation token.

## Installing the published package

```bash
pi install npm:@your-scope/pi-package-starter@0.1.0
```

For a git-based test install:

```bash
pi install git:github.com/your-org/pi-package-starter@v0.1.0
```

For local testing:

```bash
pi install /absolute/path/to/pi-package-starter
```

## Security model

Pi packages can contain executable TypeScript extensions and agent instructions. Review third-party packages before installation. This starter avoids background work in extension factories and validates package contents before release, but it is not a sandbox.

See `SECURITY.md` and `docs/security.md`.
