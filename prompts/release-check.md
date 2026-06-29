---
description: Run a pre-release audit for the current Pi package
argument-hint: "[version]"
---

Run a pre-release audit for this Pi package${1:+ targeting version $1}.

Check:

1. `package.json` name, version, license, repository, homepage, bugs, keywords, files, peerDependencies, and `pi` manifest.
2. `README.md` install, local test, and publishing instructions.
3. `CHANGELOG.md` release entry.
4. Extension safety and no secret leakage.
5. Skill frontmatter and helper scripts.
6. Prompt template descriptions and argument hints.
7. Theme JSON completeness.
8. GitHub Actions CI and publish workflow.
9. `npm pack --dry-run` contents.

Return a release decision: `ready`, `ready with warnings`, or `blocked`.
