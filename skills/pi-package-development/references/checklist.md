# Pi Package Checklist

## Manifest

- `name` is publishable and scoped if needed.
- `version` follows semver.
- `type` is `module` for ESM TypeScript/JavaScript.
- `license` is present.
- `repository`, `homepage`, and `bugs` are correct before npm publishing.
- `keywords` includes `pi-package`.
- `files` includes only intended package contents.
- `pi.extensions`, `pi.skills`, `pi.prompts`, and `pi.themes` point to existing package-root-relative paths.

## Dependency model

- Runtime dependencies used by extensions are in `dependencies`.
- Pi core imports used by extensions are listed in `peerDependencies` with `"*"`.
- Local type-checking dependencies are exact-pinned in `devDependencies`.
- Install scripts are disabled by default.

## Extensions

- Factory is synchronous unless startup discovery is genuinely required.
- Long-lived resources start only when needed.
- Long-lived resources stop on `session_shutdown`.
- Tools have schemas and deterministic output.
- Commands are documented in `README.md`.
- No default secret access.

## Skills

- Frontmatter is valid.
- Description is specific.
- Helper scripts are executable and documented.
- Reference docs are loaded on demand, not copied into the primary skill body.

## Prompt templates

- Each file has a useful `description`.
- `argument-hint` is present when arguments are expected.
- Template names are stable because filenames become slash commands.

## Themes

- Theme names are unique.
- All required color tokens are present.
- Contrast works on dark and light terminals if the package claims broad compatibility.

## Release

- `npm run check` passes.
- `npm pack --dry-run` is reviewed.
- `CHANGELOG.md` is updated.
- GitHub release and npm version match.
- Provenance or trusted publishing is configured.
