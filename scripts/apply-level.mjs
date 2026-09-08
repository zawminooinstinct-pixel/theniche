/**
 * Splice an authored level file into src/data/quiz-data.json.
 *   node scripts/apply-level.mjs A1
 * Reads scripts/authored/<CODE>.json (a single level object), replaces the
 * level with the same `code` in quiz-data.json, and rewrites quiz-data.json
 * pretty-printed. Run `npm run check:quiz` afterwards.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const code = process.argv[2];
if (!code) {
  console.error('Usage: node scripts/apply-level.mjs <LEVEL_CODE>');
  process.exit(1);
}

const dataPath = fileURLToPath(new URL('../src/data/quiz-data.json', import.meta.url));
const levelPath = fileURLToPath(new URL(`./authored/${code}.json`, import.meta.url));

const data = JSON.parse(readFileSync(dataPath, 'utf8'));
const level = JSON.parse(readFileSync(levelPath, 'utf8'));

if (level.code !== code) {
  console.error(`authored/${code}.json has code "${level.code}", expected "${code}"`);
  process.exit(1);
}

const idx = data.findIndex((l) => l.code === code);
if (idx === -1) {
  console.error(`No level "${code}" in quiz-data.json`);
  process.exit(1);
}

data[idx] = level;
writeFileSync(dataPath, JSON.stringify(data, null, 2) + '\n', 'utf8');

const qCount = level.parts.reduce((n, p) => n + p.questions.length, 0);
console.log(`✓ Applied ${code}: ${level.parts.length} parts, ${qCount} questions. Now run: npm run check:quiz`);
