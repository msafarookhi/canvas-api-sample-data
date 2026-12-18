---
name: sync-docs
description: Review the whole project and update README.md and CLAUDE.md so they match reality. Use when the user asks to sync, refresh, or update the docs, README, or CLAUDE.md.
---

## 1. Gather facts (read-only)
- Run `git status` and `git log --oneline -20`.
- Find what changed since the docs were last updated:
  `git log -1 --format=%H -- README.md CLAUDE.md`, then `git diff <that-hash> --stat`.
- Read the project tree, config files (package.json, pyproject.toml, etc.), and `.claude/` (skills, commands, settings).
- Read the current README.md and CLAUDE.md.

## 2. Find drift
Compare docs against reality. Look for:
- Features, commands, or files that are documented but no longer exist
- New features, folders, skills, or commands that are not documented
- Wrong install, run, or test commands
- Outdated tech stack, versions, or folder structure

## 3. Report before editing
Show a short list per file:
- **Outdated** (what is wrong, and the fix)
- **Missing** (what to add)
- **OK** (what is unchanged)

Then ask: "Apply these changes?" Do NOT edit any file until the user says yes.

## 4. Apply (only after approval)
Make minimal edits. Keep the existing wording, order, and sections unless they are wrong.

**README.md** is for humans: what it is, features, install, usage, project structure.
**CLAUDE.md** is for Claude: run/test/build commands, conventions, key folders, rules. Keep it under 50 lines.

## Rules
- Only document what actually exists. Never invent features.
- If something is unclear, ask instead of guessing.
- Do not commit. Show a summary of what changed.