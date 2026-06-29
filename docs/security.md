# Security Notes

## Local authority

A Pi package is not passive data. It can include TypeScript extensions and skill instructions. Treat installation as trusting code and prompts from the package author.

## Extension design rules

- Do not start background resources from extension factory functions.
- Defer external processes, sockets, file watchers, and timers until a command, tool execution, or session event needs them.
- Clean up session-scoped resources on `session_shutdown`.
- Never read `.env` or credential files by default.
- Keep package validation tools read-only.

## Skill design rules

- Do not instruct the agent to run destructive commands without inspection.
- Ask for explicit confirmation before publishing, deleting, overwriting, or moving secrets.
- Keep helper scripts deterministic and inspectable.

## Package review checklist

Before installing or publishing a package:

- Read `package.json`.
- Inspect all extension entry points declared under `pi.extensions`.
- Inspect all skill `SKILL.md` files.
- Inspect helper scripts called by skills.
- Run `npm pack --dry-run` to see package contents.
- Run untrusted packages in a container or VM.
