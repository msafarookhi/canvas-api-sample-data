#!/usr/bin/env node
'use strict';

// PostToolUse hook: after a project file is written/edited, remind Claude
// that CLAUDE.md and README.md may need updating (via the sync-docs skill).

const fs = require('fs');
const os = require('os');
const path = require('path');

function readStdin() {
  return new Promise((resolve) => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (chunk) => { data += chunk; });
    process.stdin.on('end', () => resolve(data));
    process.stdin.on('error', () => resolve(data));
  });
}

function getSeen(markerFile) {
  try {
    const parsed = JSON.parse(fs.readFileSync(markerFile, 'utf8'));
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveSeen(markerFile, seen) {
  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
  const fresh = {};
  for (const [key, ts] of Object.entries(seen)) {
    if (typeof ts === 'number' && ts >= cutoff) fresh[key] = ts;
  }
  try {
    fs.writeFileSync(markerFile, JSON.stringify(fresh));
  } catch {
    // ignore dedupe persistence errors
  }
}

async function main() {
  const raw = await readStdin();
  if (!raw.trim()) return;

  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    return;
  }

  const cwd = payload.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const projectDir = process.env.CLAUDE_PROJECT_DIR || cwd;
  const input = payload.tool_input || {};
  const filePath =
    input.file_path ||
    input.notebook_path ||
    (payload.tool_response && payload.tool_response.filePath);
  if (!filePath) return;

  const rootAbs = path.resolve(projectDir);
  const abs = path.resolve(cwd, filePath);
  const rel = path.relative(rootAbs, abs);
  if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) return;

  const relNorm = rel.split(path.sep).join('/');
  const relLower = relNorm.toLowerCase();

  // Skip the docs themselves and anything under .claude/
  if (relLower === 'readme.md' || relLower === 'claude.md') return;
  if (relLower === '.claude' || relLower.startsWith('.claude/')) return;

  // Dedupe: remind once per file per session
  const sessionId = String(payload.session_id || 'default').replace(/[^a-zA-Z0-9_-]/g, '_');
  const markerFile = path.join(os.tmpdir(), `claude-sync-docs-${sessionId}.json`);
  const seen = getSeen(markerFile);
  if (seen[relNorm]) return;
  seen[relNorm] = Date.now();
  saveSeen(markerFile, seen);

  const message =
    `Project file \`${relNorm}\` changed. CLAUDE.md and README.md may need updating — ` +
    `run the sync-docs skill (or update them directly) if this change affects documented ` +
    `files, structure, or conventions.`;

  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'PostToolUse',
        additionalContext: message,
      },
    }) + '\n'
  );
}

main().catch(() => {
  // Never block or fail the tool call
});
