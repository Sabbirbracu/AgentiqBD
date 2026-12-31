import { photos } from '../photos';
import type { Post } from '../types';

export const post: Post = {
  slug: 'business-automation-plan-2027',
  title: 'Forget the big AI plan for 2027. Fix one boring job a month instead',
  metaTitle: 'Business Automation Plan 2027, by Month',
  excerpt:
    'A month-by-month business automation plan for 2027: what to fix in January, what to leave until summer, and the simple test that tells you when to stop.',
  category: 'Strategy',
  tags: ['Automation', 'Small business', 'Planning'],
  keywords: [
    'business automation plan 2027',
    'small business automation checklist',
    'what to automate first',
    'AI plan for small business 2027',
    'workflow automation roadmap',
    'new year business checklist',
  ],
  date: '2027-01-02',
  cover: photos.thumbAutomationPlan,
  takeaways: [
    'Pick one job a month. A small thing that works beats a large plan nobody finishes.',
    'Start with jobs that happen every day, follow the same steps and annoy everyone.',
    'Measure the job for one week before you change it, or you will never know if it helped.',
    'Leave anything that needs judgment, such as pricing, hiring and complaints, with a person.',
  ],
  services: ['workflow-automation', 'custom-software'],
  body: [
    {
      type: 'p',
      text: '**The best automation plan for 2027 is short: choose one boring, repeated job each month, fix it, check that it worked, then move on.** By December you could have ten small systems running, with two months left for checking, and you will have learned something from each one.',
    },
    {
      type: 'p',
      text: 'Large AI plans fail for a dull reason. They start with the technology, take months, and by the time something is ready nobody remembers which problem it was for.',
    },
    { type: 'photo', photo: photos.checklist, caption: 'One job, one month, one tick.' },
    { type: 'h2', text: 'Find your first job in ten minutes' },
    { type: 'p', text: 'Write down everything your team did yesterday that felt like copying. Then give each job one point for every “yes”:' },
    {
      type: 'list',
      items: [
        'Does it happen every day, or almost every day?',
        'Are the steps the same each time?',
        'Is the information already on a screen somewhere?',
        'Is a mistake easy to notice and easy to fix?',
        'Would nobody miss doing it?',
      ],
    },
    { type: 'p', text: 'Five points is your January job. Three or four can wait. Two or fewer should stay with a person.' },
    {
      type: 'matrix',
      title: 'Where common jobs usually land',
      x: ['Every day', 'Rare'],
      y: ['Needs judgment', 'Same steps every time'],
      quadrant: 'Start here',
      points: [
        { label: 'Reply to new enquiries', x: 12, y: 74, hot: true },
        { label: 'Appointment reminders', x: 24, y: 88, hot: true },
        { label: 'Weekly report', x: 64, y: 84 },
        { label: 'Handling complaints', x: 36, y: 18 },
        { label: 'Hiring decisions', x: 86, y: 10 },
      ],
      note: 'Our own judgment from typical small businesses. Your list may look different.',
    },
    { type: 'h2', text: 'The 12-month plan' },
    {
      type: 'table',
      head: ['Month', 'The boring job', 'Done when'],
      rows: [
        ['January', 'First reply to every new enquiry', 'Nobody waits until tomorrow for a first answer'],
        ['February', 'Reminders for appointments and deliveries', 'No one phones customers from a list'],
        ['March', 'Follow-up on open quotes', 'Every quote gets a second message'],
        ['April', 'Invoices and payment reminders', 'Late payers hear from you without you writing'],
        ['May', 'The weekly report', 'It arrives on Monday and nobody builds it'],
        ['June', 'Stop and check', 'You switched off anything people do not use'],
        ['July', 'Typing data from paper, PDFs and email', 'The same number is never typed twice'],
        ['August', 'Questions your staff ask each other', 'The answer is searchable'],
        ['September', 'Stock alerts', 'You hear about a shortage before a customer does'],
        ['October', 'Common customer questions, before the busy season', 'The bot answers what it knows and passes on the rest'],
        ['November', 'Asking for reviews', 'Every happy customer gets one polite request'],
        ['December', 'Count the hours', 'You know what to fix in 2028'],
      ],
      caption: 'A suggested order. Move your five-point job to January.',
    },
    {
      type: 'p',
      text: 'June matters most. Automations break quietly when a form changes or a password expires. A month spent checking keeps the rest working.',
    },
    { type: 'photo', photo: photos.taskBoard, caption: 'Give each job one owner. A job that belongs to everyone gets fixed by no one.' },
    { type: 'h2', text: 'How to run each month' },
    {
      type: 'steps',
      items: [
        { title: 'Week 1: count', text: 'How often does the job happen, and how many minutes does it take? Use a tally on paper.' },
        { title: 'Week 2: try the tools you have', text: 'Your email, CRM or phone plan may already do it. Check the settings before you buy anything.' },
        { title: 'Week 3: run both ways', text: 'Let the automation work while a person still checks every result.' },
        { title: 'Week 4: decide', text: 'Count again. If it did not save time, switch it off and pick another job.' },
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'An example of the maths',
      text: 'A job that takes 6 minutes and happens 10 times a day uses 1 hour a day. Over 22 working days, that is 22 hours a month. Put your own numbers in before you decide what a fix is worth.',
    },
    { type: 'h2', text: 'What not to automate in 2027' },
    {
      type: 'compare',
      leftIs: 'human',
      title: 'Split the work like this',
      left: { title: 'Keep with a person', items: ['An angry customer', 'Changing a price or giving a refund', 'Hiring, firing and pay', 'Medical, legal or safety questions'] },
      right: { title: 'Give to software', items: ['The first reply', 'Reminders and follow-ups', 'Moving data between tools', 'Collecting numbers for a report'] },
    },
    { type: 'h2', text: 'When you need help' },
    {
      type: 'p',
      text: 'You can do several of these yourself with tools like Zapier or Make. Our [comparison of n8n, Zapier and Make](/blog/n8n-vs-zapier-vs-make-ai-agents) will help you pick. Bring someone in when the job crosses three or more systems, or when a mistake would cost real money.',
    },
    {
      type: 'p',
      text: 'If you cannot choose January’s job, our [free 2027 audit](/offers) will name your top three and the order to do them in.',
    },
  ],
  faq: [
    {
      q: 'What should a small business automate first in 2027?',
      a: 'Start with a job that happens every day, follows the same steps and is easy to check. For many small businesses that is the first reply to a new enquiry or appointment reminders, because both are frequent and a delay costs sales.',
    },
    {
      q: 'How long does it take to automate one business task?',
      a: 'A simple task using tools you already pay for can take an afternoon. A workflow that connects several systems usually takes one to four weeks, including a period where a person checks every result.',
    },
    {
      q: 'Do I need AI to automate my business?',
      a: 'Often not. Reminders, invoices and reports need fixed rules, not AI. AI helps when the input is messy, such as emails, voice messages and scanned documents.',
    },
  ],
};
