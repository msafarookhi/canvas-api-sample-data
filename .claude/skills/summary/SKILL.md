---
name: summary
description: Write a concise project summary and save it to SUMMARY.md. Use when the user asks to summarize, document, or save a summary of the project.
---

First, read the project files (README, CLAUDE.md, source folders). Only describe what actually exists. Do not invent features.

Write to `SUMMARY.md` using exactly these sections:

1. **Project Title**
2. **Description**: 2 sentences max
3. **Features**: bullets, one line each
4. **How to Use**: install and run commands in a code block
5. **Project Structure**: short folder tree. Include `.claude/` and list any skills, commands, and `CLAUDE.md` found there
6. **Conclusion**: 1-2 sentences

Keep the whole file under 60 lines. No filler or marketing language.

Do NOT create or modify any file. Only save to `SUMMARY.md` if the user explicitly asks to save it.