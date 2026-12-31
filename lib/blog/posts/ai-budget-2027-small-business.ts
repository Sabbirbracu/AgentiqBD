import { photos } from '../photos';
import type { Post } from '../types';

// Prices are Agentiq BD's own package ranges (lib/content.ts `packages`). Update both together.
export const post: Post = {
  slug: 'ai-budget-2027-small-business',
  title: '$500, $1,500 or $5,000: what your AI budget really buys in 2027',
  metaTitle: 'AI Budget 2027: What $500 to $5,000 Buys',
  excerpt:
    'A software company opens its price list. See what $500, $1,500 and $5,000 buy a small business in 2027, the costs people forget, and when to spend nothing.',
  category: 'Strategy',
  tags: ['Pricing', 'Small business', 'Planning'],
  keywords: [
    'AI budget 2027',
    'how much does AI cost for a small business',
    'AI automation cost',
    'small business software budget',
    'custom software cost 2027',
    'AI implementation cost',
  ],
  date: '2026-12-31',
  cover: photos.thumbAiBudget,
  takeaways: [
    'Around $500 buys one workflow, done properly. It does not buy an “AI transformation”.',
    'Around $1,500 is where a small custom app begins, or several connected workflows.',
    'Around $5,000 can buy a core business module, such as inventory, but not a full ERP.',
    'Keep money back for running costs and changes. The build is only the first bill.',
  ],
  services: ['workflow-automation', 'custom-software'],
  body: [
    {
      type: 'p',
      text: '**In 2027, $500 buys a small business one automated workflow, $1,500 buys a first version of a small app or a few connected workflows, and $5,000 buys one solid business module.** These are our own prices at Agentiq BD, a software company in Dhaka. Other companies charge more or less, so use this to judge what you are being offered.',
    },
    { type: 'p', text: 'Most companies hide this behind “contact us”. We would rather you knew before the call.' },
    { type: 'photo', photo: photos.budgetCalculator, caption: 'Work out what the problem costs you before you ask what the fix costs.' },
    { type: 'h2', text: 'What each budget buys' },
    {
      type: 'table',
      head: ['Budget', 'What you can get', 'What you will not get'],
      rows: [
        ['$0', 'Settings you already pay for: auto replies, reminders, templates', 'Anything that connects your tools'],
        ['About $500', 'One workflow from start to finish, such as missed call texts or appointment reminders', 'A chatbot, a CRM and a dashboard “included”'],
        ['About $1,500', 'A first version of a small app with one main job, or several connected workflows', 'A full product with every feature on your list'],
        ['About $5,000', 'One business module, such as inventory or purchasing, with roles and reports', 'A complete ERP for several branches'],
      ],
      caption: 'Based on our package starting prices as of 31 December 2026: automation from $500, software and SaaS from $1,500, business systems from $3,000.',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'If someone offers everything for $500',
      text: 'Ask which part they will finish first and what happens if it breaks in March. You will probably get a template with your logo on it, or a project that stops halfway.',
    },
    { type: 'h2', text: 'The costs people forget' },
    {
      type: 'list',
      items: [
        '**Usage fees.** Messages, phone minutes and AI models are charged as you use them, and usually paid to another company.',
        '**Hosting and tools.** Servers, domains and subscriptions come every month or year.',
        '**Your own time.** Someone on your team has to answer questions and test. Plan for a few hours each week during the build.',
        '**Changes.** You will want something different once people start using it. Everyone does.',
      ],
    },
    { type: 'p', text: 'A simple rule: keep about a fifth of your budget back until the system has been used for a month. That is our advice, not an industry standard, and it has a good reason. The best ideas come after launch.' },
    { type: 'photo', photo: photos.comparingLaptop, caption: 'Compare what is left out of each quote, not only the totals.' },
    { type: 'h2', text: 'Work out your own number' },
    {
      type: 'steps',
      items: [
        { title: 'Pick one problem', text: 'For example, quotes that nobody follows up.' },
        { title: 'Count the hours', text: 'Say it takes 5 hours a week.' },
        { title: 'Put a price on them', text: 'At $10 an hour, that is $50 a week, or about $215 a month.' },
        { title: 'Decide how fast it must pay back', text: 'If you want your money back in six months, the most you should spend is about $1,300.' },
        { title: 'Ask for less than that', text: 'Leave room for running costs and for being wrong.' },
      ],
    },
    { type: 'p', text: 'The hours and the hourly rate are examples, so put your own in. If the answer comes out below $500, do not hire anyone. Use a tool you already have.' },
    { type: 'h2', text: 'When to spend nothing' },
    {
      type: 'compare',
      title: 'Wait, or go ahead?',
      left: { title: 'Keep your money', items: ['The process changes every week', 'Nobody can explain the steps', 'It happens twice a month', 'You want AI because a competitor has it'] },
      right: { title: 'Worth paying for', items: ['The same steps, every day', 'You can count what it costs you', 'You tried the simple tools first', 'One person will own the result'] },
    },
    {
      type: 'p',
      text: 'We have written a longer test for this: [you probably don’t need an AI agent](/blog/you-probably-dont-need-an-ai-agent). It has talked a few ideas out of existence, including some of ours.',
    },
    { type: 'h2', text: 'Before you sign anything in 2027' },
    {
      type: 'p',
      text: 'Get the scope, the price, the date and the running costs in writing. Ask who owns the code and the accounts. Our list of [12 questions for an AI company](/blog/how-to-choose-an-ai-development-company) works on us too.',
    },
    {
      type: 'p',
      text: 'If you would like someone to find the right problem first, the [2027 audit](/offers) is free. You get three opportunities and an order to do them in, and you can take that plan to any company you like.',
    },
  ],
  faq: [
    {
      q: 'How much should a small business spend on AI in 2027?',
      a: 'Start from the problem, not from a percentage. Count the hours a job takes each month, multiply by what an hour costs you, and decide how many months you will wait to earn the money back. If that comes out under about $500, use tools you already pay for.',
    },
    {
      q: 'What can I get for $500?',
      a: 'At Agentiq BD, automation starts from $500. That covers one workflow from start to finish, such as missed call texts, appointment reminders or saving website enquiries to your CRM. Message and AI usage fees are separate.',
    },
    {
      q: 'What are the running costs of AI software?',
      a: 'Expect usage fees for messages, phone minutes and AI models, plus hosting and any subscriptions. They depend on volume, so ask for an estimate at your current volume and at double that volume before you sign.',
    },
  ],
};
