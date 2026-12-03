import { photos } from '../photos';
import type { Post } from '../types';

export const post: Post = {
  slug: 'which-marketing-processes-to-automate-first',
  title: 'Which marketing processes should you automate first? A priority map for small teams',
  metaTitle: 'Which Marketing Processes to Automate First (Priority Map)',
  excerpt:
    'You cannot automate everything at once. A simple scoring method, a priority map of ten marketing tasks, and a 30-day plan for a small team with no marketing operations person.',
  category: 'Strategy',
  tags: ['Marketing automation', 'Small business', 'Lead follow-up'],
  keywords: [
    'which marketing processes to automate first',
    'marketing automation for small business',
    'marketing tasks to automate',
    'marketing automation priorities',
    'automate lead follow-up',
    'marketing workflow automation',
  ],
  date: '2026-12-16',
  cover: photos.whiteboard,
  takeaways: [
    'Automate in this order: lead response, lead capture into one list, reporting, then reminders and review requests.',
    'Score each task on how often it happens, how much it costs when it is late, and how clear its rules are.',
    'In a well-known audit of 2,241 US companies, 47% took more than a day to answer a web lead or never did.',
    'Leave brand voice, strategy and unhappy customers with people.',
  ],
  services: ['workflow-automation', 'reporting', 'integrations'],
  body: [
    {
      type: 'p',
      text: '**Automate lead response first, then lead capture, then reporting.** Those three happen often, follow clear rules and cost you money when they are late. Content and campaign ideas come later, because they need judgement and the damage from a bad one is public.',
    },
    {
      type: 'p',
      text: 'Most small teams do it the other way round. They buy an AI writing tool, publish more posts, and the enquiries those posts bring still sit in an inbox until Monday. More water into a leaking bucket.',
    },
    { type: 'h2', text: 'Why lead response comes first' },
    {
      type: 'bars',
      title: 'How quickly companies answered a test web enquiry',
      unit: '%',
      items: [
        { label: 'Within 1 hour', value: 37 },
        { label: '1 to 24 hours', value: 16 },
        { label: 'More than 24 hours', value: 24, hot: true },
        { label: 'Never', value: 23, hot: true },
      ],
      note: 'Audit of 2,241 US companies, published in Harvard Business Review in 2011, figures as quoted by SmartCompany. It is an old study; test yourself today by filling in your own contact form.',
      source: { label: 'SmartCompany', href: 'https://www.smartcompany.com.au/marketing/20110704-are-you-letting-online-leads-go-cold/' },
    },
    {
      type: 'p',
      text: 'A related study by the same researchers found that companies contacting a lead within an hour were nearly seven times as likely to have a meaningful conversation with a decision maker as those who waited longer. You have already paid for the lead. Answering it fast is the cheapest marketing improvement there is.',
    },
    { type: 'h2', text: 'The priority map' },
    {
      type: 'matrix',
      title: 'Ten marketing tasks by effort and payoff',
      x: ['Easy to automate', 'Hard to automate'],
      y: ['low payoff', 'High payoff'],
      quadrant: 'Start here',
      points: [
        { label: 'Instant reply to new leads', x: 13, y: 88, hot: true },
        { label: 'All leads into one list', x: 25, y: 76, hot: true },
        { label: 'Weekly performance report', x: 38, y: 66, hot: true },
        { label: 'Review requests after a job', x: 12, y: 62, hot: true },
        { label: 'Appointment reminders', x: 25, y: 56, hot: true },
        { label: 'Lead scoring', x: 64, y: 62 },
        { label: 'Personalised email sequences', x: 74, y: 78 },
        { label: 'Social post scheduling', x: 16, y: 30 },
        { label: 'First drafts of content', x: 42, y: 36 },
        { label: 'Fully automatic campaigns', x: 88, y: 24 },
      ],
      note: 'Our judgement for a typical small service business, not survey data. Your positions may differ, which is why the scoring method is next.',
    },
    { type: 'h2', text: 'Score your own tasks in 20 minutes' },
    {
      type: 'p',
      text: 'List every marketing task your team repeats. Give each one 1 to 5 points on three questions, then multiply.',
    },
    {
      type: 'table',
      head: ['Task (example)', 'How often?', 'Cost of being late?', 'How clear are the rules?', 'Score'],
      rows: [
        ['Reply to new leads', '5', '5', '4', '**100**'],
        ['Collect leads into one list', '5', '3', '5', '**75**'],
        ['Weekly report', '3', '3', '5', '**45**'],
        ['Write a campaign concept', '1', '3', '1', '**3**'],
      ],
      caption: 'Example scores. Multiplying is deliberate: one very low answer should sink the task.',
    },
    { type: 'photo', photo: photos.audience, caption: 'Deciding who you want to reach is still a human job.' },
    { type: 'h2', text: 'The first automation, drawn out' },
    {
      type: 'flow',
      title: 'New lead to booked call',
      nodes: [
        { title: 'Capture', text: 'Website form, Facebook lead form, WhatsApp and email land in one list.' },
        { title: 'Reply', text: 'An instant message: thanks, what happens next, booking link.', hot: true },
        { title: 'Sort', text: 'Budget, need and location decide who should take it.' },
        { title: 'Alert', text: 'The right person gets a message with the details.' },
      ],
      outcomes: [
        { when: 'Books a call', then: 'Calendar event and a reminder the day before.', hot: true },
        { when: 'No reply', then: 'Two polite follow-ups over a week, then stop.' },
        { when: 'Not a fit', then: 'A friendly no, with a useful alternative.' },
      ],
    },
    {
      type: 'p',
      text: 'None of this needs advanced AI. Rules handle most of it, and AI helps with one step: reading a messy free-text message and working out what the person wants. Our guide to [automated lead follow-up](/blog/automated-lead-follow-up) covers the messages themselves, and [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make-ai-agents) helps you choose a tool.',
    },
    { type: 'h2', text: 'A 30-day plan' },
    {
      type: 'timeline',
      title: 'One automation at a time',
      unit: 'days',
      total: 30,
      ticks: [0, 7, 14, 21, 30],
      rows: [
        { label: 'Score tasks, pick three', start: 0, end: 3 },
        { label: 'One list for all leads', start: 3, end: 9 },
        { label: 'Instant reply and alerts', start: 8, end: 15, hot: true },
        { label: 'Weekly report by email', start: 15, end: 22 },
        { label: 'Reminders, review requests', start: 22, end: 30 },
      ],
      note: 'A plan for a small team doing this alongside normal work.',
    },
    { type: 'h2', text: 'What to keep human' },
    {
      type: 'list',
      items: [
        '**Replies to unhappy customers**, especially in public.',
        '**Positioning and offers.** AI can list options. It cannot decide what your company stands for.',
        '**The final read** of anything published under your name.',
        '**Who you contact.** Respect consent and unsubscribe requests. Automating messages to people who never asked for them only damages your name faster.',
      ],
    },
    {
      type: 'p',
      text: 'If you want it built, our [AI & Workflow Automation package](/packages/automation) runs from $500 to $2,500 and takes 1 to 4 weeks. If you are not sure where to begin, the [free 48-hour audit](/packages/audit) gives you your top three opportunities and an action plan you can follow with or without us.',
    },
  ],
  faq: [
    {
      q: 'Which marketing process should a small business automate first?',
      a: 'Lead response. Reply to every new enquiry instantly with a useful message and a booking link, and alert the right person on your team. It happens often, the rules are clear and slow replies lose customers you already paid to attract.',
    },
    {
      q: 'Which marketing tasks should not be automated?',
      a: 'Keep strategy, positioning, replies to unhappy customers and the final approval of published content with people. These need judgement, and mistakes are visible to everyone.',
    },
    {
      q: 'How do I decide what to automate?',
      a: 'Score each repeated task from 1 to 5 on how often it happens, what it costs when it is late and how clear its rules are, then multiply the three numbers. Automate the highest scores first, one at a time.',
    },
    {
      q: 'Do I need AI for marketing automation?',
      a: 'Often not. Instant replies, reminders, lead routing and reports mostly run on simple rules. AI helps when the input is messy, such as reading a free-text enquiry, summarising a call or drafting a reply for a person to approve.',
    },
  ],
};
