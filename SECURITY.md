# Security Policy

## Supported versions

Security fixes are accepted for the current `main` branch and the latest published package version.

## Pi package execution model

Pi packages may include executable TypeScript extensions and skill instructions. Extensions run with the same permissions as the local Pi process. Skills can instruct the model to run commands or modify files.

## Reporting vulnerabilities

Do not open public issues for sensitive reports. Use your repository security advisory flow or contact the maintainer directly.

## Maintainer checklist

Before publishing:

- Review all extension code.
- Review skill instructions for unsafe or over-broad behavior.
- Verify `npm pack --dry-run` does not include secrets, local settings, sessions, or generated caches.
- Verify runtime dependencies are necessary and pinned where appropriate.
- Verify the release workflow uses trusted publishing or a short-lived automation token.
