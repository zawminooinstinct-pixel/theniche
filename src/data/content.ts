import type { Lang } from '@/lib/LanguageContext';
import nexusVisual from '@/assets/project-nexus.jpg';
import zawWinHtunVisual from '@/assets/project-zawwinhtun.jpg';
import pawVisual from '@/assets/project-petsheaven.jpg';
import aureliaVisual from '@/assets/project-aurelia.jpg';

/** Merges a Myanmar translation (keyed by `key`) over an English item when lang is 'my'. Falls back to English for any field the translation doesn't cover. */
function applyLang<T extends Record<string, unknown>>(
  items: T[],
  key: keyof T,
  translations: Record<string, Partial<T>>,
  lang: Lang
): T[] {
  if (lang !== 'my') return items;
  return items.map((item) => ({ ...item, ...(translations[String(item[key])] ?? {}) }));
}

export type Project = {
  number: string;
  title: string;
  category: string;
  tech: string;
  description: string;
  longDescription: string;
  status: string;
  visual: string;
  slug: string;
  kind: 'dashboard' | 'coaching' | 'commerce' | 'yacht';
  liveUrl?: string;
  confidential?: boolean;
  gallery?: string[];
};

export const projects: Project[] = [
  {
    number: '01',
    title: 'Confidential Platform',
    category: 'Product / Platform',
    tech: 'Webflow, Figma, React',
    description: "Under NDA, so I can't show what it looks like — but the brief was a complex internal tool: a dashboard, role-based accounts, and things that actually work.",
    longDescription: "Complex, interconnected work has a way of feeling like noise — more panels, more numbers, more urgency than any one person can hold at once. The idea here was to design the opposite: an interface that stayed quiet even when the work underneath was not.\n\nThis is a platform product that helps teams manage complex work without losing the thread. I led the interface design and front-end build, focusing on a clear information hierarchy, generous spacing, and a restrained visual language that lets the data do the talking rather than compete for attention. The result feels less like software and more like a well-organised desk. This project is under an active NDA, so I am not able to name the client or link to the live site.",
    status: 'Live — Confidential',
    visual: nexusVisual,
    slug: 'nexus-platform',
    kind: 'dashboard',
    confidential: true,
  },
  {
    number: '02',
    title: 'Zaw Win Htun',
    category: 'Coaching / Website',
    tech: 'PHP, Custom Build, Bilingual (EN/MY)',
    description: 'Built bilingual from day one — slowly and surely helping build a personal brand around real work.',
    longDescription: "For someone reaching out to Zaw Win Htun, this is often the first time they have admitted — even to themselves — that they need to talk to someone. The site's only job was to make that moment feel safe before a single word is exchanged. That shaped almost every decision: a quiet, unhurried layout instead of the usual 'book now' urgency, and bilingual English and Myanmar from the ground up, because the language someone reaches for when something is genuinely difficult is not always the one they use day to day.\n\nZaw Win Htun offers mindfulness and life coaching for Myanmar people living far from home, many in Japan. Trust needed to be earned through specifics, not adjectives, so the credentials section is grounded in real retreats and training rather than vague claims. A running journal lets new writing go live without ever touching code.",
    status: 'Live',
    visual: zawWinHtunVisual,
    slug: 'zaw-win-htun',
    kind: 'coaching',
    liveUrl: 'https://zawwinhtun.com',
  },
  {
    number: '03',
    title: "Pet's Heaven",
    category: 'E-commerce / Brand',
    tech: 'Shopify, Art Direction',
    description: "A small shop built to solve real pet-owners' needs — thoughtful pet food and accessories. Currently offline while things are on pause.",
    longDescription: "Most pet brands pick a lane: clinical and forgettable, or so cartoonish it stops feeling premium. Pet's Heaven needed to sit between the two — warm enough to feel like it was made by someone who actually loves their dog, without tipping into kitsch.\n\nPet's Heaven was a small e-commerce shop for thoughtfully made pet food and accessories. I art-directed the product photography, designed the storefront, and built the Shopify theme, treating pets and their people with equal care throughout. The shop is offline for now, but it remains a piece of work I am proud of for its warmth and restraint.",
    status: 'Offline — on pause',
    visual: pawVisual,
    slug: 'paw-and-parcel',
    kind: 'commerce',
  },
  {
    number: '04',
    title: 'Aurora Yachts',
    category: 'Redesign Concept',
    tech: 'Figma, UX Direction',
    description: 'Just a redesign concept — this one never made it to a live build. Purely a mockup: an idea for what a rebrand could look like.',
    longDescription: 'Luxury brands often mistake more for better — more motion, more ornamentation, more competing for attention. Aurora Yachts started from the opposite belief: that clarity is the truest luxury, and vessels built with real craft do not need to shout to be taken seriously.\n\nAurora Yachts is a redesign concept exploring how a luxury yacht brand could present itself online with more confidence and less clutter. The existing digital presence was loud and busy; this concept strips everything back to a quiet, editorial layout that lets the craft of the vessels speak first. It is an exploration of direction rather than a shipped product.',
    status: 'Redesign concept',
    visual: aureliaVisual,
    slug: 'aurelia-yachts',
    kind: 'yacht',
  },
];

const projectsMy: Record<string, Partial<Project>> = {
  'nexus-platform': {
    category: 'ထုတ်ကုန် / ပလက်ဖောင်း',
    description: 'NDA လက်မှတ်ရေးထိုးထားသောကြောင့် ပုံစံကို ပြသ၍မရပါ — ဒါပေမယ့် brief ကတော့ ရှုပ်ထွေးသော internal tool တစ်ခု ဖြစ်ခဲ့ပါတယ်: dashboard၊ role-based account များနှင့် အလုပ်ဖြစ်တဲ့ အရာများ။',
    longDescription: 'ရှုပ်ထွေးပြီး တစ်ခုနှင့်တစ်ခု ဆက်စပ်နေသော အလုပ်များသည် ဆူညံနေသကဲ့သို့ ခံစားရတတ်ပါသည် — panel များ၊ ကိန်းဂဏန်းများ၊ တစ်ဦးတည်း ထိန်းချုပ်နိုင်သည်ထက် ပိုမို အရေးပေါ်ဖြစ်လာသည်များ။ Confidential Platform ၏ အခြေခံအယူအဆမှာ ထိုနှင့် ဆန့်ကျင်ဘက် — အောက်ခံအလုပ်များ ဆူညံနေသော်လည်း တိတ်ဆိတ်နေသည့် interface တစ်ခုကို ဒီဇိုင်းဆွဲရန်ဖြစ်သည်။\n\nConfidential Platform သည် အဖွဲ့အစည်းများအား ရှုပ်ထွေးသော အလုပ်များကို လမ်းကြောင်းမပျောက်ဘဲ စီမံခန့်ခွဲနိုင်ရန် ကူညီပေးသော ပလက်ဖောင်း ထုတ်ကုန်တစ်ခုဖြစ်သည်။ ကျွန်တော်သည် interface ဒီဇိုင်းနှင့် front-end တည်ဆောက်မှုကို ဦးဆောင်ခဲ့ပြီး၊ ရှင်းလင်းသော အချက်အလက် အဆင့်ဆင့်စီစဉ်မှု၊ နေရာလွတ်များစွာ ချန်ထားမှု၊ ဒေတာကိုသာ အဓိကထားပြသပေးသည့် ချုပ်ထိန်းထားသော ရုပ်ပုံဗန်းကို အလေးထားခဲ့သည်။ ရလဒ်မှာ software တစ်ခုလို မဟုတ်ဘဲ စနစ်တကျရှိသော စားပွဲတစ်ခုကဲ့သို့ ခံစားရသည့် dashboard အတွေ့အကြုံဖြစ်သည်။ ဤပရောဂျက်သည် NDA လက်မှတ်ရေးထိုးထားခြင်းကြောင့် client အမည်ကို ဖော်ပြခြင်း (သို့) live site ကို လင့်ခ်တွဲပေးခြင်း မပြုနိုင်ပါ။',
    status: 'အသုံးပြုနေဆဲ — လျှို့ဝှက်ချက်',
  },
  'zaw-win-htun': {
    category: 'နှစ်သိမ့်ဆွေးနွေးမှု / ဝဘ်ဆိုက်',
    description: 'ပထမနေ့ကတည်းက နှစ်ဘာသာဖြင့် တည်ဆောက်ထားပါတယ် — တဖြည်းဖြည်း၊ ယုံကြည်စိတ်ချစွာ တကယ့်အလုပ်ပေါ် အခြေခံတဲ့ ကိုယ်ရေးကိုယ်တာ ကုန်အမှတ်တံဆိပ် တည်ဆောက်ဖို့ ကူညီပေးခဲ့ပါတယ်။',
    status: 'အသုံးပြုနေဆဲ',
    longDescription: 'Zaw Win Htun ထံ ဆက်သွယ်လာသူတစ်ဦးအတွက် ၎င်းသည် မိမိကိုယ်တိုင်ပင် တစ်စုံတစ်ယောက်နှင့် စကားပြောရန် လိုအပ်ကြောင်း ပထမဆုံး အသိအမှတ်ပြုမိသည့် အချိန်ဖြစ်လေ့ရှိသည်။ ဤဝဘ်ဆိုက်၏ တာဝန်တစ်ခုတည်းမှာ တစ်လုံးမျှ စကားမပြောမီ ထိုအချိန်ကို လုံခြုံသည်ဟု ခံစားရအောင် ပြုလုပ်ရန်ဖြစ်သည်။ ၎င်းက ဆုံးဖြတ်ချက် အားလုံးနီးပါးကို ပုံသွင်းပေးခဲ့သည် — ပုံမှန် "ယခုပင် စာရင်းပေးမည်" ဟူသော အလျင်စလိုမှုအစား တိတ်ဆိတ်ငြိမ်သက်သော layout တစ်ခု၊ ပြီးတော့ အင်္ဂလိပ်နှင့် မြန်မာ နှစ်ဘာသာဖြင့် အခြေခံအဆင့်မှစ၍ တည်ဆောက်ထားခြင်း — အကြောင်းမှာ တစ်စုံတစ်ခု တကယ်ပင် ခက်ခဲသောအခါ လူတစ်ဦး ရွေးချယ်မည့် ဘာသာစကားသည် နေ့စဉ်သုံးနေကျ ဘာသာစကားနှင့် မတူတတ်သောကြောင့်ဖြစ်သည်။\n\nZaw Win Htun သည် ဂျပန်နိုင်ငံအပါအဝင် နေရပ်ဝေးရာ ရောက်ရှိနေသော မြန်မာများအတွက် mindfulness နှင့် life coaching ဝန်ဆောင်မှုပေးသည်။ ယုံကြည်မှုကို အသေးစိတ်ချက်များဖြင့် ရရှိရမည်ဖြစ်သောကြောင့်၊ အထူးအားဖြင့် နာမဝိသေသနများဖြင့်မဟုတ်ဘဲ၊ credentials အပိုင်းကို တကယ့် retreat များနှင့် training များအပေါ် အခြေခံ၍ တည်ဆောက်ထားသည်။ လည်ပတ်နေသော ဂျာနယ်တစ်ခုက code ကို လက်ဖြင့်မထိဘဲ စာအသစ်များ ထုတ်ဝေနိုင်စေသည်။',
  },
  'paw-and-parcel': {
    category: 'အီးကွန်မတ်စ် / ကုန်အမှတ်တံဆိပ်',
    description: 'အိမ်မွေးတိရစ္ဆာန် ပိုင်ရှင်များရဲ့ တကယ့်လိုအပ်ချက်ကို ဖြေရှင်းဖို့ တည်ဆောက်ထားတဲ့ ဆိုင်ငယ်တစ်ခု — စဉ်းစားတွေးခေါ်ထားတဲ့ အစားအစာနှင့် ပစ္စည်းများ။ လောလောဆယ် ခေတ္တရပ်နားထားပြီး အွန်လိုင်းမှ ပိတ်ထားပါတယ်။',
    longDescription: "အိမ်မွေးတိရစ္ဆာန် ကုန်အမှတ်တံဆိပ်အများစုသည် လမ်းကြောင်းတစ်ခုကို ရွေးချယ်လေ့ရှိသည် — ပညာရှင်ဆန်ပြီး မှတ်မိရန်ခက်ခဲသော ပုံစံ၊ သို့မဟုတ် ကာတွန်းဆန်လွန်းသဖြင့် အဆင့်မြင့်ကြောင်း မခံစားရတော့ခြင်း။ Pet's Heaven သည် ထိုနှစ်ခုကြားတွင် ရပ်တည်ရန် လိုအပ်ခဲ့သည် — ခွေးကို တကယ်ချစ်သူတစ်ဦးက ပြုလုပ်ပေးသကဲ့သို့ ခံစားရလောက်အောင် နွေးထွေးသော်လည်း ရယ်စရာမဖြစ်လွန်းအောင်။\n\nPet's Heaven သည် စဉ်းစားတွေးခေါ်၍ ပြုလုပ်ထားသော အိမ်မွေးတိရစ္ဆာန် လိုအပ်ချက်များအတွက် အီးကွန်မတ်စ် ကုန်အမှတ်တံဆိပ်ငယ်တစ်ခုဖြစ်သည်။ ကျွန်တော်သည် ကုန်ပစ္စည်း ဓာတ်ပုံရိုက်ကူးမှုကို ညွှန်ကြားပေးခဲ့ပြီး၊ ဆိုင်ရှေ့ဆိုင်ကို ဒီဇိုင်းဆွဲကာ Shopify theme ကို တည်ဆောက်ခဲ့ပြီး၊ အိမ်မွေးတိရစ္ဆာန်များနှင့် ၎င်းတို့ပိုင်ရှင်များကို တန်းတူ ဂရုစိုက်မှုဖြင့် ဆက်ဆံခဲ့သည်။ ဤပရောဂျက်သည် ယခုအခါ အွန်လိုင်းတွင် မရှိတော့သော်လည်း ၎င်း၏ နွေးထွေးမှုနှင့် ချုပ်ထိန်းမှုအတွက် ကျွန်တော် ဂုဏ်ယူမိသည့် လက်ရာတစ်ခု အဖြစ် ကျန်ရှိနေဆဲဖြစ်သည်။",
    status: 'ပိတ်ထား — ခေတ္တရပ်နားထား',
  },
  'aurelia-yachts': {
    category: 'ပြန်လည်ဒီဇိုင်း အကြံအစည်',
    description: 'ပြန်လည်ဒီဇိုင်း အကြံအစည်တစ်ခုသာ ဖြစ်ပါတယ် — ဒါက live build အထိ မရောက်ခဲ့ပါဘူး။ mockup တစ်ခုသက်သက်ပါ — rebrand လုပ်ရင် ဘယ်လိုဖြစ်နိုင်မလဲဆိုတဲ့ idea တစ်ခုပါ။',
    longDescription: 'ဇိမ်ခံ ကုန်အမှတ်တံဆိပ်များသည် များလေကောင်းလေဟု မှားယွင်းစွာ ယူဆလေ့ရှိသည် — လှုပ်ရှားမှု ပိုများခြင်း၊ အလှဆင်မှု ပိုများခြင်း၊ အာရုံစိုက်မှုအတွက် ပိုပြိုင်ဆိုင်ခြင်း။ Aurora Yachts သည် ဆန့်ကျင်ဘက် ယုံကြည်ချက်မှ စတင်ခဲ့သည် — ရှင်းလင်းမှုသည် စစ်မှန်သော ဇိမ်ခံမှုဖြစ်ပြီး၊ တကယ့်လက်ရာဖြင့် တည်ဆောက်ထားသော သင်္ဘောများသည် အသိအမှတ်ပြုခံရရန် အော်ဟစ်စရာ မလိုအပ်ဟူသောအချက်။\n\nAurora Yachts သည် ဇိမ်ခံ ရွက်လှေ ကုန်အမှတ်တံဆိပ်တစ်ခုအနေဖြင့် အွန်လိုင်းတွင် ယုံကြည်မှုနှင့် ရှုပ်ထွေးမှုနည်းစွာ မိမိကိုယ်ကို မည်သို့ ဖော်ပြနိုင်မည်ကို စူးစမ်းသည့် ပြန်လည်ဒီဇိုင်း အကြံအစည်တစ်ခုဖြစ်သည်။ ယခင် ဒစ်ဂျစ်တယ် ပုံရိပ်သည် ဆူညံပြီး အလုပ်များနေခဲ့သည်၊ ဤအကြံအစည်က အားလုံးကို ပြန်လည်ဖယ်ရှား၍ သင်္ဘောများ၏ လက်ရာကို ဦးစွာ ပြောပြစေမည့် တိတ်ဆိတ်သော အယ်ဒီတာဆန်သည့် layout သို့ ရောက်ရှိစေသည်။ ၎င်းသည် ထုတ်ပြန်ပြီးသား ထုတ်ကုန်တစ်ခုထက် ဦးတည်ချက်တစ်ခုကို စူးစမ်းခြင်းသာ ဖြစ်သည်။',
    status: 'ပြန်လည်ဒီဇိုင်း အကြံအစည်',
  },
};

export function localizedProjects(lang: Lang): Project[] {
  return applyLang(projects, 'slug', projectsMy, lang);
}

export type Service = {
  number: string;
  title: string;
  description: string;
  points: string[];
};

export const services: Service[] = [
  {
    number: '01',
    title: 'Web design',
    description: 'Thoughtful interfaces that make the right things feel obvious.',
    points: ['Interface design', 'Design systems', 'Prototyping', 'Art direction'],
  },
  {
    number: '02',
    title: 'Web development',
    description: 'Fast, flexible websites built to last beyond the launch.',
    points: ['React & Webflow builds', 'CMS integration', 'Performance optimisation', 'Accessibility'],
  },
  {
    number: '03',
    title: 'Brand direction',
    description: 'A visual point of view that makes your work feel like yours.',
    points: ['Visual identity', 'Typography & colour', 'Brand guidelines', 'Asset design'],
  },
  {
    number: '04',
    title: 'Digital strategy',
    description: 'A clear path from where you are to where you want to be.',
    points: ['Discovery & research', 'Information architecture', 'Content strategy', 'Roadmapping'],
  },
];

const servicesMy: Record<string, Partial<Service>> = {
  '01': {
    title: 'ဝဘ်ဒီဇိုင်း',
    description: 'မှန်ကန်သော အရာများကို ထင်ရှားစေမည့် ဂရုတစိုက် တွေးထားသော interface များ။',
    points: ['Interface ဒီဇိုင်း', 'Design system များ', 'Prototype ပြုလုပ်ခြင်း', 'အနုပညာ ညွှန်ကြားမှု'],
  },
  '02': {
    title: 'ဝဘ်ဆိုက် တည်ဆောက်ခြင်း',
    description: 'ဖွင့်လှစ်ပြီးနောက်လည်း ခံနိုင်ရည်ရှိစေရန် တည်ဆောက်ထားသော မြန်ဆန်၍ ပြောင်းလွယ်ပြင်လွယ်ရှိသော ဝဘ်ဆိုက်များ။',
    points: ['React & Webflow တည်ဆောက်ခြင်း', 'CMS ချိတ်ဆက်ခြင်း', 'စွမ်းဆောင်ရည် မြှင့်တင်ခြင်း', 'အသုံးပြုနိုင်မှု'],
  },
  '03': {
    title: 'ကုန်အမှတ်တံဆိပ် ညွှန်ကြားမှု',
    description: 'သင့်လက်ရာကို သင့်ပိုင်ဟု ခံစားရစေမည့် အမြင်ရှုထောင့်တစ်ခု။',
    points: ['မြင်ကွင်း အထောက်အထား', 'စာလုံးပုံစံ & အရောင်', 'Brand လမ်းညွှန်ချက်များ', 'Asset ဒီဇိုင်း'],
  },
  '04': {
    title: 'ဒစ်ဂျစ်တယ် မဟာဗျူဟာ',
    description: 'သင်ရှိနေရာမှ သင်ရောက်ချင်ရာသို့ ရှင်းလင်းသော လမ်းကြောင်းတစ်ခု။',
    points: ['စူးစမ်းလေ့လာမှု', 'အချက်အလက် ဖွဲ့စည်းပုံ', 'အကြောင်းအရာ မဟာဗျူဟာ', 'အစီအစဉ် ချမှတ်ခြင်း'],
  },
};

export function localizedServices(lang: Lang): Service[] {
  return applyLang(services, 'number', servicesMy, lang);
}

export type PricingPackage = {
  number: string;
  type: string;
  audience: string;
  price: string;
  speed: string;
};

export const pricingPackages: PricingPackage[] = [
  {
    number: '01',
    type: 'Premium One-Page / Landing Page',
    audience: 'Personal brands, consultants, event launches',
    price: '$500 – $1,200',
    speed: '2 – 4 days',
  },
  {
    number: '02',
    type: 'Standard Core Business Site (3–5 pages)',
    audience: 'Local businesses — clinics, contractors, law firms',
    price: '$1,500 – $3,500',
    speed: '1 – 2 weeks',
  },
  {
    number: '03',
    type: 'Custom Web App with PHP Database',
    audience: 'Dynamic startups, custom dashboards, inventory systems',
    price: '$4,000 – $8,000+',
    speed: '3 – 6 weeks',
  },
];

const pricingPackagesMy: Record<string, Partial<PricingPackage>> = {
  '01': {
    type: 'Premium တစ်မျက်နှာတည်း / Landing Page',
    audience: 'ကိုယ်ပိုင် ကုန်အမှတ်တံဆိပ်များ၊ အတိုင်ပင်ခံများ၊ ပွဲအသစ် စတင်ခြင်းများ',
    speed: '၂ – ၄ ရက်',
  },
  '02': {
    type: 'အခြေခံ လုပ်ငန်းဆိုက် (စာမျက်နှာ ၃–၅ မျက်နှာ)',
    audience: 'ဒေသတွင်း လုပ်ငန်းများ — ဆေးခန်းများ၊ ကန်ထရိုက်တာများ၊ ရှေ့နေအဖွဲ့များ',
    speed: '၁ – ၂ ပတ်',
  },
  '03': {
    type: 'PHP ဒေတာဘေ့စ်ပါ ကိုယ်ပိုင် Web App',
    audience: 'အသစ်စတင်နေသော startup များ၊ ကိုယ်ပိုင် dashboard များ၊ ကုန်ပစ္စည်း စီမံခန့်ခွဲမှု စနစ်များ',
    speed: '၃ – ၆ ပတ်',
  },
};

export function localizedPricingPackages(lang: Lang): PricingPackage[] {
  return applyLang(pricingPackages, 'number', pricingPackagesMy, lang);
}

export const maintenanceNote = 'Ongoing maintenance, bug fixes, and updates start at $99/month, scaling to $199/month for larger or more active sites.';
export const maintenanceNoteMy = 'စဉ်ဆက်မပြတ် ပြုပြင်ထိန်းသိမ်းမှု၊ bug ပြင်ဆင်ခြင်းနှင့် update များကို တစ်လလျှင် $99 မှ စတင်ပြီး၊ ပိုမိုကြီးမား (သို့） အသုံးများသော site များအတွက် တစ်လလျှင် $199 အထိ တိုးမြင့်နိုင်ပါသည်။';

export type ProcessStage = {
  number: string;
  title: string;
  description: string;
};

export const processStages: ProcessStage[] = [
  { number: '01', title: 'Listen', description: "We start with your actual goal — then talk honestly about budget and timeline, including where your site gets hosted, since cheap and fast aren't always the same thing." },
  { number: '02', title: 'Shape', description: "A sundial and a smartwatch both answer the same question — what time is it? Your idea is the question that doesn't change; its shape depends on the tools available today. We set the foundation together, then I shape it into form." },
  { number: '03', title: 'Make', description: "What actually gets built is shaped by what's real — your timeline, your budget, and who signs off. I work within those constraints, not around them." },
  { number: '04', title: 'Refine', description: "I refine the work against what's actually in front of us — but what passes and what doesn't is always your call, not mine." },
  { number: '05', title: 'Launch', description: "You get to sit back and watch it live for a while — before we decide together what's worth improving next." },
];

const processStagesMy: Record<string, Partial<ProcessStage>> = {
  '01': { title: 'နားထောင်ခြင်း', description: 'သင့်ရဲ့ တကယ့် ရည်မှန်းချက်ကနေ စတင်ပါတယ် — ပြီးရင် ဘတ်ဂျက်နဲ့ အချိန်ဇယားအကြောင်း ရိုးသားစွာ ဆွေးနွေးပါတယ်၊ ဆိုက်ကို ဘယ်မှာ hosting လုပ်မလဲဆိုတာပါ အပါအဝင်ပေါ့ — ဈေးချိုတာနဲ့ မြန်တာက အမြဲတမ်း တူညီတာ မဟုတ်လို့ပါ။' },
  '02': { title: 'ပုံဖော်ခြင်း', description: 'နေရောင်နာရီနဲ့ စမတ်နာရီ ဟာ တူညီတဲ့ မေးခွန်းကို ဖြေဆိုနေကြပါတယ် — အချိန်ဘယ်လောက်ရှိပြီလဲဆိုတာပါ။ သင့် idea ဟာ မပြောင်းလဲတဲ့ မေးခွန်းဖြစ်ပြီး၊ ဒါက ဘယ်လိုပုံစံနဲ့ ပေါ်လာမလဲဆိုတာက ယနေ့ရရှိနိုင်တဲ့ tool တွေအပေါ် မူတည်ပါတယ်။ အတူတကွ အခြေခံကို သတ်မှတ်ပြီး၊ ကျွန်တော်က ပုံစံဖော်ပေးပါမယ်။' },
  '03': { title: 'ပြုလုပ်ခြင်း', description: 'ဘာတွေ တကယ်တည်ဆောက်နိုင်မလဲဆိုတာဟာ တကယ်ရရှိနိုင်တဲ့ အရာတွေအပေါ် မူတည်ပါတယ် — သင့်အချိန်ဇယား၊ ဘတ်ဂျက်နဲ့ ဆုံးဖြတ်ချက်ချမည့်သူ။ ကျွန်တော်က ဒီလက်တွေ့ကန့်သတ်ချက်တွေအတွင်းမှာ လုပ်ဆောင်ပါတယ်၊ ဒါတွေမပါဘဲ မဟုတ်ပါ။' },
  '04': { title: 'ပြန်လည် သုတ်သင်ခြင်း', description: 'ကျွန်တော့် အလုပ်ကို လက်ရှိအခြေအနေအတိုင်း ပြန်လည် ချောမွေ့အောင် လုပ်ပေမယ့် — ဘာအောင်မြင်၊ ဘာမအောင်မြင်ဆိုတာကတော့ အမြဲတမ်း သင့်ရဲ့ ဆုံးဖြတ်ချက်ပါ၊ ကျွန်တော့်ဟာ မဟုတ်ပါ။' },
  '05': { title: 'စတင်ဖွင့်လှစ်ခြင်း', description: 'ခဏနားပြီး live ဖြစ်နေတာကို ကြည့်ရှုနိုင်ပါတယ် — ဘာကို ဆက်လက် တိုးတက်အောင် လုပ်သင့်လဲဆိုတာ အတူတကွ ဆုံးဖြတ်ခြင်းမပြုမီပေါ့။' },
};

export function localizedProcessStages(lang: Lang): ProcessStage[] {
  return applyLang(processStages, 'number', processStagesMy, lang);
}

export type Principle = {
  number: string;
  title: string;
  description: string;
};

export const principles: Principle[] = [
  { number: '01', title: 'Start ugly. Just start.', description: "Don't be afraid of shipping something rough — be afraid of never shipping at all because you're worried what people will think. Start first, improve after." },
  { number: '02', title: 'Even the best started rough.', description: "Every great site — yes, even the big corporate ones — began as something ugly and unfinished. Your part is describing the idea, the goal, the situation. My part is shaping that into something real, together." },
  { number: '03', title: 'Build for the long run.', description: "A website should earn its keep, not sit as a finished monument. I'd rather ship something real and improve it through actual use than keep polishing something no one's tried yet." },
];

const principlesMy: Record<string, Partial<Principle>> = {
  '01': { title: 'အရင်ဆုံး စတင်ပါ။ လှချောနေဖို့ မလို။', description: 'အကုန်လုံး မပြီးမီ မစတင်ဖြစ်မှာကို မကြောက်ပါနဲ့ — တခြားသူတွေ ဘာထင်မလဲဆိုတာ စိုးရိမ်ပြီး လုံးဝ မစတင်ဖြစ်မှာကိုသာ ကြောက်ပါ။ အရင်စမ်း၊ နောက်မှ တိုးတက်အောင် လုပ်ပါ။' },
  '02': { title: 'အကောင်းဆုံးတွေတောင် အကြမ်းအားဖြင့်ပဲ စခဲ့ကြတာပါ။', description: 'ကြီးမားသော ကော်ပိုရိတ် site တွေအပါအဝင် ကောင်းမွန်တဲ့ site တိုင်းဟာ အကြမ်းထည်၊ မပြီးစီးသေးတဲ့ အဆင့်ကနေ အစပြုခဲ့ကြပါတယ်။ သင့်ရဲ့ အပိုင်းကတော့ idea၊ ရည်မှန်းချက်နဲ့ အခြေအနေကို ပြောပြရုံပါပဲ။ ကျွန်တော့်အပိုင်းကတော့ အတူတကွ ဆွေးနွေးပြီး ဒါကို တကယ့်အရာတစ်ခု ဖြစ်လာအောင် ပုံဖော်ပေးဖို့ပါ။' },
  '03': { title: 'ကြာရှည်ခံရန် တည်ဆောက်ပါ။', description: 'ဝဘ်ဆိုက်တစ်ခုသည် ပြီးပြည့်စုံသော အထိမ်းအမှတ်တစ်ခု အဖြစ် ရပ်နေမည့်အစား၊ အသုံးဝင်မှုကို သက်သေပြသင့်သည်။ ဘယ်သူမှ မသုံးကြည့်ရသေးတဲ့ အရာကို ဆက်ပြီး ချောမွေ့အောင်လုပ်နေမည့်အစား၊ တကယ့်အရာတစ်ခုကို စတင်ပြီး တကယ့်အသုံးပြုမှုမှတဆင့် တိုးတက်အောင် လုပ်ချင်ပါတယ်။' },
};

export function localizedPrinciples(lang: Lang): Principle[] {
  return applyLang(principles, 'number', principlesMy, lang);
}

export const navItems: [string, string][] = [
  ['Work', 'work'],
  ['Services', 'services'],
  ['Process', 'process'],
  ['About', 'about'],
  ['Journal', 'journal'],
  ['Learn', 'learn'],
  ['Contact', 'contact'],
];

const navItemsMy: [string, string][] = [
  ['လက်ရာများ', 'work'],
  ['ဝန်ဆောင်မှုများ', 'services'],
  ['လုပ်ငန်းစဉ်', 'process'],
  ['အကြောင်း', 'about'],
  ['ဂျာနယ်', 'journal'],
  ['သင်ယူရန်', 'learn'],
  ['ဆက်သွယ်ရန်', 'contact'],
];

export function localizedNavItems(lang: Lang): [string, string][] {
  return lang === 'my' ? navItemsMy : navItems;
}

export const contactEmail = 'zaw@theniche.dev';
export const whatsappUrl = 'https://wa.me/66816194875';
