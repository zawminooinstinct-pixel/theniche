import nexusVisual from '@/assets/project-nexus.jpg';
import mindfulVisual from '@/assets/project-mindful.jpg';
import mindfulVisual2 from '@/assets/project-mindful-2.jpg';
import pawVisual from '@/assets/project-paw.jpg';
import aureliaVisual from '@/assets/project-aurelia.jpg';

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
    title: 'Nexus Platform',
    category: 'Product / Platform',
    tech: 'Webflow, Figma, React',
    description: 'A clearer digital home for a platform built to make complex work feel simple.',
    longDescription: "Complex, interconnected work has a way of feeling like noise — more panels, more numbers, more urgency than any one person can hold at once. The idea behind Nexus was to design the opposite: an interface that stayed quiet even when the work underneath was not.\n\nNexus is a platform product that helps teams manage complex work without losing the thread. I led the interface design and front-end build, focusing on a clear information hierarchy, generous spacing, and a restrained visual language that lets the data do the talking rather than compete for attention. The result feels less like software and more like a well-organised desk. This project is under an active NDA, so I am not able to name the client or link to the live site.",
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
    description: 'A private, bilingual space for Myanmar people abroad to pause, be heard, and find their next step.',
    longDescription: "For someone reaching out to Zaw Win Htun, this is often the first time they have admitted — even to themselves — that they need to talk to someone. The site's only job was to make that moment feel safe before a single word is exchanged. That shaped almost every decision: a quiet, unhurried layout instead of the usual 'book now' urgency, and bilingual English and Myanmar from the ground up, because the language someone reaches for when something is genuinely difficult is not always the one they use day to day.\n\nZaw Win Htun offers mindfulness and life coaching for Myanmar people living far from home, many in Japan. Trust needed to be earned through specifics, not adjectives, so the credentials section is grounded in real retreats and training rather than vague claims. A running journal lets new writing go live without ever touching code.",
    status: 'Live',
    visual: mindfulVisual,
    slug: 'zaw-win-htun',
    kind: 'coaching',
    liveUrl: 'https://zawwinhtun.com',
    gallery: [mindfulVisual2],
  },
  {
    number: '03',
    title: 'Paw & Parcel',
    category: 'E-commerce / Brand',
    tech: 'Shopify, Art Direction',
    description: 'A warm, playful shop experience for better things for very good pets. No longer online.',
    longDescription: 'Most pet brands pick a lane: clinical and forgettable, or so cartoonish it stops feeling premium. Paw & Parcel needed to sit between the two — warm enough to feel like it was made by someone who actually loves their dog, without tipping into kitsch.\n\nPaw & Parcel was a small e-commerce brand for thoughtfully made pet essentials. I art-directed the product photography, designed the storefront, and built the Shopify theme, treating pets and their people with equal care throughout. The project is no longer online, but it remains a piece of work I am proud of for its warmth and restraint.',
    status: 'No longer online',
    visual: pawVisual,
    slug: 'paw-and-parcel',
    kind: 'commerce',
  },
  {
    number: '04',
    title: 'Aurelia Yachts',
    category: 'Redesign Concept',
    tech: 'Figma, UX Direction',
    description: 'A quieter, more confident digital direction for a world built around the water.',
    longDescription: 'Luxury brands often mistake more for better — more motion, more ornamentation, more competing for attention. Aurelia Yachts started from the opposite belief: that clarity is the truest luxury, and vessels built with real craft do not need to shout to be taken seriously.\n\nAurelia Yachts is a redesign concept exploring how a luxury yacht brand could present itself online with more confidence and less clutter. The existing digital presence was loud and busy; this concept strips everything back to a quiet, editorial layout that lets the craft of the vessels speak first. It is an exploration of direction rather than a shipped product.',
    status: 'Redesign concept',
    visual: aureliaVisual,
    slug: 'aurelia-yachts',
    kind: 'yacht',
  },
];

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

export const maintenanceNote = 'Ongoing maintenance, bug fixes, and updates start at $99/month, scaling to $199/month for larger or more active sites.';

export type ProcessStage = {
  number: string;
  title: string;
  description: string;
};

export const processStages: ProcessStage[] = [
  { number: '01', title: 'Listen', description: 'We start with what you know, what you need, and what you want to change.' },
  { number: '02', title: 'Shape', description: 'Together, we find the idea, voice, and direction that feels most like you.' },
  { number: '03', title: 'Make', description: 'I turn that direction into a considered, responsive digital experience.' },
  { number: '04', title: 'Refine', description: 'We look closely, make it better, and make sure it works in the real world.' },
  { number: '05', title: 'Launch', description: 'You go live with something useful, ownable, and ready for what comes next.' },
];

export type Principle = {
  number: string;
  title: string;
  description: string;
};

export const principles: Principle[] = [
  { number: '01', title: 'Clarity is generous.', description: 'Good design makes room for people. It helps them understand, decide, and move with confidence.' },
  { number: '02', title: 'Details do the talking.', description: 'The small decisions are often the ones people remember. Nothing is too minor to care about.' },
  { number: '03', title: 'Build for the long run.', description: 'A website should be a useful tool, not a finished monument. Make it flexible. Make it yours.' },
];

export const navItems: [string, string][] = [
  ['Work', 'work'],
  ['Services', 'services'],
  ['Process', 'process'],
  ['About', 'about'],
  ['Journal', 'journal'],
  ['Contact', 'contact'],
];

export const contactEmail = 'zaw@theniche.dev';
export const whatsappUrl = 'https://wa.me/66816194875';
