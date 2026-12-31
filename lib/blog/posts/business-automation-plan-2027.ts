import { photos } from '../photos';
import type { Post } from '../types';

// Rewritten 2026-12-31 around two true stories. Facts checked at the source:
// Koike: Google Cloud blog, 31 Aug 2016 (8 hours, 9 classes, 7,000 photos, 95% in tests, 70% in real use).
// Lyons and LEO: Red Gate (30,000 staff, 1,670 payslips), Centre for Computing History (30 Nov 1951, three days),
// BCS (Christmas Eve 1953, 8 minutes to 1.5 seconds, clerks' space), The Register (teashop orders 1954, Ford 1956).
// Abandoned AI projects: S&P Global Market Intelligence, reported by CIO Dive.
export const post: Post = {
  slug: 'business-automation-plan-2027',
  title: 'Forget the big AI plan for 2027. Fix one boring job a month instead',
  metaTitle: 'Business Automation Plan 2027, by Month',
  excerpt:
    'A farmer’s son, a cake company from 1951 and a month-by-month business automation plan for 2027. True stories, real numbers, one small job at a time.',
  category: 'Strategy',
  tags: ['Automation', 'Small business', 'Planning'],
  keywords: [
    'business automation plan 2027',
    'small business automation checklist',
    'what to automate first',
    'AI plan for small business 2027',
    'workflow automation roadmap',
    'business automation examples',
  ],
  date: '2026-12-31',
  cover: photos.thumbAutomationPlan,
  takeaways: [
    'Find the one job that wears somebody out, fix it this month, then choose the next one.',
    'A farmer’s son in Japan did this for his mother, who sorted cucumbers for up to eight hours a day.',
    'The first office computer started small too. In 1951 it worked out the cost of bread and cakes.',
    'In 2025, 42% of companies in one survey dropped most of their AI projects before anyone used them.',
  ],
  services: ['workflow-automation', 'custom-software'],
  body: [
    {
      type: 'p',
      text: 'On a small farm in Japan, a mother sorted cucumbers by hand. In the busiest weeks she did it for up to eight hours a day. Is this one straight? Is it thick enough? Are the prickles still fresh? There were nine grades, and she sorted them all herself.',
    },
    {
      type: 'p',
      text: 'Her son, Makoto Koike, used to design electronics for the car industry. When he came home to help, he was amazed by how much work it was. It takes months to learn, and he had only just learned to do it well himself.',
    },
    {
      type: 'p',
      text: 'He could have made a big plan to modernise the whole farm. He picked his mother’s job instead.',
    },
    {
      type: 'p',
      text: '**That is our whole automation plan for 2027: find the one job that is wearing somebody out, fix it this month, then choose the next one.** You don’t need a strategy document. You need to notice who is tired.',
    },
    { type: 'photo', photo: photos.pricklyCucumbers, caption: 'On the Koike farm, fresh prickles are a sign of a top-grade cucumber.' },
    { type: 'h2', text: 'What happened to the cucumbers' },
    {
      type: 'p',
      text: 'Makoto had never built anything with AI before. He spent about three months taking photos of cucumbers his mother had already sorted, 7,000 of them, so a computer could learn from her choices. Then he built a small machine with a camera to do the sorting.',
    },
    {
      type: 'p',
      text: 'In tests, it was right more than 95% of the time. On the real farm, that fell to about 70%. The camera could see shape and length. It could not see colour, scratches or prickles, the things his mother noticed without thinking.',
    },
    {
      type: 'stats',
      title: 'One job on one family farm',
      items: [
        { value: '8 hours', label: 'a day of sorting in the busiest weeks' },
        { value: '7,000', label: 'photos to teach the machine' },
        { value: '95%', label: 'correct in tests' },
        { value: '70%', label: 'correct in real life' },
      ],
      source: { label: 'Google Cloud, August 2016', href: 'https://cloud.google.com/blog/products/ai-machine-learning/how-a-japanese-cucumber-farmer-is-using-deep-learning-and-tensorflow' },
    },
    {
      type: 'p',
      text: 'We love this story because it is not perfect. Seventy percent means about three cucumbers in ten still needed his mother’s eye. But he had chosen one job, so he knew exactly what was wrong and what to try next. If he had tried to change the whole farm at once, he might never have found out.',
    },
    {
      type: 'quote',
      text: 'Farmers want to focus and spend their time on growing delicious vegetables.',
      cite: 'Makoto Koike, on why he wanted to automate the sorting',
    },
    { type: 'p', text: 'Change “farmers” to whatever you are. A dentist, a shop owner, a teacher. You did not start your business to copy numbers from one screen to another.' },
    { type: 'h2', text: 'A cake company worked this out in 1951' },
    {
      type: 'p',
      text: 'J. Lyons & Co. ran Britain’s favourite tea shops. It had 30,000 staff and served [150 million meals a year](https://www.red-gate.com/simple-talk/?p=394). Every order meant a hand-written bill, and every bill ended up on somebody’s desk.',
    },
    {
      type: 'p',
      text: 'So Lyons did something wild. A company that sold Swiss rolls built its own computer. They called it LEO, and it took up more than 5,000 square feet.',
    },
    {
      type: 'p',
      text: 'What would you do first with one of the few computers in the world? Lyons gave it one dull weekly job: work out what the bread, cakes and pies had cost to make. The first full run ended on 30 November 1951. [It took three days](https://www.computinghistory.org.uk/det/68910/Early-LEO-I-Programs/).',
    },
    { type: 'photo', photo: photos.vintageTea, caption: 'The first job ever given to an office computer was counting the cost of cakes. (A modern photo, not a Lyons tea shop.)' },
    { type: 'p', text: 'Then came the next job, and the next. Look at the years:' },
    {
      type: 'table',
      head: ['Year', 'The job they gave it'],
      rows: [
        ['1951', 'The weekly cost of bread, cakes and pies'],
        ['1953', 'Pay for 1,670 bakery staff'],
        ['1954', 'Daily orders from more than 200 tea shops'],
        ['1956', 'Pay for another company, Ford UK'],
      ],
      caption: 'Sources: Red Gate and The Register.',
    },
    {
      type: 'p',
      text: 'The payroll job is the one that gets us. Before LEO, an experienced clerk needed eight minutes to work out one person’s pay. Then the next name. Then the next. LEO did each one in a second and a half.',
    },
    {
      type: 'bars',
      title: 'Seconds to work out one person’s pay',
      unit: ' sec',
      items: [
        { label: 'A clerk, before 1953', value: 480 },
        { label: 'LEO, Christmas Eve 1953', value: 1.5, hot: true },
      ],
      source: { label: 'BCS, From baking to business computing', href: 'https://www.bcs.org/articles-opinion-and-research/from-baking-to-business-computing/' },
    },
    {
      type: 'p',
      text: 'There is a quieter part of this story. The next LEO was put in rooms the clerks used to work in. So if a job is about to change, tell the person who does it first, before you buy anything. Ask what they would rather do with the time. They also know every strange exception that will break your new system.',
    },
    { type: 'h2', text: 'Why the big plans break' },
    {
      type: 'p',
      text: 'Now jump to today. S&P Global asked more than 1,000 people at companies in North America and Europe about their AI projects. In 2024, 17% of the companies had given up on most of them before they were ever used. A year later it was 42%.',
    },
    {
      type: 'bars',
      title: 'Companies that dropped most of their AI projects',
      unit: '%',
      items: [
        { label: '2024', value: 17 },
        { label: '2025', value: 42, hot: true },
      ],
      note: 'Dropped before the projects went into real use. The companies named cost, data privacy and security risks as the main problems.',
      source: { label: 'S&P Global Market Intelligence, via CIO Dive', href: 'https://www.ciodive.com/news/ai-project-fail-data-SPGlobal/742590/' },
    },
    {
      type: 'p',
      text: 'Think about the people inside that number. They sat through the meetings. They learned the new tool. Then it disappeared. Next time somebody says “we have an exciting new system”, how many of them will believe it?',
    },
    { type: 'p', text: 'A small fix does the opposite. Somebody goes home on time, and the next morning they ask what you can fix next.' },
    { type: 'h2', text: 'How to find your own cucumbers' },
    { type: 'p', text: 'On Monday, ask everyone who works with you one question: **which job do you do with a sigh?** Ask yourself too. Then look at the answers and check three things:' },
    {
      type: 'list',
      items: [
        '**It comes back all the time.** A job you do every day is worth fixing. A job you do twice a year is not.',
        '**You could explain it to a new person in five minutes.** If you keep saying “well, it depends”, leave it with a human for now.',
        '**You would notice a mistake quickly.** A wrong reminder is a small embarrassment. A wrong salary is a very bad Friday.',
      ],
    },
    { type: 'p', text: 'If two jobs pass, choose the one that makes somebody the most tired. That is January.' },
    { type: 'photo', photo: photos.tiredAtComputer, caption: 'The best place to start is usually a person, not a process.' },
    { type: 'h2', text: 'Your 2027, one job at a time' },
    { type: 'p', text: 'Here is the order we would try in a small business. Move things around as you like. The last column matters most, because that is how you will know it worked.' },
    {
      type: 'table',
      head: ['Month', 'The boring job', 'How you know it worked'],
      rows: [
        ['January', 'The first reply to a new enquiry', 'You stop checking your phone at dinner'],
        ['February', 'Appointment and delivery reminders', 'Nobody spends the morning calling a list'],
        ['March', 'Following up on quotes', 'You stop saying “I forgot to call them back”'],
        ['April', 'Invoices and payment reminders', 'Asking for your own money feels less awkward'],
        ['May', 'The weekly report', 'It is waiting for you on Monday'],
        ['June', 'Nothing new. Check the first five', 'You switched off what nobody uses'],
        ['July', 'Typing from paper, PDFs and email', 'Nobody types the same number twice'],
        ['August', 'Questions your team keeps asking', 'New people find answers without feeling silly'],
        ['September', 'Low stock warnings', 'You hear about it before a customer does'],
        ['October', 'Common customer questions', 'Your team handles the hard ones with more patience'],
        ['November', 'Asking happy customers for a review', 'You stop feeling shy about asking'],
        ['December', 'Look back together', 'You can name the hours you got back'],
      ],
    },
    { type: 'p', text: 'Please don’t skip June. These things break quietly. Somebody changes a form or a password, and the reminders stop. Nobody notices until a patient, a parent or a customer does.' },
    { type: 'h2', text: 'One month, four weeks' },
    {
      type: 'steps',
      items: [
        { title: 'Week 1: watch', text: 'Sit next to the person who does the job. Count how often it happens and how long it takes. A pen and paper is enough.' },
        { title: 'Week 2: use what you already pay for', text: 'Your email, phone plan or booking app may already do this. Look in the settings before you buy anything.' },
        { title: 'Week 3: run both', text: 'Let the new way work, and let the person check every result. Remember the cucumbers: 95% in tests, 70% on the farm.' },
        { title: 'Week 4: ask them', text: '“Is your day better?” If the honest answer is no, switch it off. You lost a month, not a year.' },
      ],
    },
    { type: 'h2', text: 'Some jobs should stay yours' },
    {
      type: 'p',
      text: 'A regular customer cancels because there has been a death in the family. A parent calls, close to tears, about a fee they cannot pay this month. Please don’t let a bot answer that. Software can do the copying, the counting and the reminding. The point of all this is to have time for that phone call.',
    },
    { type: 'p', text: 'The same goes for changing a price, giving a refund, hiring someone, and anything medical or legal. A person decides those.' },
    { type: 'h2', text: 'Before you close this page' },
    { type: 'p', text: 'Think of one job and one tired person. Write both down. You now have a better plan for 2027 than a fifty-page document.' },
    {
      type: 'p',
      text: 'You may be able to fix it yourself with a tool like Zapier or Make, and our [plain comparison](/blog/n8n-vs-zapier-vs-make-ai-agents) will help you choose. If you would like a second opinion first, tell us about the job in our [free 2027 audit](/offers). If it turns out you don’t need us, we will say so.',
    },
  ],
  faq: [
    {
      q: 'What should a small business automate first in 2027?',
      a: 'Start with a job that comes back every day, follows the same steps and is easy to check. For many small businesses that is the first reply to a new enquiry or appointment reminders. If two jobs qualify, choose the one that tires somebody out the most.',
    },
    {
      q: 'What was the first routine business job done by a computer?',
      a: 'It was bakery valuations at J. Lyons & Co., a British tea shop and cake company. In November 1951 its LEO computer worked out what the company’s bread, cakes and pies had cost. Payroll followed in 1953.',
    },
    {
      q: 'How long does it take to automate one business task?',
      a: 'A simple task in a tool you already pay for can take an afternoon. A job that connects several systems usually takes one to four weeks, including time for a person to check every result.',
    },
    {
      q: 'Do I need AI to automate my business?',
      a: 'Often not. Reminders, invoices and reports need fixed rules, not AI. AI helps when the input is messy, such as emails, voice messages and scanned documents.',
    },
  ],
};
