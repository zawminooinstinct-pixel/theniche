/**
 * Validates src/data/quiz-data.json. Run with `npm run check:quiz`.
 * Exits non-zero on any hard error so it can gate a build or commit.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const path = fileURLToPath(new URL('../src/data/quiz-data.json', import.meta.url));
const data = JSON.parse(readFileSync(path, 'utf8'));

const EXPECTED_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const READING_HINT = /\breading\b|\bcomprehension\b|\bpassage\b|\btext\b/i;

const errors = [];
const warnings = [];

function err(where, msg) { errors.push(`✗ ${where}: ${msg}`); }
function warn(where, msg) { warnings.push(`! ${where}: ${msg}`); }

if (!Array.isArray(data)) {
  err('root', 'expected an array of levels');
} else {
  const codes = data.map((l) => l.code);
  for (const code of EXPECTED_LEVELS) {
    if (!codes.includes(code)) err('root', `missing level ${code}`);
  }

  for (const level of data) {
    const L = `${level.code}`;
    if (!level.name) warn(L, 'missing name');
    if (!Array.isArray(level.parts) || level.parts.length !== 10) {
      err(L, `expected 10 parts, got ${level.parts?.length}`);
      continue;
    }

    level.parts.forEach((part, pi) => {
      const P = `${L} Part ${part.num ?? pi + 1}`;
      if (part.num !== pi + 1) warn(P, `part.num is ${part.num}, position ${pi + 1}`);
      if (!part.title) err(P, 'missing title');
      if (READING_HINT.test(part.title || '') && !part.passage) {
        warn(P, 'title looks like a reading part but has no `passage`');
      }
      if (!Array.isArray(part.questions) || part.questions.length !== 10) {
        err(P, `expected 10 questions, got ${part.questions?.length}`);
        return;
      }

      part.questions.forEach((q, qi) => {
        const Q = `${P} Q${qi + 1}`;
        if (!q.q || typeof q.q !== 'string') err(Q, 'missing question text');
        if (!Array.isArray(q.options) || q.options.length !== 4) {
          err(Q, `expected 4 options, got ${q.options?.length}`);
          return;
        }
        if (q.options.some((o) => typeof o !== 'string' || !o.trim())) {
          err(Q, 'has an empty option');
        }
        const seen = new Set();
        for (const o of q.options) {
          const key = o.trim().toLowerCase();
          if (seen.has(key)) err(Q, `duplicate option "${o}"`);
          seen.add(key);
        }
        if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct > 3) {
          err(Q, `correct index out of range: ${q.correct}`);
        }
        if (!q.explanation || !q.explanation.trim()) {
          warn(Q, 'missing explanation');
        }
        // Distractor sanity: an option far shorter than the others is often junk.
        const lens = q.options.map((o) => o.trim().length);
        const max = Math.max(...lens);
        const min = Math.min(...lens);
        if (max >= 25 && min <= 3) {
          warn(Q, `option lengths vary wildly (${min}–${max} chars) — possible junk distractor`);
        }
      });
    });
  }
}

const totalQ = Array.isArray(data)
  ? data.reduce((n, l) => n + (l.parts?.reduce((m, p) => m + (p.questions?.length ?? 0), 0) ?? 0), 0)
  : 0;

if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  warnings.forEach((w) => console.log('  ' + w));
}
if (errors.length) {
  console.log(`\n${errors.length} error(s):`);
  errors.forEach((e) => console.log('  ' + e));
  console.log(`\n✗ quiz-data.json failed validation (${totalQ} questions checked)\n`);
  process.exit(1);
}
console.log(`\n✓ quiz-data.json is valid — ${totalQ} questions, ${warnings.length} warning(s)\n`);
