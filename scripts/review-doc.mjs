/**
 * Generate a human-readable review document for an authored level.
 *   node scripts/review-doc.mjs A1 > A1-review.md
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const code = process.argv[2];
if (!code) {
  console.error('Usage: node scripts/review-doc.mjs <LEVEL_CODE>');
  process.exit(1);
}

const level = JSON.parse(
  readFileSync(fileURLToPath(new URL(`./authored/${code}.json`, import.meta.url)), 'utf8'),
);

const out = [];
out.push(`# ${level.name} — question review`);
out.push('');
out.push(`${level.parts.length} parts · ${level.parts.reduce((n, p) => n + p.questions.length, 0)} questions · British English · practice style`);
out.push('');
out.push('The **✓** option is the one marked correct. In the app, option order is shuffled per attempt.');
out.push('');

for (const part of level.parts) {
  out.push(`## Part ${part.num} — ${part.title}`);
  out.push('');
  if (part.passage) {
    out.push('> **Reading passage**');
    for (const line of part.passage.split('\n')) out.push('> ' + line);
    out.push('');
  }
  part.questions.forEach((q, i) => {
    out.push(`**${i + 1}. ${q.q}**`);
    out.push('');
    q.options.forEach((o, oi) => {
      out.push(`- ${oi === q.correct ? '**✓ ' + o + '**' : o}`);
    });
    if (q.explanation) {
      out.push('');
      out.push(`_Why:_ ${q.explanation}`);
    }
    out.push('');
  });
}

process.stdout.write(out.join('\n'));
