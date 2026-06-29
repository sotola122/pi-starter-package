# Contributing

## Setup

```bash
npm install --ignore-scripts
```

## Validate changes

```bash
npm run check
```

## Development workflow

- Keep resources declared in `package.json`.
- Keep extension examples minimal and auditable.
- Add skill reference material under `skills/*/references/`.
- Add prompt templates under `prompts/` as non-recursive Markdown files.
- Run `npm pack --dry-run` before release-oriented changes.

## Dependency changes

Direct dependencies must be exact versions. Use:

```bash
npm install --save-exact --ignore-scripts <package>
```

Review any `package-lock.json` change before committing.
