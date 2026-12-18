---
name: commit-msg
description: Write commit messages and make commits. Use when the user asks to commit.
---

Before committing, ALWAYS ask the user which files to include.
- Run `git status` and show the changed files as a list.
- Wait for the user's answer. Never use `git add .` or `git add -A` unless they say "all".
- Stage only the files they choose.

Then write the commit message:
- Format: `type: short summary` (feat, fix, docs). Max 60 chars.
- Add a one-line "why" in the body.

Show the message to the user before running `git commit`.