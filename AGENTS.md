# Agent Instructions

These rules apply to humans and agents working in this repository.

## Primary goal

Maintain this repository as a small, auditable starter for Pi packages. The package should demonstrate correct resource layout, safe extension patterns, skill authoring, prompt templates, theme packaging, CI, and release hygiene.

## Read first

Before broad changes, read these files in full:

- `README.md`
- `package.json`
- `docs/architecture.md`
- `docs/security.md`
- any file you plan to edit

## Pi package rules

- Keep all exported Pi resources declared in `package.json` under the `pi` key.
- Keep the `pi-package` keyword in `package.json`.
- Do not add a build step unless the package actually needs generated artifacts.
- TypeScript extensions should stay source-distributed unless there is a specific reason to publish compiled JavaScript.
- Resource paths in `package.json` must remain relative to the package root.
- If you add runtime dependencies used by extensions, put them in `dependencies`.
- If you import Pi core packages from extensions, list them in `peerDependencies` with a `"*"` range and use exact versions in `devDependencies` for local type checking.

## Extension rules

- Export a default function from every extension entry point.
- Do not start long-lived processes, timers, sockets, or file watchers from an extension factory.
- Start long-lived resources only from `session_start`, a command, or a tool execution, and clean them up from `session_shutdown`.
- Use top-level imports only.
- Use Node built-in modules with the `node:` prefix.
- Keep tool names stable and lower snake_case.
- Keep command names stable and lower kebab-case.
- Never read secrets or `.env` files unless the user explicitly requests it for the current task.

## Skill rules

- Every skill directory must contain `SKILL.md`.
- `SKILL.md` frontmatter must include `name` and `description`.
- Skill names must be lowercase letters, numbers, and hyphens only.
- Descriptions must be specific enough for on-demand loading.
- Put long reference material under `references/` rather than in the main `SKILL.md`.
- Put helper scripts under `scripts/` and document their expected arguments.

## Dependency and install security

- Keep `.npmrc` with `save-exact=true` and `min-release-age=2`.
- Use `npm install --ignore-scripts` for dependency installation.
- Do not run dependency lifecycle scripts unless the user explicitly approves.
- Treat dependency and lockfile changes as reviewed code changes.
- Prefer no runtime dependencies for starter examples.

## Commands

After code or resource changes, run:

```bash
npm run check
```

For package-only inspection, run:

```bash
npm run package:inspect
```

Do not run `npm publish` unless explicitly requested.

## Git

- Do not commit unless the user asks.
- Stage explicit paths only.
- Never run `git reset --hard`, `git clean -fd`, `git add -A`, or `git add .`.
- Use concise commit messages: `feat: ...`, `fix: ...`, `docs: ...`, or `chore: ...`.

## Release checks

Before a release:

1. Read the current `CHANGELOG.md`.
2. Verify the package name, version, repository, and license.
3. Run `npm run check`.
4. Run `npm pack --dry-run` and verify only intended files are included.
5. Verify the GitHub Actions release workflow matches the chosen npm publishing method.
