import { site } from '@/lib/content';

/**
 * Booking form for the free 48-Hour AI Business Audit (section #book on /packages/audit). Requests go to
 * /api/audit-booking, which emails the team and sends the visitor a confirmation, both through Resend. Nothing is
 * stored on our server; the unfinished draft lives in the visitor's own browser tab (sessionStorage) only.
 * The privacy policy describes this form; keep it in step if the questions change.
 *
 * TODO(owner): confirm before these are treated as promises:
 *   - `privacyPromises` items marked `confirm: true` (NDA before the call)
 *   - `inPersonNote`: where you can meet in person (currently "your office or ours in Dhaka, place confirmed by us")
 *   - `replyTime`: how fast you confirm a booking (empty = not shown)
 */

export const bookAnchor = 'book';
export const bookPath = `/packages/audit#${bookAnchor}`;

/** Shown in the success message and confirmation email when set, e.g. "within one working day". */
export const replyTime = '';

/** Shown under the in-person option. */
export const inPersonNote = 'At your office or ours in Merul Badda, Dhaka. We confirm the place and time with you.';

export const privacyPromises: { title: string; text: string; confirm?: boolean }[] = [
  { title: 'Used only for your audit', text: 'What you share is used to prepare your audit and reply to you. Nothing else.' },
  { title: 'Never shared or sold', text: 'Your business details stay with our team. We never sell or pass them on.' },
  { title: 'Not used to train AI', text: 'We do not use your information to train AI models.' },
  { title: 'Not stored on this website', text: 'The form emails your answers to our team. Nothing is saved in a database here.' },
  { title: 'Deleted on request', text: 'Ask us at any time and we delete what you sent.' },
  { title: 'NDA if you need one', text: 'Happy to sign a non-disclosure agreement before the discovery call.', confirm: true },
];

export type Location = 'bd' | 'abroad';

export const BANGLADESH = 'Bangladesh';
/** Country dropdown: Bangladesh first (it unlocks in-person meetings), then the rest A–Z. */
export const otherCountries = [
  'Afghanistan',
  'Albania',
  'Algeria',
  'Andorra',
  'Angola',
  'Antigua and Barbuda',
  'Argentina',
  'Armenia',
  'Australia',
  'Austria',
  'Azerbaijan',
  'Bahamas',
  'Bahrain',
  'Barbados',
  'Belarus',
  'Belgium',
  'Belize',
  'Benin',
  'Bhutan',
  'Bolivia',
  'Bosnia and Herzegovina',
  'Botswana',
  'Brazil',
  'Brunei',
  'Bulgaria',
  'Burkina Faso',
  'Burundi',
  'Cambodia',
  'Cameroon',
  'Canada',
  'Cape Verde',
  'Central African Republic',
  'Chad',
  'Chile',
  'China',
  'Colombia',
  'Comoros',
  'Congo',
  'Costa Rica',
  'Côte d’Ivoire',
  'Croatia',
  'Cuba',
  'Cyprus',
  'Czech Republic',
  'Democratic Republic of the Congo',
  'Denmark',
  'Djibouti',
  'Dominica',
  'Dominican Republic',
  'Ecuador',
  'Egypt',
  'El Salvador',
  'Equatorial Guinea',
  'Eritrea',
  'Estonia',
  'Eswatini',
  'Ethiopia',
  'Fiji',
  'Finland',
  'France',
  'Gabon',
  'Gambia',
  'Georgia',
  'Germany',
  'Ghana',
  'Greece',
  'Grenada',
  'Guatemala',
  'Guinea',
  'Guinea-Bissau',
  'Guyana',
  'Haiti',
  'Honduras',
  'Hong Kong',
  'Hungary',
  'Iceland',
  'India',
  'Indonesia',
  'Iran',
  'Iraq',
  'Ireland',
  'Israel',
  'Italy',
  'Jamaica',
  'Japan',
  'Jordan',
  'Kazakhstan',
  'Kenya',
  'Kiribati',
  'Kosovo',
  'Kuwait',
  'Kyrgyzstan',
  'Laos',
  'Latvia',
  'Lebanon',
  'Lesotho',
  'Liberia',
  'Libya',
  'Liechtenstein',
  'Lithuania',
  'Luxembourg',
  'Madagascar',
  'Malawi',
  'Malaysia',
  'Maldives',
  'Mali',
  'Malta',
  'Marshall Islands',
  'Mauritania',
  'Mauritius',
  'Mexico',
  'Micronesia',
  'Moldova',
  'Monaco',
  'Mongolia',
  'Montenegro',
  'Morocco',
  'Mozambique',
  'Myanmar',
  'Namibia',
  'Nauru',
  'Nepal',
  'Netherlands',
  'New Zealand',
  'Nicaragua',
  'Niger',
  'Nigeria',
  'North Korea',
  'North Macedonia',
  'Norway',
  'Oman',
  'Pakistan',
  'Palau',
  'Palestine',
  'Panama',
  'Papua New Guinea',
  'Paraguay',
  'Peru',
  'Philippines',
  'Poland',
  'Portugal',
  'Qatar',
  'Romania',
  'Russia',
  'Rwanda',
  'Saint Kitts and Nevis',
  'Saint Lucia',
  'Saint Vincent and the Grenadines',
  'Samoa',
  'San Marino',
  'São Tomé and Príncipe',
  'Saudi Arabia',
  'Senegal',
  'Serbia',
  'Seychelles',
  'Sierra Leone',
  'Singapore',
  'Slovakia',
  'Slovenia',
  'Solomon Islands',
  'Somalia',
  'South Africa',
  'South Korea',
  'South Sudan',
  'Spain',
  'Sri Lanka',
  'Sudan',
  'Suriname',
  'Sweden',
  'Switzerland',
  'Syria',
  'Taiwan',
  'Tajikistan',
  'Tanzania',
  'Thailand',
  'Timor-Leste',
  'Togo',
  'Tonga',
  'Trinidad and Tobago',
  'Tunisia',
  'Turkey',
  'Turkmenistan',
  'Tuvalu',
  'Uganda',
  'Ukraine',
  'United Arab Emirates',
  'United Kingdom',
  'United States',
  'Uruguay',
  'Uzbekistan',
  'Vanuatu',
  'Vatican City',
  'Venezuela',
  'Vietnam',
  'Yemen',
  'Zambia',
  'Zimbabwe',
];
export const countryOptions = [BANGLADESH, ...otherCountries];
export const locationOf = (country: string): Location | '' => (country === BANGLADESH ? 'bd' : countryOptions.includes(country) ? 'abroad' : '');
export type MeetingMode = 'online' | 'in-person';

export const industryOptions = [
  'Retail & e-commerce',
  'Manufacturing',
  'Garments & textiles',
  'Healthcare & pharma',
  'Education & training',
  'Real estate & construction',
  'Logistics & distribution',
  'Agency & professional services',
  'Restaurant & hospitality',
  'Software & tech',
  'Other',
];
export const teamSizeOptions = ['Just me', '2–10', '11–50', '51–200', '200+'];
export const focusOptions = [
  'Sales & lead follow-up',
  'Customer support & enquiries',
  'Orders, inventory & operations',
  'Finance, invoicing & accounts',
  'HR, attendance & payroll',
  'Reporting & dashboards',
  'Marketing & content',
  'Documents & data entry',
  'Not sure yet',
];
export const toolOptions = [
  'Excel / Google Sheets',
  'WhatsApp',
  'Facebook / Messenger',
  'Email',
  'Accounting software',
  'CRM',
  'ERP',
  'POS',
  'Paper & registers',
];
export const aiUseOptions = ['Not yet', 'Tried a few tools', 'Use it every day'];
export const timelineOptions = ['Just exploring', 'Within 3 months', 'As soon as possible'];
export const platformOptions = ['Google Meet', 'Zoom', 'Microsoft Teams', 'WhatsApp video'];
export const timeOfDayOptions = ['Morning', 'Afternoon', 'Evening'];

/** Answers the form collects. */
export type AuditBooking = {
  // About you
  name: string;
  position: string;
  email: string;
  phone: string;
  location: Location | '';
  country: string;
  // Business
  business: string;
  website: string;
  industry: string;
  teamSize: string;
  overview: string;
  // Audit focus
  focus: string[];
  bottleneck: string;
  tools: string[];
  otherTools: string;
  aiUse: string;
  goal: string;
  timeline: string;
  // Meeting
  meeting: MeetingMode | '';
  city: string;
  platform: string;
  date: string;
  timeOfDay: string[];
  timezone: string;
  /** Name of the 2027 offer page the form was opened on (lib/offers.ts); empty on the audit page. Not a question. */
  offer: string;
  // Review
  consent: boolean;
};

export const emptyBooking: AuditBooking = {
  name: '',
  position: '',
  email: '',
  phone: '',
  location: '',
  country: '',
  business: '',
  website: '',
  industry: '',
  teamSize: '',
  overview: '',
  focus: [],
  bottleneck: '',
  tools: [],
  otherTools: '',
  aiUse: '',
  goal: '',
  timeline: '',
  meeting: '',
  city: '',
  platform: '',
  date: '',
  timeOfDay: [],
  timezone: '',
  offer: '',
  consent: false,
};

export const limits = { short: 200, long: 1200 } as const;
export const minOverview = 40;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const dateRe = /^\d{4}-\d{2}-\d{2}$/;
export const isEmail = (v: string) => emailRe.test(v.trim());

/** Bangladesh → online or in person; anywhere else → online only. */
export const meetingModeFor = (b: Pick<AuditBooking, 'location' | 'meeting'>): MeetingMode => (b.location === 'bd' && b.meeting === 'in-person' ? 'in-person' : 'online');

export type BookingErrors = Partial<Record<keyof AuditBooking, string>>;

/** Which step each field is asked on, so a server-side error can send the visitor back to it. */
export const fieldStep: Partial<Record<keyof AuditBooking, number>> = {
  name: 0,
  position: 0,
  email: 0,
  phone: 0,
  country: 0,
  business: 1,
  industry: 1,
  teamSize: 1,
  overview: 1,
  website: 1,
  focus: 2,
  bottleneck: 2,
  meeting: 3,
  city: 3,
  date: 3,
  consent: 4,
};

/** Field checks shared by the form (per step) and the API route (all at once). */
export function validateBooking(b: AuditBooking, step?: number): BookingErrors {
  const e: BookingErrors = {};
  const all = step === undefined;
  if (all || step === 0) {
    if (!b.name.trim()) e.name = 'Please enter your name.';
    if (!b.position.trim()) e.position = 'What is your role in the business?';
    if (!b.email.trim()) e.email = 'We need an email address to confirm your booking.';
    else if (!isEmail(b.email)) e.email = 'This email address does not look right.';
    if (b.phone.replace(/\D/g, '').length < 7) e.phone = 'Please add a phone or WhatsApp number.';
    if (!countryOptions.includes(b.country)) e.country = 'Please choose the country where the business is based.';
  }
  if (all || step === 1) {
    if (!b.business.trim()) e.business = 'Please enter the business name.';
    if (!industryOptions.includes(b.industry)) e.industry = 'Pick the closest match, or “Other”.';
    if (!teamSizeOptions.includes(b.teamSize)) e.teamSize = 'Roughly how many people work in the business?';
    if (b.overview.trim().length < minOverview) e.overview = `A couple of sentences please (at least ${minOverview} characters), so we can prepare.`;
  }
  if (all || step === 2) {
    if (!b.focus.length) e.focus = 'Pick at least one area, or “Not sure yet”.';
    if (b.bottleneck.trim().length < 15) e.bottleneck = 'Describe one task or process that takes too long, in a sentence or two.';
  }
  if (all || step === 3) {
    if (b.location === 'bd' && b.meeting !== 'online' && b.meeting !== 'in-person') e.meeting = 'Choose online or in person.';
    if (meetingModeFor(b) === 'in-person' && !b.city.trim()) e.city = 'Which city or area should we meet in?';
    if (b.date && !dateRe.test(b.date)) e.date = 'Please pick a valid date.';
  }
  if (all || step === 4) {
    if (!b.consent) e.consent = 'Please confirm so we can use your details to prepare the audit.';
  }
  return e;
}

/** Turns untrusted JSON into a clean booking: known keys only, strings trimmed and cut to length, lists filtered. */
export function sanitizeBooking(raw: unknown): AuditBooking {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const str = (k: string, max: number = limits.short) => (typeof r[k] === 'string' ? (r[k] as string).trim().slice(0, max) : '');
  const pick = (k: string, list: string[]) => {
    const v = str(k);
    return list.includes(v) ? v : '';
  };
  const many = (k: string, list: string[]) => (Array.isArray(r[k]) ? (r[k] as unknown[]).filter((x): x is string => typeof x === 'string' && list.includes(x)) : []);
  const meeting = str('meeting');
  const date = str('date');
  const b: AuditBooking = {
    name: str('name'),
    position: str('position'),
    email: str('email'),
    phone: str('phone', 40),
    location: '',
    country: '',
    business: str('business'),
    website: str('website'),
    industry: pick('industry', industryOptions),
    teamSize: pick('teamSize', teamSizeOptions),
    overview: str('overview', limits.long),
    focus: many('focus', focusOptions),
    bottleneck: str('bottleneck', limits.long),
    tools: many('tools', toolOptions),
    otherTools: str('otherTools'),
    aiUse: pick('aiUse', aiUseOptions),
    goal: str('goal', limits.long),
    timeline: pick('timeline', timelineOptions),
    meeting: meeting === 'online' || meeting === 'in-person' ? meeting : '',
    city: str('city'),
    platform: pick('platform', platformOptions),
    date: dateRe.test(date) ? date : '',
    timeOfDay: many('timeOfDay', timeOfDayOptions),
    timezone: str('timezone', 64),
    offer: str('offer', 80),
    consent: r.consent === true,
  };
  // The country decides the location; outside Bangladesh the meeting is always online.
  b.country = countryOptions.includes(str('country')) ? str('country') : '';
  b.location = locationOf(b.country);
  if (b.location === 'abroad') {
    b.meeting = 'online';
    b.city = '';
  }
  if (b.meeting === 'online') b.city = '';
  if (b.meeting === 'in-person') b.platform = '';
  return b;
}

export const locationLabel = (b: AuditBooking) => b.country;

export function meetingLabel(b: AuditBooking) {
  if (meetingModeFor(b) === 'in-person') return `In person${b.city ? `, ${b.city}` : ''}`;
  return `Online${b.platform ? ` (${b.platform})` : ''}`;
}

export function formatDate(d: string) {
  if (!dateRe.test(d)) return '';
  const [y, m, day] = d.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, day)).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

export function preferredTimeLabel(b: AuditBooking) {
  const parts = [formatDate(b.date), b.timeOfDay.join(' / ')].filter(Boolean).join(', ');
  if (!parts) return 'Flexible';
  return b.timezone ? `${parts} (${b.timezone})` : parts;
}

/** The answers in groups, used by the review step, both emails and the plain-text fallback. Empty answers are left out by the callers. */
export function bookingGroups(b: AuditBooking): { title: string; step: number; rows: [string, string][] }[] {
  return [
    {
      title: 'About you',
      step: 0,
      rows: [
        ['Name', b.name],
        ['Position', b.position],
        ['Email', b.email],
        ['Phone / WhatsApp', b.phone],
        ['Based in', locationLabel(b)],
      ],
    },
    {
      title: 'Your business',
      step: 1,
      rows: [
        ['Business', b.business],
        ['Website', b.website],
        ['Industry', b.industry],
        ['Team size', b.teamSize],
        ['Overview', b.overview],
      ],
    },
    {
      title: 'Audit focus',
      step: 2,
      rows: [
        ['Areas to improve', b.focus.join(', ')],
        ['Biggest time drain', b.bottleneck],
        ['Tools used today', [...b.tools, b.otherTools.trim()].filter(Boolean).join(', ')],
        ['AI use so far', b.aiUse],
        ['A good result would be', b.goal],
        ['Timeline', b.timeline],
        ['Interested in', b.offer],
      ],
    },
    {
      title: 'Meeting',
      step: 3,
      rows: [
        ['Meeting', meetingLabel(b)],
        ['Preferred time', preferredTimeLabel(b)],
      ],
    },
  ];
}

export function bookingText(b: AuditBooking) {
  const groups = bookingGroups(b)
    .map((g) => {
      const rows = g.rows.filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v.trim()}`);
      return rows.length ? `${g.title.toUpperCase()}\n${rows.join('\n')}` : '';
    })
    .filter(Boolean);
  return ['Hi Agentiq BD team,', 'I would like to book the free 48-Hour AI Business Audit.', ...groups].join('\n\n');
}

export const bookingSubject = (b: AuditBooking) =>
  `Audit booking – ${b.business.trim() || b.name.trim() || 'New request'} (${meetingModeFor(b) === 'in-person' ? 'in person' : 'online'})`;

export const bookingMailto = (b: AuditBooking) =>
  `mailto:${site.email}?subject=${encodeURIComponent(bookingSubject(b))}&body=${encodeURIComponent(bookingText(b))}`;

export const bookingWhatsApp = (b: AuditBooking) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(bookingText(b))}`;
