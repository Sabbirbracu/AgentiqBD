import { photos } from '@/lib/blog/photos';
import { coreServices, site } from '@/lib/content';

/**
 * "Become a partner" page (/partners). Copy only states what the owner has said or the site already says
 * (three ways to work, terms agreed project by project, you talk to the engineer who builds it).
 *
 * TODO(owner): confirm these before they are treated as promises:
 *   - `promises` items marked "confirm" (no direct client contact, accounts in the client's name, weekly demos)
 *   - FAQ "Does it cost anything to become a partner?" (written as free)
 *   - whether there is a standard referral fee (FAQ currently says terms are agreed per project)
 *   - `replyTime`: how fast you answer applications (empty = not shown)
 *
 * Applications are submitted to /api/partners, which emails them to the team through Resend (nothing is stored on
 * our server). The privacy policy mentions this form and Resend; keep it in step if the form changes.
 */

export const partnerPath = '/partners';

/** Shown in the success message when set, e.g. "within 2 working days". */
export const replyTime = '';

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
    text: 'You know business owners who need software or automation. Introduce them, and we take it from there.',
    fit: ['Make the introduction', 'We scope and build', 'No project to manage'],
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

/** The three ways to work together (same three as the white-label blog post). */
export const models: {
  id: Exclude<ModelId, 'not-sure'>;
  label: string;
  tagline: string;
  clientTalksTo: string;
  youDo: string;
  weDo: string;
  bestFor: string;
}[] = [
  {
    id: 'referral',
    label: 'Refer',
    tagline: 'You introduce, we deliver.',
    clientTalksTo: 'Agentiq BD, after your introduction',
    youDo: 'Make a warm introduction',
    weDo: 'Scope, build, launch and support',
    bestFor: 'You want to help a client without running a software project.',
  },
  {
    id: 'co-delivery',
    label: 'Deliver together',
    tagline: 'Two teams, one project.',
    clientTalksTo: 'Both teams, openly',
    youDo: 'Strategy, design or account management',
    weDo: 'Engineering, AI and integrations',
    bestFor: 'Your client wants to meet the engineers directly.',
  },
  {
    id: 'white-label',
    label: 'White-label',
    tagline: 'Your brand, our engineers.',
    clientTalksTo: 'Only you',
    youDo: 'Own the client and the relationship',
    weDo: 'Build behind the scenes, under your name',
    bestFor: 'You want AI as part of your own service list.',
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
    text: 'Fees, credit and white-label terms are agreed in writing, project by project, before work starts.',
  },
  {
    title: 'Your client stays yours',
    text: 'We do not approach clients you bring us, during or after the project.',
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

export const steps: { title: string; text: string }[] = [
  { title: 'Apply', text: 'Answer a few short questions on this page. It takes about three minutes.' },
  { title: 'Intro call', text: 'A short call to understand your clients, what they ask for and how you like to work.' },
  { title: 'Agree terms', text: 'Pick a partnership model and put fees, credit and responsibilities in writing.' },
  { title: 'First project', text: 'We scope your first client project together and build it with you.' },
];

export const partnerFaqs: { q: string; a: string }[] = [
  {
    q: 'Who can become an Agentiq BD partner?',
    a: 'Marketing, web and IT agencies, business consultants, software and technology companies, and anyone who can introduce businesses that need AI, automation or custom software. You can be in Bangladesh or anywhere else.',
  },
  {
    q: 'Does it cost anything to become a partner?',
    a: 'No. There is no fee to apply or to become a partner. You pay nothing until there is a client project, and those terms are agreed project by project.',
  },
  {
    q: 'How do referral fees and margins work?',
    a: 'We agree them with you in writing before you introduce a client or price a project, so you always know what you earn. Terms depend on the model: refer, deliver together or white-label.',
  },
  {
    q: 'Can you work under our brand?',
    a: 'Yes. In a white-label partnership we build the system and you deliver it under your own name. Your client only deals with you.',
  },
  {
    q: 'Will you contact our clients directly?',
    a: 'Not without your agreement. In a white-label project your client never hears from us, and in every model the client relationship you bring stays yours.',
  },
  {
    q: 'What can you build for our clients?',
    a: 'AI agents, chatbots, voice agents, workflow automation, knowledge assistants, integrations, business systems such as ERP and inventory, custom software and reporting dashboards.',
  },
  {
    q: 'Do you work with partners outside Bangladesh?',
    a: 'Yes. We are based in Dhaka and work across time zones. Calls, documents and delivery are in English.',
  },
  {
    q: 'What happens after I apply?',
    a: 'We read every application and reply by email or WhatsApp. If it looks like a good fit, we set up a short intro call to talk about your clients and how you would like to work.',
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

export const limits = { short: 200, message: 800 } as const;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const isEmail = (v: string) => emailRe.test(v.trim());

export type ApplicationErrors = Partial<Record<keyof PartnerApplication, string>>;

/** Field checks shared by the form (per step) and the API route (all at once). */
export function validateApplication(a: PartnerApplication, step?: number): ApplicationErrors {
  const e: ApplicationErrors = {};
  const all = step === undefined;
  if (all || step === 0) {
    if (!partnerTypes.some((t) => t.id === a.type)) e.type = 'Choose the option that describes you best.';
    if (!modelOptions.some((m) => m.id === a.model)) e.model = 'Pick a model, or “Not sure yet”.';
  }
  if (all || step === 1) {
    if (!a.name.trim()) e.name = 'Please enter your name.';
    if (!a.email.trim()) e.email = 'We need an email address to reply.';
    else if (!isEmail(a.email)) e.email = 'This email address does not look right.';
    if (!a.country.trim()) e.country = 'Which country are you based in?';
  }
  if (all || step === 2) {
    if (!a.services.length) e.services = 'Pick at least one, or the closest match.';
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
    country: str('country'),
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
