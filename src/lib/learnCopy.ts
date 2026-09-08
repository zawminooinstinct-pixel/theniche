import type { Lang } from '@/lib/LanguageContext';
import type { Tier } from '@/lib/learn';

/** UI chrome for the Learn section. Quiz questions themselves stay in English. */
type Copy = {
  brand: string;
  beta: string;
  navBack: (label: string) => string;

  // landing
  landingTitleA: string;
  landingTitleEm: string;
  landingIntro: string;
  storageNote: string;
  partsPassed: (n: number) => string;
  partsPerLevel: string;
  locked: string;
  c2Locked: string;
  levelsCrumb: string;

  // level / parts
  levelHint: string;
  partTitlesHeading: string;
  partLabel: (n: number) => string;
  startPart: string;
  reviewPart: string;
  continuePart: string;

  // quiz
  questionCounter: (i: number, total: number) => string;
  answerCorrect: string;
  answerWrong: string;
  nextQuestion: string;
  seeResults: string;
  quizCrumb: (code: string) => string;

  // results
  resultsTitle: string;
  tier: Record<Tier, string>;
  msgPerfect: string;
  msgPassed: string;
  msgFailed: string;
  retryPart: string;
  nextPart: string;
  backToLevel: (code: string) => string;
  reviewHeading: string;
  bestSoFar: (pct: number) => string;
};

const en: Copy = {
  brand: 'TheNiche Learn',
  beta: 'Beta',
  navBack: (label) => `← ${label}`,

  landingTitleA: 'Find your English',
  landingTitleEm: 'level',
  landingIntro:
    'CEFR A1 to C2 — multiple choice, 10 parts per level, 10 questions per part. Pass a part with 50% to open the next one.',
  storageNote:
    'Progress is saved in this browser only — no account needed. Clearing your browser data will reset it. Question content is in beta and still being refined.',
  partsPassed: (n) => `${n}/10 parts passed`,
  partsPerLevel: '10 parts · 10 questions each',
  locked: 'Locked',
  c2Locked: 'Unlocks after C1 Part 10',
  levelsCrumb: 'Levels',

  levelHint: 'Pass a part with 50% or more to unlock the next one.',
  partTitlesHeading: 'Part titles',
  partLabel: (n) => `Part ${n}`,
  startPart: 'Start',
  reviewPart: 'Retry',
  continuePart: 'Continue',

  questionCounter: (i, total) => `Question ${i} of ${total}`,
  answerCorrect: 'Correct.',
  answerWrong: 'Not quite — the correct answer is highlighted above.',
  nextQuestion: 'Next question',
  seeResults: 'See results',
  quizCrumb: (code) => `${code} parts`,

  resultsTitle: 'Results',
  tier: {
    perfect: 'Perfect',
    excellent: 'Excellent',
    veryGood: 'Very Good',
    pass: 'Pass',
    notYet: 'Not Yet',
  },
  msgPerfect: 'Flawless run.',
  msgPassed: "Nice work — you've unlocked the next part.",
  msgFailed: "You need 50% to pass. Have another go whenever you're ready.",
  retryPart: 'Retry part',
  nextPart: 'Next part',
  backToLevel: (code) => `Back to ${code}`,
  reviewHeading: 'Answer review',
  bestSoFar: (pct) => `Best so far: ${pct}%`,
};

const my: Copy = {
  brand: 'TheNiche Learn',
  beta: 'ဘီတာ',
  navBack: (label) => `← ${label}`,

  landingTitleA: 'သင့် အင်္ဂလိပ်စာ',
  landingTitleEm: 'အဆင့်ကို ရှာဖွေပါ',
  landingIntro:
    'CEFR A1 မှ C2 — ဖြေဆိုရန် ရွေးချယ်စရာများဖြင့်၊ အဆင့်တစ်ခုလျှင် အပိုင်း ၁၀ ပိုင်း၊ အပိုင်းတစ်ခုလျှင် မေးခွန်း ၁၀ ခု။ နောက်အပိုင်းကို ဖွင့်ရန် အပိုင်းတစ်ခုကို ၅၀% ဖြင့် အောင်မြင်ပါ။',
  storageNote:
    'တိုးတက်မှုကို ဤ browser တွင်သာ သိမ်းဆည်းသည် — အကောင့် မလိုအပ်ပါ။ browser data ကို ရှင်းလင်းပါက ပြန်လည် စတင်မည်။ မေးခွန်းများသည် ဘီတာ အဆင့်ဖြစ်ပြီး ဆက်လက် ပြင်ဆင်နေဆဲ ဖြစ်သည်။',
  partsPassed: (n) => `အပိုင်း ${n}/10 အောင်မြင်ပြီး`,
  partsPerLevel: 'အပိုင်း ၁၀ ပိုင်း · တစ်ပိုင်းလျှင် မေးခွန်း ၁၀ ခု',
  locked: 'သော့ခတ်ထား',
  c2Locked: 'C1 အပိုင်း ၁၀ အောင်မြင်ပါက ဖွင့်ပေးမည်',
  levelsCrumb: 'အဆင့်များ',

  levelHint: 'နောက်အပိုင်းကို ဖွင့်ရန် အပိုင်းတစ်ခုကို ၅၀% အထက်ဖြင့် အောင်မြင်ပါ။',
  partTitlesHeading: 'အပိုင်း ခေါင်းစဉ်များ',
  partLabel: (n) => `အပိုင်း ${n}`,
  startPart: 'စတင်ရန်',
  reviewPart: 'ပြန်စမ်းရန်',
  continuePart: 'ဆက်လုပ်ရန်',

  questionCounter: (i, total) => `မေးခွန်း ${i} / ${total}`,
  answerCorrect: 'မှန်ပါသည်။',
  answerWrong: 'မမှန်သေးပါ — အဖြေမှန်ကို အပေါ်တွင် ဖော်ပြထားသည်။',
  nextQuestion: 'နောက်မေးခွန်း',
  seeResults: 'ရလဒ် ကြည့်ရန်',
  quizCrumb: (code) => `${code} အပိုင်းများ`,

  resultsTitle: 'ရလဒ်',
  tier: {
    perfect: 'အပြည့်',
    excellent: 'အလွန်ကောင်း',
    veryGood: 'တော်တော်ကောင်း',
    pass: 'အောင်မြင်',
    notYet: 'မအောင်သေး',
  },
  msgPerfect: 'အမှားကင်းသော ဖြေဆိုမှု။',
  msgPassed: 'ကောင်းပါသည် — နောက်အပိုင်းကို ဖွင့်ပေးလိုက်ပါပြီ။',
  msgFailed: 'အောင်ရန် ၅၀% လိုအပ်သည်။ အဆင်သင့်ဖြစ်တဲ့အခါ ထပ်စမ်းကြည့်ပါ။',
  retryPart: 'အပိုင်း ပြန်စမ်းရန်',
  nextPart: 'နောက်အပိုင်း',
  backToLevel: (code) => `${code} သို့ ပြန်သွားရန်`,
  reviewHeading: 'အဖြေများ ပြန်ကြည့်ခြင်း',
  bestSoFar: (pct) => `အကောင်းဆုံး: ${pct}%`,
};

export function learnCopy(lang: Lang): Copy {
  return lang === 'my' ? my : en;
}
