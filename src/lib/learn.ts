import rawQuizData from '@/data/quiz-data.json';
import type { Lang } from '@/lib/LanguageContext';

export type Question = {
  q: string;
  options: string[];
  correct: number;
  /** One-line reason the correct answer is right — shown after answering. */
  explanation?: string;
};

export type Part = {
  num: number;
  title: string;
  /** Reading passage shown above every question in the part (reading-comprehension parts only). */
  passage?: string;
  questions: Question[];
};

export type Level = {
  code: string;
  name: string;
  parts: Part[];
};

export const QUIZ_DATA = rawQuizData as Level[];

/** CEFR order — index in QUIZ_DATA matches this. */
export const LEVEL_CODES = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
export type LevelCode = (typeof LEVEL_CODES)[number];

export const PASS_MARK = 50;

const LEVEL_DESC: Record<LevelCode, { en: string; my: string }> = {
  A1: { en: 'Beginner', my: 'အခြေခံ' },
  A2: { en: 'Elementary', my: 'မူလတန်း' },
  B1: { en: 'Intermediate', my: 'အလယ်အလတ်' },
  B2: { en: 'Upper-Intermediate', my: 'အလယ်အလတ် အထက်ပိုင်း' },
  C1: { en: 'Advanced', my: 'အဆင့်မြင့်' },
  C2: { en: 'Mastery', my: 'ကျွမ်းကျင်' },
};

export function levelDesc(code: string, lang: Lang): string {
  const entry = LEVEL_DESC[code as LevelCode];
  if (!entry) return '';
  return lang === 'my' ? entry.my : entry.en;
}

export function normalizeLevelCode(raw: string | undefined): LevelCode | null {
  if (!raw) return null;
  const upper = raw.toUpperCase();
  return (LEVEL_CODES as readonly string[]).includes(upper) ? (upper as LevelCode) : null;
}

export function getLevel(code: string): Level | undefined {
  return QUIZ_DATA.find((level) => level.code === code);
}

export function getPart(code: string, partNum: number): Part | undefined {
  return getLevel(code)?.parts.find((part) => part.num === partNum);
}

export function partKey(code: string, partNum: number): string {
  return `${code}-${partNum}`;
}

/* ---- progress-aware unlock + scoring logic (mirrors the prototype) ---- */

export type PartResult = { best: number; passed: boolean };
export type ProgressMap = Record<string, PartResult>;

export function isLevelUnlocked(code: string, progress: ProgressMap): boolean {
  // A1–C1 are always enterable (their Part 1 is open by default).
  if (code !== 'C2') return true;
  // C2 unlocks only once C1 Part 10 has been passed.
  return progress[partKey('C1', 10)]?.passed === true;
}

export function isPartUnlocked(code: string, partNum: number, progress: ProgressMap): boolean {
  if (partNum === 1) return isLevelUnlocked(code, progress);
  return progress[partKey(code, partNum - 1)]?.passed === true;
}

export function passedPartCount(code: string, progress: ProgressMap): number {
  const level = getLevel(code);
  if (!level) return 0;
  return level.parts.filter((part) => progress[partKey(code, part.num)]?.passed).length;
}

export type Tier = 'perfect' | 'excellent' | 'veryGood' | 'pass' | 'notYet';

export function tierFor(pct: number): Tier {
  if (pct === 100) return 'perfect';
  if (pct >= 90) return 'excellent';
  if (pct >= 70) return 'veryGood';
  if (pct >= PASS_MARK) return 'pass';
  return 'notYet';
}
