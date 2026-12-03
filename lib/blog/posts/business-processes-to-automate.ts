import { photos } from '../photos';
import type { Post } from '../types';

export const post: Post = {
  slug: 'business-processes-to-automate',
  title: 'Stop paying people to copy and paste: 12 business processes to automate in 2026',
  metaTitle: '12 Business Processes to Stop Doing by Hand',
  excerpt:
    '12 business processes to automate in 2026, from lead follow-up to weekly reports. See which to start with, and when you need AI or just simple rules.',
  category: 'Guides',
  tags: ['Automation', 'Operations', 'AI agents'],
  keywords: [
    'business process automation examples',
    'processes to automate',
    'workflow automation examples',
    'what business processes can be automated',
    'AI automation ideas for business',
    'small business automation',
  ],
  date: '2026-11-06',
  updated: '2026-12-03',
  cover: photos.thumbBusinessProcesses,
  takeaways: [
    'The best processes to automate are frequent, repetitive, rule-based and currently involve copying data between systems.',
    'Most automations are simple rules connecting tools you already use; AI is the right addition when inputs are free text, documents or conversations.',
    'Start with one process, measure the time it saves, then build the next one on the same foundations.',
    'Keep a person in the loop for anything involving money, customer promises or exceptions.',
  ],
  services: ['workflow-automation', 'integrations', 'ai-agents'],
  body: [
    {
      type: 'p',
      text: '**The business processes most worth automating are the ones that happen often, follow clear rules, and involve people copying information from one place to another.** Typical examples are lead capture and follow-up, invoice processing, order updates, appointment reminders, employee onboarding and weekly reporting. Below are twelve, with what each automation does and where AI genuinely adds value.',
    },
    {
      type: 'p',
      text: 'A quick way to find your own candidates: ask each team which task they would happily never do again. Then check how often it happens and whether the rules are clear. Frequent + clear + boring = automate.',
    },
    { type: 'photo', photo: photos.typingFromPaper, caption: 'Reading from one place and typing into another is the clearest sign of a task to automate.' },
    { type: 'h2', text: 'Where the working day really goes' },
    {
      type: 'p',
      text: 'When Asana surveyed 9,615 office workers for its 2023 report, they said only a third of the day went to the skilled work they were hired for. Most of it went to “work about work”: chasing updates, meetings and moving between tools.',
    },
    {
      type: 'bars',
      title: 'How office workers say they spend the day',
      unit: '%',
      items: [
        { label: 'Work about work', value: 58, hot: true },
        { label: 'Skilled work', value: 33 },
        { label: 'Strategic work', value: 9 },
      ],
      note: 'Six countries, 2023 report. Asana sells work management software. Automation will not remove all of the 58%, but the repetitive part is a good place to look.',
      source: { label: 'Asana data, reported by Computerworld', href: 'https://www.computerworld.com/article/1620398/unnecessary-meetings-draining-employee-productivity-report.html' },
    },
    {
      type: 'p',
      text: 'Small business owners feel it too. In a [2026 survey of 1,000 US owners for Adobe Express](https://www.adobe.com/express/learn/blog/survey-small-business-owners-wear-many-hats), the average owner filled five different roles a day and worked more than 200 extra hours a year.',
    },
    { type: 'photo', photo: photos.tiredAtComputer, caption: 'Boring, repetitive work is also where tired people make mistakes.' },
    { type: 'h2', text: 'Which of the 12 should you start with?' },
    {
      type: 'matrix',
      title: 'Effort against payoff for all 12 processes',
      x: ['Easy to set up', 'Hard to set up'],
      y: ['Smaller payoff', 'Bigger payoff'],
      quadrant: 'Start here',
      points: [
        { label: 'Lead capture and follow-up', x: 41, y: 88, hot: true },
        { label: 'Quotes and proposals', x: 56, y: 60 },
        { label: 'Customer onboarding', x: 38, y: 58, hot: true },
        { label: 'Order processing', x: 72, y: 90 },
        { label: 'Inventory alerts', x: 60, y: 38 },
        { label: 'Appointment reminders', x: 10, y: 70, hot: true },
        { label: 'Invoice processing', x: 64, y: 76 },
        { label: 'Payment reminders', x: 20, y: 57, hot: true },
        { label: 'Expense approvals', x: 38, y: 32 },
        { label: 'Employee onboarding', x: 48, y: 16 },
        { label: 'Support triage', x: 82, y: 70 },
        { label: 'Weekly reporting', x: 28, y: 72, hot: true },
      ],
      note: 'Our own view for a typical small business, not survey data. Your order changes with your volume, so score your own list with the method below.',
    },
    { type: 'h2', text: 'Sales and marketing' },
    { type: 'h3', text: '1. Lead capture and follow-up' },
    {
      type: 'p',
      text: 'Every form, email and message becomes a CRM record, gets a fast first reply and a follow-up sequence. AI reads free-text enquiries and drafts personal replies. Full guide: [automated lead follow-up](/blog/automated-lead-follow-up).',
    },
    { type: 'h3', text: '2. Quotes and proposals' },
    {
      type: 'p',
      text: 'A deal reaching a stage generates a quote from your price list, sends it for approval if the discount is above a limit, and tracks when the customer opens it. AI can draft the proposal summary from call notes.',
    },
    { type: 'h3', text: '3. Customer onboarding' },
    {
      type: 'p',
      text: 'A signed deal triggers the welcome email, account setup, the kickoff booking and the internal task list. No step depends on someone remembering.',
    },
    { type: 'h2', text: 'Operations' },
    { type: 'photo', photo: photos.stressedSeller, caption: 'More orders should be good news, not more typing.' },
    { type: 'h3', text: '4. Order processing and status updates' },
    {
      type: 'p',
      text: 'Orders from your store, email or marketplaces land in one system, stock is reserved, the courier booking is created and customers get status messages at each step. AI can turn emailed purchase orders into structured orders.',
    },
    { type: 'h3', text: '5. Inventory alerts and reordering' },
    {
      type: 'p',
      text: 'When stock drops below a reorder point, a purchase request is created with suggested quantities and sent for approval. See [when spreadsheets stop working](/blog/inventory-software-vs-spreadsheets).',
    },
    { type: 'h3', text: '6. Appointment booking and reminders' },
    {
      type: 'p',
      text: 'Customers book online or by message, get confirmations and reminders, and can reschedule without calling. Fewer no-shows, fewer phone calls. A voice agent can handle bookings by phone too.',
    },
    { type: 'h2', text: 'Finance' },
    { type: 'h3', text: '7. Invoice and receipt processing' },
    {
      type: 'p',
      text: 'Supplier invoices arriving by email are read, checked against the purchase order and posted to accounting, with exceptions sent for review. This is where AI shines; details in [AI document processing](/blog/ai-document-processing).',
    },
    { type: 'h3', text: '8. Payment reminders and collections' },
    {
      type: 'p',
      text: 'Polite reminders before and after the due date, escalating to a person after a set number of days, with a payment link in every message. Overdue totals feed the weekly report.',
    },
    { type: 'h3', text: '9. Expense approvals' },
    {
      type: 'p',
      text: 'Staff submit a photo of a receipt; the amount and category are extracted, routed to the right approver by amount, and synced to accounting once approved.',
    },
    { type: 'h2', text: 'People and support' },
    { type: 'h3', text: '10. Employee onboarding' },
    {
      type: 'p',
      text: 'A new hire record triggers accounts, equipment requests, document signing, a first-week schedule and access to an [internal knowledge assistant](/blog/ai-knowledge-assistant-for-employees) for all the “where do I find…” questions.',
    },
    { type: 'h3', text: '11. Customer support triage and answers' },
    {
      type: 'p',
      text: 'Incoming messages are tagged, prioritised and routed; common questions are answered automatically with a clear path to a person. Guide: [AI customer support automation](/blog/ai-customer-support-automation).',
    },
    { type: 'h2', text: 'Management' },
    { type: 'h3', text: '12. Weekly reporting' },
    {
      type: 'p',
      text: 'Numbers from sales, finance and operations are collected and calculated automatically, then delivered as a dashboard and a short summary every Monday. Guide: [automated business reporting](/blog/automated-business-reporting).',
    },
    { type: 'h2', text: 'Rules or AI? A quick guide' },
    {
      type: 'table',
      head: ['The input is…', 'Use', 'Example'],
      rows: [
        ['Structured (form fields, database rows)', 'Rules', 'New order → reserve stock → notify warehouse'],
        ['Free text (emails, chats)', 'AI to understand, rules to act', 'Read an enquiry, pull out product and quantity, create a deal'],
        ['Documents (PDFs, photos)', 'AI to extract, rules to validate', 'Invoice → fields → check against PO → post'],
        ['Conversations needing judgement', 'AI drafts, a person decides', 'Complaint reply, discount request'],
      ],
    },
    {
      type: 'p',
      text: 'For a deeper comparison, read [AI agent vs chatbot vs automation](/blog/ai-agent-vs-chatbot-vs-automation).',
    },
    { type: 'h2', text: 'How to choose your first automation' },
    { type: 'photo', photo: photos.writingList, caption: 'The best list comes from the people who do the work every day.' },
    {
      type: 'bars',
      title: 'What small business owners most want to hand off',
      unit: '%',
      items: [
        { label: 'Bookkeeping and finance', value: 25, hot: true },
        { label: 'Marketing', value: 21 },
        { label: 'Social media', value: 18 },
      ],
      note: '1,000 US small business owners, April to May 2026.',
      source: { label: 'Talker Research for Adobe Express', href: 'https://www.adobe.com/express/learn/blog/survey-small-business-owners-wear-many-hats' },
    },
    {
      type: 'steps',
      items: [
        { title: 'List candidates', text: 'Ask each team for the task they would most like to stop doing.' },
        { title: 'Score them', text: 'Frequency × minutes per task × how clear the rules are. Ignore anything that happens a few times a month.' },
        { title: 'Fix the process', text: 'Automating a messy process makes the mess faster. See [fix the process before you add AI](/blog/fix-the-process-before-ai).' },
        { title: 'Automate one, measure, repeat', text: 'Track hours saved and errors for a month, then move to the next process on the same foundation.' },
      ],
    },
    {
      type: 'p',
      text: 'Most of these fit our [AI & Workflow Automation](/packages/automation) package ($500–$2,500, one to four weeks per workflow). For a prioritised list specific to your business, book the free [48-hour AI business audit](/packages/audit): you get the top three opportunities and a plan, whether or not you build with us.',
    },
  ],
  faq: [
    {
      q: 'What business processes can be automated?',
      a: 'Common examples are lead capture and follow-up, quotes, customer onboarding, order processing, inventory reordering, appointment reminders, invoice processing, payment reminders, expense approvals, employee onboarding, support triage and weekly reporting.',
    },
    {
      q: 'Which processes should a small business automate first?',
      a: 'Start with a process that happens often, follows clear rules and involves copying data between systems, such as lead follow-up, invoice entry or order status updates. Score candidates by frequency, minutes per task and clarity of rules.',
    },
    {
      q: 'What is the difference between workflow automation and AI automation?',
      a: 'Workflow automation follows fixed rules to move data and trigger actions between systems. AI automation adds the ability to understand unstructured inputs such as emails, documents and conversations, and to draft content, usually combined with rules that decide what happens next.',
    },
    {
      q: 'How much does business process automation cost?',
      a: 'A single workflow connecting existing tools typically costs a few hundred to a few thousand US dollars to build, plus small monthly tool or hosting costs. Larger automations across several systems cost more and are usually delivered in phases.',
    },
  ],
};
