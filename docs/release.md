# Release Guide

## Versioning

Use semver:

- patch: bug fixes, documentation updates, prompt/skill clarifications
- minor: new extensions, skills, prompts, themes, or compatible behavior changes
- major: breaking package behavior or renamed resources

## Manual release steps

```bash
npm version patch --no-git-tag-version
npm run check
git diff
```

Update `CHANGELOG.md`, then commit and tag:

```bash
git add package.json package-lock.json CHANGELOG.md
git commit -m "chore: release v0.1.1"
git tag v0.1.1
git push origin main v0.1.1
```

Create a GitHub Release from the tag. The `publish` workflow publishes when a release is marked as published.

## npm publishing

Preferred: configure npm trusted publishing for this repository and environment `npm-publish`.

Fallback: adapt `.github/workflows/publish.yml` to provide `NODE_AUTH_TOKEN` from an npm automation token secret.

Always publish with:

```bash
npm publish --provenance --access public --ignore-scripts
```

## Pre-publish checklist

- `package.json` name is no longer `@your-scope/pi-package-starter`.
- `repository`, `homepage`, and `bugs` point to the real repository.
- `license` is correct.
- `npm run check` passes.
- `npm pack --dry-run` contains only intended files.
- `CHANGELOG.md` has an entry for the release.
- The npm workflow matches the configured npm authentication method.
