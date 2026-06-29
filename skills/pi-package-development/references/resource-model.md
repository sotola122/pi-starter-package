# Pi Package Resource Model

## Package root

All paths in `package.json` under `pi` are relative to the package root.

## Manifest resources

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

## Conventional directories

When no `pi` manifest is present, Pi can discover common resource directories. This template still uses an explicit manifest so publishing is reviewable and filters are easy to reason about.

## Resource filtering

Consumers can narrow package resources from settings. Package authors should avoid relying on hidden coupling between resources. A skill should still make sense if an unrelated theme or prompt is disabled.

## Local development settings

`.pi/settings.json` in this starter is for development and loads the package with a local path. It is not published because `.pi/` is not included in `package.json.files`.
