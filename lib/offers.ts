import { packages } from '@/lib/content';

/**
 * New Year 2027 offers: one ready-made scope per industry (/offers and /offers/[slug]), each led by the free audit.
 * Owner's decision, 2026-12-31: promote the free audit as the 2027 offer and add industry offers, until 31 January 2027.
 *
 * Prices and timelines are the normal package ranges (lib/content.ts); there is no discount. TODO(owner): if you decide
 * on a discount or a bonus, add it here and on the pages before advertising it.
 *
 * After `offersEnd` the pages redirect to /packages, and the home page link, sitemap and llms.txt lines go away by
 * themselves (pages revalidate hourly).
 */
export const offersEnd = '2027-01-31';
export const offersEndLabel = '31 January 2027';

export const offersLive = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(new Date()) <= offersEnd;

export type Offer = {
  slug: string;
  /** Card and menu name. */
  name: string;
  industry: string;
  /** Ready-made answer for the industry question in the audit form (lib/audit-booking.ts `industryOptions`). */
  formIndustry: string;
  packageId: (typeof packages)[number]['id'];
  short: string;
  h1: string;
  accent: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  photo: { src: string; alt: string };
  /** What happens today, and what happens with the system in place. */
  changes: { today: string; after: string }[];
  /** Parts of the full scope. The starting scope is one of them. */
  parts: { title: string; text: string }[];
  start: { price: string; text: string };
  full: { price: string; text: string };
  /** Three things the free audit looks at in this industry. */
  audit: string[];
  /** Something we do not do, or the client must arrange. */
  note: string;
  faqs: { q: string; a: string }[];
};

const automationFull = 'up to $2,500';

export const offers: Offer[] = [
  {
    slug: 'clinics',
    name: 'Clinic Front Desk 2027',
    industry: 'Clinics & healthcare',
    formIndustry: 'Healthcare & pharma',
    packageId: 'automation',
    short: 'Bookings, reminders and patient questions handled, even after closing time.',
    h1: 'Fill the appointments you already have',
    accent: 'you already have',
    intro:
      'Patients message after hours, forget their appointments and ask the same questions all day. We set up booking requests, reminders and replies so your front desk can look after the person standing in front of it.',
    metaTitle: 'Clinic Appointment Automation 2027',
    metaDescription:
      'Appointment booking, reminders and patient enquiries automated for clinics, dental practices and diagnostic centres. From $500. Free audit to 31 Jan 2027.',
    keywords: ['clinic appointment automation', 'patient appointment reminder system', 'AI for clinics', 'dental clinic booking automation', 'clinic management automation Bangladesh'],
    photo: { src: '/blog/reception-desk-tablet.jpg', alt: 'Receptionist checking a booking screen on a tablet at a front desk' },
    changes: [
      { today: 'Reception phones patients one by one to remind them, when there is time.', after: 'Reminders go out by themselves, and patients reply to confirm or move the visit.' },
      { today: 'Messages sent at night wait until morning.', after: 'The patient gets an answer straight away and leaves a booking request for your team.' },
      { today: 'A cancelled slot stays empty.', after: 'Reception gets an alert as soon as a slot opens, while there is still time to fill it.' },
    ],
    parts: [
      { title: 'Appointment reminders', text: 'Messages before each visit, with a simple way to confirm, cancel or ask for another time.' },
      { title: 'Booking requests', text: 'From your website, WhatsApp or Messenger into one list that reception approves.' },
      { title: 'Answers to common questions', text: 'Opening hours, doctors, fees and how to prepare, taken only from information you approve.' },
      { title: 'A daily summary', text: 'Bookings, cancellations and unanswered messages in one short report.' },
    ],
    start: { price: 'from $500', text: 'One workflow from the list, for example appointment reminders, connected to the calendar or sheet you use now.' },
    full: { price: automationFull, text: 'Booking requests, reminders, answers to common questions and the daily summary, working together.' },
    audit: ['Where appointments are lost between the first message and the visit', 'What reception types or phones through by hand', 'Which patient questions can be answered safely without staff'],
    note: 'The assistant never gives medical advice. Health questions and anything urgent go straight to your staff. Rules on patient data depend on your country, so we agree what is stored, and where, before we build.',
    faqs: [
      { q: 'Will it work with our current calendar or software?', a: 'Usually, if your system can export data or has an API. The free audit checks this first, and we tell you before you pay for anything.' },
      { q: 'Can patients still talk to a person?', a: 'Yes. Reception can take over any conversation, and patients can ask for a person at any time.' },
      { q: 'Does it give medical advice?', a: 'No. It handles bookings, reminders and general information you have approved. Health questions go to your staff.' },
      { q: 'What does it cost?', a: 'One workflow starts from $500, and a full front desk scope goes up to $2,500. Message and AI usage fees from outside providers are separate, and we list them in your quote.' },
    ],
  },
  {
    slug: 'online-stores',
    name: 'Online Store 2027',
    industry: 'Online stores & Facebook sellers',
    formIndustry: 'Retail & e-commerce',
    packageId: 'commerce',
    short: 'A store of your own, with checkout, payment and courier connected. AI support when you want it.',
    h1: 'Stop running the shop from your inbox',
    accent: 'from your inbox',
    intro:
      'If orders live in Messenger, WhatsApp and a notebook, every busy day costs you sales. We build a store that takes the order, the payment and the delivery details, and keeps them in one place.',
    metaTitle: 'Online Store Offer 2027 for Sellers',
    metaDescription:
      'Your own online store with checkout, payment and courier connected. From $800, live in 2–6 weeks. Free audit for sellers to 31 Jan 2027.',
    keywords: ['ecommerce website development in Bangladesh', 'online store for Facebook sellers', 'ecommerce website with courier integration', 'bKash Nagad ecommerce website', 'AI ecommerce support'],
    photo: { src: '/blog/seller-packing-orders.jpg', alt: 'Online seller checking an order on a phone beside packed parcels' },
    changes: [
      { today: 'Someone copies every order from chat into a sheet.', after: 'Orders arrive complete, with the address, items and payment method filled in.' },
      { today: 'Customers wait hours to hear the price or delivery charge.', after: 'An assistant answers from your catalogue and hands over to you when it should.' },
      { today: 'Courier bookings are typed in again, parcel by parcel.', after: 'Order details go to the courier without typing them twice.' },
    ],
    parts: [
      { title: 'Store and checkout', text: 'Catalogue, cart and a short checkout that works well on phones.' },
      { title: 'Payments', text: 'Cash on delivery and online payment, using your own merchant accounts.' },
      { title: 'Courier connection', text: 'Send order details to your courier and follow delivery status.' },
      { title: 'AI customer support', text: 'Answers about products, sizes and delivery on your site or chat channels.' },
    ],
    start: { price: 'from $800', text: 'A launch-ready store: catalogue, cart and checkout, one payment method, one courier and AI-drafted product descriptions.' },
    full: { price: 'up to $3,000', text: 'Several payment methods and couriers, AI search, an AI support assistant, cash-on-delivery confirmation and order automation.' },
    audit: ['How an order moves today, from the first message to delivery', 'Where orders, payments or parcels go missing', 'What to launch first and what can wait'],
    note: 'Payment gateways and couriers approve accounts on their own schedule. If you want to be live before Eid, start those applications early.',
    faqs: [
      { q: 'Can the store be ready before Eid 2027?', a: 'A starting scope can take as little as two weeks once the scope, products and accounts are ready, and larger stores take up to six. Eid-ul-Fitr is expected between 9 and 11 March 2027, so start in January. We confirm a date in your quote.' },
      { q: 'Do I have to leave Facebook?', a: 'No. Keep selling there. The store gives you one place for orders, and customers you can reach without depending on one page.' },
      { q: 'What does it cost?', a: 'Stores start from $800 and go up to $3,000 for the full scope. Domain, hosting, gateway and courier charges are separate, and we list them in your quote.' },
      { q: 'Who owns the store and customer data?', a: 'You do. The accounts are in your name, and we hand over access and documentation at launch.' },
    ],
  },
  {
    slug: 'home-services',
    name: 'Never Miss a Job 2027',
    industry: 'Home services & trades',
    formIndustry: 'Other',
    packageId: 'automation',
    short: 'Missed calls answered by text, quotes followed up, jobs on the calendar.',
    h1: 'Win the job while your hands are full',
    accent: 'your hands are full',
    intro:
      'For plumbers, electricians, HVAC and cleaning companies. When you are on a job and the phone rings, the caller gets a reply, answers one or two questions and lands on your list.',
    metaTitle: 'Missed Call & Quote Automation 2027',
    metaDescription:
      'Missed call text back, quote follow-up and booking automation for plumbing, HVAC, electrical and cleaning companies. From $500. Free audit to 31 Jan 2027.',
    keywords: ['missed call text back for contractors', 'HVAC lead follow up automation', 'plumber booking automation', 'home services automation', 'quote follow up automation'],
    photo: { src: '/blog/electrician-hard-hat.jpg', alt: 'Electrician in a hard hat and gloves wiring an electrical box on a wall' },
    changes: [
      { today: 'You see the missed call two hours later. They have booked someone else.', after: 'The caller gets a text within about a minute, asking what they need.' },
      { today: 'Quotes go out and nobody checks back.', after: 'A polite follow-up goes out on the day you choose, and stops when they reply.' },
      { today: 'Job details are spread over texts, voicemail and paper.', after: 'Name, address, problem and photos sit together on one list.' },
    ],
    parts: [
      { title: 'Missed call text back', text: 'One helpful text that names your business and asks one easy question.' },
      { title: 'Quote follow-up', text: 'Reminders for open quotes, written in your own words.' },
      { title: 'Booking and calendar', text: 'Requested times go to your calendar for you to confirm.' },
      { title: 'Job intake', text: 'The address, the problem and photos collected before you call back.' },
    ],
    start: { price: 'from $500', text: 'One workflow from the list, for example missed call text back, connected to your business number and calendar.' },
    full: { price: automationFull, text: 'Missed calls, job intake, booking and quote follow-up, working together.' },
    audit: ['What happens to a call you cannot answer', 'How many quotes never get a second message', 'Which of your current tools already do part of this'],
    note: 'In the US, automated business texts need number registration (A2P 10DLC). We help you with it, and carrier approval can add time. Gas leaks, sparks and other emergencies are always pointed to 911 and a person.',
    faqs: [
      { q: 'Do I need a new phone number?', a: 'Often not. It depends on your phone provider, and we check that in the free audit.' },
      { q: 'You are in Bangladesh. How do we work together?', a: 'Online, in English, with calls arranged in your time zone. You talk to the person building the system, and you approve a fixed scope and price before work starts.' },
      { q: 'What does it cost?', a: 'One workflow starts from $500, and the full scope goes up to $2,500. Phone, text and AI usage fees go to those providers, and we list them in your quote.' },
      { q: 'Is this an AI receptionist?', a: 'Not by itself. Many companies only need a fast text and a good follow-up. If your audit shows that calls need to be answered by voice, we scope that separately.' },
    ],
  },
  {
    slug: 'real-estate',
    name: 'Property Leads 2027',
    industry: 'Real estate & property',
    formIndustry: 'Real estate & construction',
    packageId: 'automation',
    short: 'Every enquiry answered, sorted and booked for a viewing.',
    h1: 'Reply to every buyer before they call the next agent',
    accent: 'before they call the next agent',
    intro:
      'For agents, developers and property managers. Enquiries from your website, Facebook and WhatsApp get a quick reply, a few useful questions and a viewing time, and your team sees who is serious.',
    metaTitle: 'Real Estate Lead Automation 2027',
    metaDescription:
      'Fast replies, lead qualification and viewing bookings for property agents and developers. From $500. Free audit for real estate to 31 Jan 2027.',
    keywords: ['real estate lead automation', 'AI for real estate agents', 'property enquiry automation', 'real estate CRM automation Bangladesh', 'viewing booking automation'],
    photo: { src: '/blog/signing-contract-at-table.jpg', alt: 'Three business people at a table while one signs a contract' },
    changes: [
      { today: 'Ten people ask “price?” and all ten get the same slow reply.', after: 'Each one gets the details at once, and is asked about budget, area and timing.' },
      { today: 'Leads sit in one agent’s personal phone.', after: 'Every lead is on a shared list with its history and an owner.' },
      { today: 'Viewings are arranged over twenty messages.', after: 'The buyer picks from open times, and both sides get a reminder.' },
    ],
    parts: [
      { title: 'Instant enquiry reply', text: 'Answers from your own listings, on your website or chat channels.' },
      { title: 'Lead questions', text: 'Budget, area, size and timing, so your team knows who to call first.' },
      { title: 'Viewing bookings', text: 'Open times, confirmations and reminders.' },
      { title: 'Follow-up', text: 'A message after the viewing, and again when something similar is listed.' },
    ],
    start: { price: 'from $500', text: 'One workflow from the list, for example instant replies with leads saved to one shared list.' },
    full: { price: automationFull, text: 'Replies, lead questions, viewing bookings and follow-up, connected to your CRM or sheet.' },
    audit: ['How long a new enquiry waits for its first answer', 'Where leads are kept, and which ones nobody owns', 'What your team asks every buyer by hand'],
    note: 'The assistant sorts leads by what buyers tell it about the property they want. It never uses personal characteristics, and your team decides who to work with.',
    faqs: [
      { q: 'Can it use our current listings?', a: 'Yes, from your website, a spreadsheet or your property software if it can share data. The free audit checks which one is best.' },
      { q: 'What if the assistant does not know the answer?', a: 'It says so, saves the question and passes the buyer to your team.' },
      { q: 'What does it cost?', a: 'One workflow starts from $500, and the full scope goes up to $2,500. Messaging and AI usage fees are separate, and we list them in your quote.' },
      { q: 'We already have a CRM. Do we need to replace it?', a: 'No. We connect to it if it allows that. The aim is fewer places to look.' },
    ],
  },
  {
    slug: 'education',
    name: 'Admission Season 2027',
    industry: 'Schools, coaching & training',
    formIndustry: 'Education & training',
    packageId: 'automation',
    short: 'Admission questions, applications and fee reminders without the pile-up.',
    h1: 'An admission season without the paper pile',
    accent: 'without the paper pile',
    intro:
      'For schools, coaching centres and training institutes. Parents and students get quick answers, applications arrive complete, and fee reminders go out without anyone keeping a list by hand.',
    metaTitle: 'Admission Automation for Schools 2027',
    metaDescription:
      'Admission enquiries, applications and fee reminders automated for schools, coaching centres and training institutes. From $500. Free audit to 31 Jan 2027.',
    keywords: ['admission automation', 'school admission management', 'coaching centre automation Bangladesh', 'fee reminder system', 'AI for education institutes'],
    photo: { src: '/blog/team-choosing-around-table.jpg', alt: 'Young team discussing options around a table with laptops' },
    changes: [
      { today: 'The office answers the same admission questions all day.', after: 'Dates, fees and requirements are answered at once from information you approve.' },
      { today: 'Forms come back with papers missing.', after: 'Applicants see what is missing before they submit.' },
      { today: 'Someone checks a register to see who has not paid.', after: 'A dues list updates itself, and polite reminders go out.' },
    ],
    parts: [
      { title: 'Admission answers', text: 'Dates, fees, batches and requirements on your website, WhatsApp or Messenger.' },
      { title: 'Online applications', text: 'A form with document upload that checks for missing parts.' },
      { title: 'Applicant follow-up', text: 'Status messages, and a list of applicants who stopped halfway.' },
      { title: 'Fee reminders', text: 'Messages to parents or students before and after the due date.' },
    ],
    start: { price: 'from $500', text: 'One workflow from the list, for example online applications with a missing-document check.' },
    full: { price: automationFull, text: 'Answers, applications, follow-up and fee reminders, working together.' },
    audit: ['Which questions fill the office phone in admission season', 'Where applications stop or get lost', 'How fees and dues are tracked today'],
    note: 'Student records are private. We collect only what the process needs and agree with you who can see it.',
    faqs: [
      { q: 'Do you have experience with education software?', a: 'Yes. We are building BatchPilot, our own management app for tutors and coaching centres in Bangladesh. It is still in development, and you can see it on our products page.' },
      { q: 'Can we start with only one part?', a: 'Yes, and we suggest it. Start with the part that takes the most office time and add the rest later.' },
      { q: 'What does it cost?', a: 'One workflow starts from $500, and the full scope goes up to $2,500. SMS, messaging and AI usage fees are separate, and we list them in your quote.' },
      { q: 'Does it work in Bangla?', a: 'Messages and forms can be in Bangla, English or both. We test the Bangla answers with you before anything goes live.' },
    ],
  },
  {
    slug: 'manufacturers',
    name: 'Factory Control 2027',
    industry: 'Manufacturers & distributors',
    formIndustry: 'Manufacturing',
    packageId: 'business-software',
    short: 'Stock, purchasing and production out of Excel, one module at a time.',
    h1: 'Know your real stock without calling the store room',
    accent: 'without calling the store room',
    intro:
      'For factories, pharmaceutical companies and distributors running on spreadsheets. We build your system one module at a time, starting with the one that costs you most today.',
    metaTitle: 'Inventory & ERP for Manufacturers 2027',
    metaDescription:
      'Custom inventory, procurement and production software for manufacturers and distributors, built module by module. From $3,000. Free audit to 31 Jan 2027.',
    keywords: ['ERP software in Bangladesh', 'manufacturing ERP Bangladesh', 'inventory management software for factories', 'procurement software', 'replace Excel with ERP'],
    photo: { src: '/blog/inspector-with-clipboard.jpg', alt: 'Technician checking items on a clipboard in a workshop' },
    changes: [
      { today: 'Three Excel files show three different stock numbers.', after: 'One stock figure, updated when goods move.' },
      { today: 'A shortage shows up when the line stops.', after: 'You get an alert while there is still time to order.' },
      { today: 'Month-end reports take days to put together.', after: 'Reports come from the same live data your team works in.' },
    ],
    parts: [
      { title: 'Inventory', text: 'Raw materials, finished goods, batches and warehouses.' },
      { title: 'Procurement', text: 'Requests, approvals, purchase orders and supplier history.' },
      { title: 'Production', text: 'Planned against actual, material use and wastage.' },
      { title: 'Management reports', text: 'Dashboards with alerts for shortages, delays and mismatches.' },
    ],
    start: { price: 'from $3,000', text: 'One core module, such as inventory or procurement, with roles, dashboards and data migration.' },
    full: { price: '$15,000+', text: 'Several modules and branches, with AI-assisted alerts, integrations and management reporting.' },
    audit: ['Which spreadsheet the business could not run without', 'Where stock, purchase and production numbers stop matching', 'Which module would pay for itself first'],
    note: 'We do not replace everything at once. The first module goes live and is in daily use before we start the next one.',
    faqs: [
      { q: 'How long does it take?', a: 'Typically 8 to 20 weeks, delivered in phases, so the first module is in use before the full system is complete.' },
      { q: 'Can you move our Excel data?', a: 'Yes. Data migration is part of the starting scope. How clean the data is affects the time and price, so we look at a sample first.' },
      { q: 'What does it cost?', a: 'One core module starts from $3,000. A platform with several modules and branches is $15,000 or more. You approve a fixed scope and quote before work starts.' },
      { q: 'Can you visit our factory?', a: 'If you are in Bangladesh, the discovery meeting can be in person. Elsewhere we work online.' },
    ],
  },
];

export const offerBySlug = (slug: string) => offers.find((o) => o.slug === slug);

/** The package an offer belongs to: its price range and timeline are the offer's. */
export const offerPackage = (o: Offer) => packages.find((p) => p.id === o.packageId)!;

/** How the free audit is described wherever the 2027 campaign mentions it. */
export const audit2027 = {
  title: 'Free 2027 AI Business Audit',
  text: 'Tell us how your business runs. After a short discovery call, and once we have the details we need, you get your top 3 opportunities and a clear action plan within 48 hours. It costs nothing, and what you do next is up to you.',
};
