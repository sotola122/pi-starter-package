---
description: Review the current Pi package for manifest, resource, extension, skill, security, and release issues
argument-hint: "[focus]"
---

Review this Pi package. Focus on ${1:-manifest correctness, resource discovery, extension safety, skill quality, prompt templates, theme validity, CI, and release readiness}.

Perform the review in this order:

1. Read `package.json`, `README.md`, `AGENTS.md`, and relevant files under `extensions/`, `skills/`, `prompts/`, and `themes/`.
2. Verify the `pi` manifest paths match actual package resources.
3. Check extension code for unsafe startup behavior, secret access, and missing cleanup.
4. Check every `SKILL.md` frontmatter and usage instructions.
5. Check prompt template descriptions and argument hints.
6. Check package files with `npm pack --dry-run` if command execution is available.
7. Return findings grouped as blocker, warning, and improvement.
