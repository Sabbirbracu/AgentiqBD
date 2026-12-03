import { photos } from '../photos';
import type { Post } from '../types';

export const post: Post = {
  slug: 'developer-disappeared-software-project-rescue',
  title: 'Your developer disappeared with the project half done. What to do in the next 30 days',
  metaTitle: 'Developer Disappeared? How to Rescue a Software Project',
  excerpt:
    'The freelancer stopped replying, or the agency keeps saying “next week”. How to secure your code and accounts, find out what you really have, and choose between rescue and rebuild.',
  category: 'Guides',
  tags: ['Software projects', 'Project rescue', 'Hiring a team'],
  keywords: [
    'developer disappeared',
    'software project rescue',
    'take over software project from another developer',
    'freelance developer stopped responding',
    'unfinished software project',
    'rescue or rebuild software',
  ],
  date: '2026-12-17',
  cover: photos.codeLaptop,
  takeaways: [
    'Secure access before you argue: domain, hosting, database, code and payment accounts come first.',
    'Take a full backup before anyone changes anything, including the new developer.',
    'Pay for a short, independent code review before deciding to rescue or rebuild.',
    'Next time, keep every account and repository in your own name from day one.',
  ],
  services: ['custom-software', 'integrations', 'business-systems'],
  body: [
    {
      type: 'p',
      text: '**If your developer has disappeared, do three things in this order: get control of your domain, hosting, code and database; take a complete backup; then pay someone independent for a short review that tells you whether to rescue the project or rebuild it.** Do not hire a replacement to “just carry on” before that.',
    },
    {
      type: 'p',
      text: 'It is a horrible position to be in. You have paid, you have promised customers a date, and the last message has been on “seen” for nine days. Sometimes there is a kind explanation, such as illness or a family emergency. So be polite, and protect yourself anyway. Both are possible.',
    },
    { type: 'h2', text: 'Your first 30 days' },
    {
      type: 'timeline',
      title: 'What to do, and when',
      unit: 'days',
      total: 30,
      ticks: [0, 5, 10, 15, 20, 25, 30],
      rows: [
        { label: 'Secure accounts and access', start: 0, end: 3, hot: true },
        { label: 'Back up everything', start: 1, end: 4, hot: true },
        { label: 'Formal handover request', start: 2, end: 9 },
        { label: 'Independent code review', start: 7, end: 14 },
        { label: 'Decide: rescue or rebuild', start: 14, end: 17 },
        { label: 'First small paid milestone', start: 17, end: 30 },
      ],
      note: 'A guide for a small or medium project. A live system with paying customers should move faster.',
    },
    { type: 'h2', text: 'Step 1: the access checklist' },
    {
      type: 'table',
      head: ['What', 'Why it matters', 'If you do not have it'],
      rows: [
        ['Domain name', 'Whoever controls it controls your website and email', 'Check who the registrar lists as owner and contact their support with your invoices'],
        ['Hosting or cloud account', 'The live system runs here', 'Use password reset on your email; contact the provider with proof of payment'],
        ['Source code (GitHub, GitLab…)', 'Without it, a new team starts from the running app or from zero', 'Ask for the repository to be transferred, not for a ZIP by email'],
        ['Database', 'Your customers and orders', 'Export it as soon as you have hosting access'],
        ['App Store and Google Play', 'Needed to publish updates', 'Ask for an app transfer to your own developer account'],
        ['Payment, SMS, email and AI providers', 'They may be billing someone else’s card', 'Open your own accounts and replace the keys'],
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Stay on the right side of the line',
      text: 'Recover only accounts that belong to you, through the provider’s official process. Do not guess passwords or ask someone to break in, even if you feel you own the work. If ownership is disputed or a lot of money is involved, speak to a lawyer early.',
    },
    { type: 'h3', text: 'A handover message you can copy' },
    {
      type: 'code',
      lang: 'text',
      caption: 'Polite, specific, dated. Send it by email so there is a record.',
      code: `Subject: Handover of [project name] by [date]

Hi [name],

I hope you are well. I have not been able to reach you since [date],
so I need to arrange a handover to keep the project moving.

Please send or transfer by [date, 7 days from now]:
1. The source code repository, with full history
2. Hosting, domain and database access
3. Accounts and keys used by the project (email, SMS, payments)
4. A short note on what is finished, what is not, and how to run it

If any payment is outstanding on your side, please send the invoice
with the work it covers, and I will review it straight away.

If something has happened and you need more time, just tell me.

Thank you,
[your name]`,
    },
    {
      type: 'p',
      text: 'The line about payment matters. Some “disappearances” are an unpaid invoice nobody mentioned. Offering to look at it removes one understandable reason for holding code back.',
    },
    { type: 'photo', photo: photos.codeClose, caption: 'Good code from a missing developer is still good code. Have it checked before you throw it away.' },
    { type: 'h2', text: 'Step 2: find out what you really have' },
    {
      type: 'p',
      text: 'Ask an experienced engineer for a fixed-price review of a few days. You want a written answer to these questions, in language you understand:',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Can the project be started on a new computer from the code alone?',
        'Which features work, which are half done, and which exist only on screen?',
        'Is customer data safe? Are passwords or keys stored in the code?',
        'Is it built with common tools that other developers know?',
        'What would it cost, roughly, to finish it compared with starting again?',
      ],
    },
    { type: 'h2', text: 'Step 3: rescue or rebuild?' },
    {
      type: 'flow',
      title: 'Three questions that decide it',
      nodes: [
        { title: 'Does it run?', text: 'A new engineer can start it and log in.' },
        { title: 'Is it safe?', text: 'No serious security holes in the foundations.' },
        { title: 'Is it common?', text: 'Other developers can work on it.' },
      ],
      outcomes: [
        { when: 'Yes to all three', then: 'Rescue. Fix the urgent things, then finish.', hot: true },
        { when: 'Mixed', then: 'Keep the data and the good parts; replace the weak ones step by step.' },
        { when: 'Mostly no', then: 'Rebuild, using the old version as a precise specification.' },
      ],
    },
    {
      type: 'p',
      text: 'Be careful with any new developer who says “rebuild” before opening the code. Everybody prefers their own work. It may be the right advice, but it should come with reasons from your project, not a sigh. A rebuild also costs less than the first version in one way: you now know exactly what you need.',
    },
    { type: 'h2', text: 'How to make sure it never happens again' },
    {
      type: 'compare',
      title: 'The same project, set up two ways',
      left: { title: 'Easy to lose', items: ['Code lives on the developer’s laptop', 'Hosting is in the developer’s name', 'Half paid upfront, half “at the end”', 'Progress is reported by message', 'Only one person knows how it works'] },
      right: { title: 'Easy to hand over', items: ['Code in your own repository, updated weekly', 'All accounts in your company’s name', 'Small milestones, paid when you see them working', 'A live demo every week', 'Setup notes anyone can follow'] },
    },
    {
      type: 'p',
      text: 'None of the right-hand column costs extra, and a good developer will not object to any of it. Use our [questions for choosing a development company](/blog/how-to-choose-an-ai-development-company) before you sign with the next team, and [custom software vs SaaS](/blog/custom-software-vs-saas) if you now wonder whether you should build at all.',
    },
    {
      type: 'p',
      text: 'Stuck with an unfinished system right now? [Book a discovery call](https://calendly.com/sabbirahmad653/agentiqbd-discovery-call) and tell us what access you have. You will talk to an engineer, and we will tell you plainly whether it sounds like a rescue, a rebuild, or something you can finish with your current developer after one honest conversation.',
    },
  ],
  faq: [
    {
      q: 'What should I do if my developer stops responding?',
      a: 'Secure your domain, hosting, database, code and payment accounts first, then take a full backup. Send a polite, dated handover request by email, and pay for an independent code review before you hire a replacement.',
    },
    {
      q: 'Can another developer take over an unfinished software project?',
      a: 'Usually yes, if the source code is available and the project uses common tools. A short paid review will show what works, what is missing and whether finishing it is cheaper than rebuilding. Expect any new team to need time to learn the code.',
    },
    {
      q: 'Who owns the code if the developer disappears?',
      a: 'It depends on your contract and your country’s law. Paying for work does not always transfer copyright automatically, especially with freelancers. Check your agreement for an intellectual property clause, and ask a lawyer if ownership is disputed.',
    },
    {
      q: 'Is it better to fix or rebuild unfinished software?',
      a: 'Fix it if it runs, has no serious security problems in its foundations and uses tools other developers know. Rebuild if most of those are missing. Many projects sit in between, where you keep the data and good parts and replace the weak ones gradually.',
    },
  ],
};
