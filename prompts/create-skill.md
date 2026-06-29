---
description: Create a new Agent Skill for a Pi package
argument-hint: "<skill-name> [purpose]"
---

Create a new skill named `$1` for this purpose: ${@:2}.

Requirements:

- Place it under `skills/$1/SKILL.md`.
- Use frontmatter with `name` and a specific `description`.
- Keep the main `SKILL.md` concise and action-oriented.
- Put long documentation in `skills/$1/references/`.
- Put helper scripts in `skills/$1/scripts/` only if they are necessary.
- Document any setup or script usage.
- Run or describe `npm run check:skills`.
