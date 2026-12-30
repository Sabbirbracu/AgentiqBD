import { countryOptions } from '@/lib/audit-booking';
import { photos } from '@/lib/blog/photos';
import { coreServices, site } from '@/lib/content';

/**
 * "Become a partner" page (/partners): copy, commission policy, form fields and validation.
 *
 * Commission policy, from the owner's own message to a partner (2026-12-29):
 *   - base: payments received from the client, minus only third-party costs listed in the agreement before the project
 *     starts. Taxes are handled by Agentiq BD and never deducted.
 *   - 20% on payments received in the first year, 10% in the second; 24 months per client from their first payment. The
 *     rate depends on when the payment is received, not on when a project starts.
 *   - payable within 7 days after each client payment clears (no waiting for project completion); refunds adjust it
 *   - minimum withdrawal $50; payment method and transfer fees are agreed in the agreement
 * Change numbers in `commission` only: the page, FAQs, metadata, llms.txt and the confirmation email read from it.
 *
 * TODO(owner): confirm these before they are treated as promises:
 *   - clients Agentiq BD already knows do not count (drafted rule)
 *   - the 20% / 10% is for Refer only; in Deliver together and White-label the partner sets their own price
 *   - `promises` items marked "confirm", and "free to join"
 *   - `replyTime`: how fast you answer applications (empty = not shown)
 *
 * Applications are submitted to /api/partners, which emails them to the team and a confirmation to the applicant
 * through Resend and saves them in our dashboard (lib/server/save-application.ts). Keep the privacy policy in step if the form changes.
 */

export const partnerPath = '/partners';

/** Shown in the success message when set, e.g. "within 2 working days". */
export const replyTime = '';

export const commission = {
  /** % of eligible client payments received in the first year. */
  firstYear: 20,
  /** % of eligible client payments received in the second year. */
  secondYear: 10,
  /** Days after a client payment clears. */
  payoutDays: 7,
  /** Minimum withdrawal in USD. */
  minWithdrawal: 50,
};

const { firstYear, secondYear, payoutDays, minWithdrawal } = commission;

export const payoutTimeText = `Within ${payoutDays} days after each client payment clears. You do not wait for the project to be completed.`;

export const payoutMethodText = `We agree the payment method, and any transfer fee, with you in the agreement before you introduce a client. The minimum withdrawal is $${minWithdrawal}.`;

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

/** One project with agreed third-party costs, worked out step by step on the page and in the FAQ. */
export const projectExample = (() => {
  const payment = 20000;
  const costs = 1000;
  const base = payment - costs;
  return { payment, costs, base, earned: (base * firstYear) / 100, earnedWithoutCosts: (payment * firstYear) / 100 };
})();

/**
 * Two-year example on the page. Invented payments without third-party costs; commission is calculated from the policy.
 * The hero reads its "$40,000 a year" from here too, so keep both years at the same total.
 */
export const commissionExample = [
  { year: 1, month: 1, project: 'Order and inventory system', fee: 20000 },
  { year: 1, month: 5, project: 'AI agent for customer support', fee: 10000 },
  { year: 1, month: 10, project: 'Customer web portal', fee: 10000 },
  { year: 2, month: 15, project: 'HR and payroll system', fee: 20000 },
  { year: 2, month: 21, project: 'Accounting and reporting system', fee: 20000 },
].map((r) => {
  const rate = r.year === 1 ? firstYear : secondYear;
  return { ...r, rate, earned: (r.fee * rate) / 100 };
});

/** The small print, in plain words. */
export const referralRules: { title: string; text: string }[] = [
  {
    title: 'What the percentage is based on',
    text: 'The payments we receive from the client, minus agreed third-party costs such as hosting, API usage or other outside services.',
  },
  {
    title: 'No surprise deductions',
    text: 'Any third-party cost is listed in the project onboarding agreement before the project begins. If it is not listed there, it is not deducted.',
  },
  {
    title: 'Taxes are on us',
    text: 'Agentiq BD handles its taxes. They are never taken out of the amount your commission is based on.',
  },
  {
    title: 'When the 24 months start',
    text: 'On the date of the client’s first payment. Each client you refer has their own 24 months.',
  },
  {
    title: 'Which rate applies',
    text: `The date we receive the payment decides. Payments in the first year earn ${firstYear}%, payments in the second year earn ${secondYear}%.`,
  },
  {
    title: 'If the client gets a refund',
    text: 'The commission on the refunded amount is adjusted. Commission on the rest of the payment does not change.',
  },
  {
    title: 'Minimum withdrawal',
    text: `$${minWithdrawal}. Smaller amounts stay in your balance until you reach it.`,
  },
  {
    title: 'Which clients count',
    text: 'Clients who are new to us. If we are already talking to a company you name, we tell you straight away, before you spend time on it.',
  },
];

export type PartnerTypeId = 'agency' | 'consultant' | 'technology' | 'referral' | 'other';
export type ModelId = 'referral' | 'co-delivery' | 'white-label' | 'not-sure';

/** Who the programme is for. `photo` comes from the licence-checked photo list in lib/blog/photos.ts. */
export const partnerTypes: {
  id: PartnerTypeId;
  label: string;
  title: string;
  text: string;
  fit: string[];
  photo?: (typeof photos)[keyof typeof photos];
}[] = [
  {
    id: 'agency',
    label: 'Agency',
    title: 'Marketing, web and IT agencies',
    text: 'Your clients are asking for chatbots, AI agents and automation. Add them to what you sell without hiring an AI team.',
    fit: ['Add AI to your service list', 'Sell under your brand', 'Keep the account'],
    photo: photos.teamChoosing,
  },
  {
    id: 'consultant',
    label: 'Consultant',
    title: 'Business and operations consultants',
    text: 'You find the slow, manual work inside a business. We build the system that fixes it, so your advice turns into results.',
    fit: ['From advice to a working system', 'Engineer on your calls', 'Clear scope for your client'],
    photo: photos.clientQuestions,
  },
  {
    id: 'technology',
    label: 'Technology provider',
    title: 'Software and technology companies',
    text: 'Your customers need integrations, AI features or custom work around your product. We can be the build team behind you.',
    fit: ['Integrations and add-ons', 'AI features for your product', 'Overflow engineering'],
    photo: photos.codeReview,
  },
  {
    id: 'referral',
    label: 'Referral partner',
    title: 'People with the right network',
    text: `You know business owners who need software or automation. Introduce them, we do the work, and you earn ${firstYear}% of what they pay in the first year.`,
    fit: [`${firstYear}% in the first year`, `${secondYear}% in the second year`, 'No project to manage'],
    photo: photos.videoCall,
  },
  {
    id: 'other',
    label: 'Something else',
    title: 'Something else',
    text: 'Tell us what you have in mind.',
    fit: [],
  },
];

/** The three programmes: who does what, how the partner earns and how the money moves. */
export const models: {
  id: Exclude<ModelId, 'not-sure'>;
  label: string;
  tagline: string;
  earnHeadline: string;
  earnText: string;
  clientTalksTo: string;
  clientPays: string;
  youGetPaid: string;
  youDo: string;
  weDo: string;
  bestFor: string;
  /** Apply button on the step-by-step card. */
  cta: string;
  /** `paid` marks the steps where money reaches the partner. */
  steps: { title: string; text: string; paid?: boolean }[];
}[] = [
  {
    id: 'referral',
    label: 'Refer',
    tagline: 'You introduce, we deliver.',
    earnHeadline: `${firstYear}% of client payments`,
    earnText: `Then ${secondYear}% in the client’s second year.`,
    clientTalksTo: 'Agentiq BD, after your introduction',
    clientPays: 'Agentiq BD',
    youGetPaid: `By us, within ${payoutDays} days after each client payment clears`,
    youDo: 'Make a warm introduction',
    weDo: 'Scope, build, launch and support',
    bestFor: 'You want to help a client without running a software project.',
    cta: 'Apply to refer',
    steps: [
      { title: 'Sign the agreement', text: `Your ${firstYear}%, ${secondYear}%, 24 months and payment method, all in writing.` },
      { title: 'Introduce the client', text: 'By email, WhatsApp or a call. We confirm in writing that they are registered to you.' },
      { title: 'We scope and quote', text: 'We meet the client and send a proposal, with any third-party cost listed.' },
      { title: 'Client pays, we build', text: 'We tell you when each payment clears and how much it was.' },
      { title: 'You get paid', text: `Within ${payoutDays} days after each client payment clears, not at the end of the project.`, paid: true },
      { title: 'New project, paid again', text: 'Repeat work within the 24 months pays you too, with no new introduction.', paid: true },
    ],
  },
  {
    id: 'co-delivery',
    label: 'Deliver together',
    tagline: 'Two teams, one project.',
    earnHeadline: 'Your own fee',
    earnText: 'You price your part, we price ours.',
    clientTalksTo: 'Both teams, openly',
    clientPays: 'You, us, or each for their own part',
    youGetPaid: 'As the project agreement sets out',
    youDo: 'Strategy, design or account management',
    weDo: 'Engineering, AI and integrations',
    bestFor: 'Your client wants to meet the engineers directly.',
    cta: 'Apply to deliver together',
    steps: [
      { title: 'Split the work', text: 'You choose what your team handles. We take engineering, AI and integrations.' },
      { title: 'Price your part', text: 'You set your fee. We give you ours in writing before the client sees a total.' },
      { title: 'Agree who invoices', text: 'One invoice or two. The payment dates go into the project agreement.' },
      { title: 'Deliver side by side', text: 'Both teams join client calls, and everyone sees the same progress.' },
      { title: 'You get paid', text: 'You receive the fee for your part on the agreed dates.', paid: true },
    ],
  },
  {
    id: 'white-label',
    label: 'White-label',
    tagline: 'Your brand, our engineers.',
    earnHeadline: 'Your own margin',
    earnText: 'You set the price and keep the difference.',
    clientTalksTo: 'Only you',
    clientPays: 'You',
    youGetPaid: 'By your client, directly',
    youDo: 'Own the client and the relationship',
    weDo: 'Build behind the scenes, under your name',
    bestFor: 'You want AI as part of your own service list.',
    cta: 'Apply for white-label',
    steps: [
      { title: 'Bring the brief', text: 'Tell us what your client needs. We ask our technical questions through you.' },
      { title: 'Get our build price', text: 'Scope, timeline and price in writing, sent only to you.' },
      { title: 'Set your own price', text: 'Add your margin and send the proposal under your own name.' },
      { title: 'We build as your team', text: 'Your client sees only your brand. You get working demos to present.' },
      { title: 'You keep the difference', text: 'Your client pays you, you pay our build price, and the rest is yours.', paid: true },
    ],
  },
];

export const modelOptions: { id: ModelId; label: string }[] = [
  ...models.map((m) => ({ id: m.id, label: m.label })),
  { id: 'not-sure', label: 'Not sure yet' },
];

/** What a partner can rely on. Items with `confirm: true` are pending owner confirmation (see top of file). */
export const promises: { title: string; text: string; confirm?: boolean }[] = [
  {
    title: 'Talk to the engineer',
    text: 'On scoping calls you speak with the engineer who would build the system, not a salesperson.',
  },
  {
    title: 'Terms in writing',
    text: 'Commission, fees and white-label terms are in writing before you introduce a client or work starts.',
  },
  {
    title: 'Your relationship is respected',
    text: 'In white-label work we never contact your client. When you refer one, they stay registered to you for the full two years.',
    confirm: true,
  },
  {
    title: 'Demos you can show',
    text: 'Regular working demos, so you always have progress to share with your client.',
    confirm: true,
  },
  {
    title: 'Accounts in the right name',
    text: 'Hosting, AI and phone accounts are set up for your client or for you, never locked to us.',
    confirm: true,
  },
  {
    title: 'Founder-led delivery',
    text: 'Our founder is hands-on in every project, from the first call to launch.',
  },
];

export const partnerFaqs: { q: string; a: string }[] = [
  {
    q: 'How much commission do I earn for referring a client?',
    a: `You earn ${firstYear}% of the payments we receive from your client in the first year, and ${secondYear}% in the second year. Only third-party costs agreed in writing are taken out first. The 24 months start with the client’s first payment, and after that the commission for that client ends. There is no limit on how many clients you can refer.`,
  },
  {
    q: 'When do I get paid?',
    a: `${payoutTimeText} If a client pays in three parts, you are paid three times.`,
  },
  {
    q: 'How will the money reach me in the UAE, Pakistan or another country?',
    a: payoutMethodText,
  },
  {
    q: 'What is deducted before my commission is calculated?',
    a: `Only third-party costs, such as hosting or API usage, that were listed in the onboarding agreement before the project began. Taxes are never deducted. For example, on a ${usd(projectExample.payment)} project with ${usd(projectExample.costs)} of agreed third-party costs, your ${firstYear}% is calculated on ${usd(projectExample.base)}, which is ${usd(projectExample.earned)}.`,
  },
  {
    q: 'What happens if the client gets a refund?',
    a: 'The commission on the refunded amount is adjusted. The commission on the rest stays the same.',
  },
  {
    q: 'My client came back with a second project. Do I earn again?',
    a: `Yes. Every project from that client counts for 24 months from their first payment. Payments we receive in the first year earn ${firstYear}%, and payments in the second year earn ${secondYear}%. You do not need to introduce them again.`,
  },
  {
    q: 'How do I know a client is counted as mine?',
    a: 'When you introduce a client, we confirm in writing that they are registered to you. If we were already talking to that company, we tell you straight away.',
  },
  {
    q: 'How will I know what the client paid?',
    a: 'We tell you the amount each time a client payment clears, and any third-party costs are already listed in the agreement, so you can check the commission yourself. If a number looks wrong, ask us and we will go through it with you.',
  },
  {
    q: 'Do I earn commission in Deliver together or White-label?',
    a: `The ${firstYear}% and ${secondYear}% are for referrals. In the other two programmes you earn from your own price: your fee when we deliver together, or your margin when you sell our work under your brand.`,
  },
  {
    q: 'Does it cost anything to become a partner?',
    a: 'No. There is no fee to apply or to become a partner, and no minimum number of clients.',
  },
  {
    q: 'Do I need technical knowledge?',
    a: 'Not to refer. You make the introduction, and our engineers handle the questions, the proposal and the build.',
  },
  {
    q: 'Will you contact our clients directly?',
    a: 'In white-label work, never: your client only deals with you. When we deliver together, we speak to the client alongside you. When you refer a client, we work with them directly after your introduction.',
  },
  {
    q: 'Do you work with partners outside Bangladesh?',
    a: 'Yes. We are based in Dhaka and work with partners in any country. Calls, documents and delivery are in English.',
  },
  {
    q: 'What happens after I apply?',
    a: 'We read every application and reply by email or WhatsApp. If it looks like a good fit, we set up a short intro call and send you the agreement to read before you introduce anyone.',
  },
];

/** Answers the form collects. */
export type PartnerApplication = {
  type: PartnerTypeId | '';
  model: ModelId | '';
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  website: string;
  services: string[];
  clients: string;
  volume: string;
  message: string;
};

export const emptyApplication: PartnerApplication = {
  type: '',
  model: '',
  name: '',
  company: '',
  email: '',
  phone: '',
  country: '',
  website: '',
  services: [],
  clients: '',
  volume: '',
  message: '',
};

export const serviceOptions = coreServices.map((s) => s.title);
export const volumeOptions = ['1–2 a year', '3–5 a year', '6 or more a year', 'Not sure yet'];

/** Same countries as the audit booking form, in A to Z order. */
export const partnerCountries = [...countryOptions].sort((a, b) => a.localeCompare(b, 'en'));

export const limits = { short: 200, message: 800 } as const;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const isEmail = (v: string) => emailRe.test(v.trim());

export type ApplicationErrors = Partial<Record<keyof PartnerApplication, string>>;

/** The form step each required answer is on: 0 programme, 1 clients, 2 contact details. */
export const stepWithError = (e: ApplicationErrors) => (e.model || e.type ? 0 : e.services ? 1 : 2);

/** Field checks shared by the form (per step) and the API route (all at once). */
export function validateApplication(a: PartnerApplication, step?: number): ApplicationErrors {
  const e: ApplicationErrors = {};
  const all = step === undefined;
  if (all || step === 0) {
    if (!modelOptions.some((m) => m.id === a.model)) e.model = 'Choose a programme, or “Not sure yet”.';
    if (!partnerTypes.some((t) => t.id === a.type)) e.type = 'Choose the option that describes you best.';
  }
  if (all || step === 1) {
    if (!a.services.length) e.services = 'Pick at least one, or the closest match.';
  }
  if (all || step === 2) {
    if (!a.name.trim()) e.name = 'Please enter your name.';
    if (!a.email.trim()) e.email = 'We need an email address to reply.';
    else if (!isEmail(a.email)) e.email = 'This email address does not look right.';
    if (!partnerCountries.includes(a.country)) e.country = 'Please choose your country.';
  }
  return e;
}

/** Turns untrusted JSON into a clean application: known keys only, strings trimmed and cut to length. */
export function sanitizeApplication(raw: unknown): PartnerApplication {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const str = (k: string, max: number = limits.short) => (typeof r[k] === 'string' ? (r[k] as string).trim().slice(0, max) : '');
  const services = Array.isArray(r.services) ? r.services.filter((x): x is string => typeof x === 'string' && serviceOptions.includes(x)) : [];
  const type = str('type') as PartnerTypeId;
  const model = str('model') as ModelId;
  const volume = str('volume');
  return {
    type: partnerTypes.some((t) => t.id === type) ? type : '',
    model: modelOptions.some((m) => m.id === model) ? model : '',
    name: str('name'),
    company: str('company'),
    email: str('email'),
    phone: str('phone'),
    country: partnerCountries.includes(str('country')) ? str('country') : '',
    website: str('website'),
    services,
    clients: str('clients'),
    volume: volumeOptions.includes(volume) ? volume : '',
    message: str('message', limits.message),
  };
}

export const labelOfType = (id: string) => partnerTypes.find((t) => t.id === id)?.label ?? '';
export const labelOfModel = (id: string) => modelOptions.find((m) => m.id === id)?.label ?? '';

const labelOf = <T extends { id: string; label: string }>(list: T[], id: string) => list.find((x) => x.id === id)?.label ?? '';

/** Plain-text application, used for email, WhatsApp and the copy button. Empty answers are left out. */
export function applicationText(a: PartnerApplication) {
  const line = (k: string, v: string) => (v.trim() ? `${k}: ${v.trim()}` : '');
  const groups = [
    ['Hi Agentiq BD team,'],
    ['I would like to become a partner.'],
    [line('Partner type', labelOf(partnerTypes, a.type)), line('Preferred model', labelOf(modelOptions, a.model))],
    [
      line('Name', a.name),
      line('Company', a.company),
      line('Email', a.email),
      line('Phone / WhatsApp', a.phone),
      line('Country', a.country),
      line('Website / LinkedIn', a.website),
    ],
    [line('Services my clients ask for', a.services.join(', ')), line('My clients', a.clients), line('Projects I could bring', a.volume)],
    [a.message.trim() ? `Message:\n${a.message.trim()}` : ''],
  ];
  return groups
    .map((g) => g.filter(Boolean).join('\n'))
    .filter(Boolean)
    .join('\n\n');
}

export function applicationSubject(a: PartnerApplication) {
  return `Partner application – ${a.company.trim() || a.name.trim() || 'New partner'}`;
}

export const applicationMailto = (a: PartnerApplication) =>
  `mailto:${site.email}?subject=${encodeURIComponent(applicationSubject(a))}&body=${encodeURIComponent(applicationText(a))}`;

export const applicationWhatsApp = (a: PartnerApplication) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(applicationText(a))}`;
