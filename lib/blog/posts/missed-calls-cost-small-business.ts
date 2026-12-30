import { photos } from '../photos';
import type { Post } from '../types';

export const post: Post = {
  slug: 'missed-calls-cost-small-business',
  title: 'What do missed calls really cost your business? Work it out in five minutes',
  metaTitle: 'What Missed Calls Cost a Small Business (With Formula)',
  excerpt:
    'You cannot answer the phone with both hands under a sink. A simple formula for what missed calls cost you, what the newer research says, and five fixes from free to automated.',
  category: 'Guides',
  tags: ['Missed calls', 'Small business', 'Voice AI'],
  keywords: [
    'missed calls cost business',
    'missed business calls',
    'how to stop missing business calls',
    'missed call calculator',
    'missed call text back',
    'small business phone answering',
  ],
  date: '2026-12-12',
  cover: photos.plumber,
  takeaways: [
    'Cost of missed calls = missed calls × share that are new customers × share you would win × average job value.',
    'Do not rely on the famous “62% of calls go unanswered” figure: it comes from a 2016 study of 85 businesses.',
    'In a 2026 analysis of 16.7 million missed calls, 69% got no callback within 48 hours. Calling back puts you ahead of most.',
    'Start with the free fixes. Pay for automation only if your own numbers justify it.',
  ],
  services: ['voice', 'workflow-automation'],
  body: [
    {
      type: 'p',
      text: '**To estimate what missed calls cost you, multiply four numbers: calls you miss each week, the share that are new customers, the share of those you would normally win, and your average job value.** The answer can surprise you, because calls tend to be missed exactly when you are busiest.',
    },
    {
      type: 'p',
      text: 'It is nobody’s fault. The plumber is under a sink. The dentist has a patient in the chair. The shop owner is serving the person in front of them, as they should. Meanwhile the phone rings out and the caller tries the next name on the list.',
    },
    { type: 'h2', text: 'The formula, with a worked example' },
    {
      type: 'table',
      head: ['Step', 'Example business', 'Yours'],
      rows: [
        ['Calls per week', '40', '…'],
        ['Calls missed per week', '11', '…'],
        ['× share that are new customers', '40% → 4.4 calls', '…'],
        ['× share you usually win', '30% → 1.3 jobs', '…'],
        ['× average job value', '$300 → about $396 a week', '…'],
        ['× working weeks per year', '50 → about $19,800 a year', '…'],
      ],
      caption: 'An invented example, not a client result. The total is an upper limit: some callers try again or leave a message.',
    },
    {
      type: 'bars',
      title: 'From 40 calls to lost jobs: the example week',
      items: [
        { label: 'Calls received', value: 40 },
        { label: 'Missed', value: 11 },
        { label: 'Missed and new customers', value: 4.4 },
        { label: 'Jobs you would have won', value: 1.3, hot: true },
      ],
      note: 'Example figures from the table above. Just over one lost job a week is easy to miss, and adds up to thousands over a year.',
    },
    {
      type: 'p',
      text: 'Your phone already has the first two numbers. Open the call log, pick last week, and count missed calls during and after working hours. Do it before you believe any statistic, including the ones below.',
    },
    { type: 'h2', text: 'What the research says, and what to ignore' },
    {
      type: 'p',
      text: 'Search for missed-call statistics and you will meet “62% of calls go unanswered” everywhere. It [traces back to a 2016 study of 85 businesses](https://justcall.io/blog/missed-call-statistics.html). Newer, larger datasets exist. They come from companies that sell phone software, so treat them as a guide, not gospel.',
    },
    {
      type: 'bars',
      title: 'Inbound calls that never reached a person, by industry',
      unit: '%',
      items: [
        { label: 'Home services', value: 48, hot: true },
        { label: 'Direct-to-consumer ecommerce', value: 47 },
        { label: 'Healthcare', value: 46 },
        { label: 'All industries', value: 44 },
        { label: 'Business services', value: 44 },
        { label: 'Automotive', value: 42 },
        { label: 'Travel', value: 36 },
      ],
      note: 'Selected industries. Invoca, 2026, 70 million tracked calls, as reported by JustCall. Counts voicemail and menu drop-offs as missed, so it is higher than “nobody picked up”.',
      source: { label: 'JustCall', href: 'https://justcall.io/blog/missed-call-statistics.html' },
    },
    {
      type: 'stats',
      title: 'What happens after a missed call',
      items: [
        { value: '69%', label: 'of missed business calls got no callback within 48 hours (16.7 million missed calls, Quo customers)' },
        { value: '41%', label: 'callback rate in healthcare, the highest industry rate Quo published' },
        { value: '22%', label: 'callback rate in consumer goods' },
      ],
      note: 'Published August 2026, from one phone provider’s own customers.',
      source: { label: 'Quo', href: 'https://www.quo.com/blog/small-business-callback-statistics/' },
    },
    {
      type: 'p',
      text: 'Look at that first number again. If most missed calls are not returned within two days, calling back the same day is already better than much of your competition. It costs nothing.',
    },
    { type: 'photo', photo: photos.shopCounter, caption: 'The customer in front of you should come first. The caller still needs an answer.' },
    { type: 'h2', text: 'Five fixes, cheapest first' },
    {
      type: 'steps',
      items: [
        { title: 'A callback slot (free)', text: 'Two fixed times a day, say 12:30 and 17:00, when one named person returns every missed call. Put it in the calendar.' },
        { title: 'A better voicemail (free)', text: 'Say when you will call back and offer another route: “Text this number with your name and we will reply today.”' },
        { title: 'Missed-call text back (low cost)', text: 'Software sends a message within seconds: “Sorry we missed you. What do you need help with?” Copy one of these [12 missed call texts](/blog/missed-call-text-back-templates), and check the consent rules for business texts in your country first.' },
        { title: 'Online booking (low cost)', text: 'Many callers only want a time slot. Put the booking link in your Google profile, website and voicemail.' },
        { title: 'An AI receptionist or answering service', text: 'Every call is answered, including nights. Worth it when the first four are in place and the formula still shows a real loss.' },
      ],
    },
    { type: 'h2', text: 'Which fix fits you?' },
    {
      type: 'flow',
      title: 'Choose from your own call log',
      nodes: [
        { title: 'Count', text: 'Missed calls last week, split by working hours and after hours.' },
        { title: 'Calculate', text: 'Run the four-number formula.' },
        { title: 'Compare', text: 'Set the yearly loss against the cost of each fix.', hot: true },
      ],
      outcomes: [
        { when: 'Small loss', then: 'Callback slot and a better voicemail. Stop there.' },
        { when: 'Mostly bookings', then: 'Online booking plus missed-call text back.' },
        { when: 'Large loss, many after hours', then: 'Trial an AI receptionist on overflow calls.', hot: true },
      ],
    },
    {
      type: 'p',
      text: 'If you reach the last box, read [how an AI receptionist works](/blog/how-does-an-ai-receptionist-work) first, or our guide for [HVAC, plumbing and other home services](/blog/ai-answering-service-home-services). Send us your four numbers in a [free 48-hour audit](/packages/audit) and we will tell you which fix makes sense, even when it is the free one.',
    },
  ],
  faq: [
    {
      q: 'How do I calculate the cost of missed calls?',
      a: 'Multiply the calls you miss per week by the share that are new customers, the share of those you normally win, and your average job value. For example, 11 missed calls × 40% × 30% × $300 is about $396 a week. Treat it as an upper limit, because some callers try again.',
    },
    {
      q: 'What percentage of business calls go unanswered?',
      a: 'It depends on the definition. Invoca’s 2026 analysis of 70 million tracked calls, as reported by JustCall, classed 44% as missed, counting voicemail and menu drop-offs. The popular 62% figure comes from a 2016 study of only 85 businesses. Your own call log is the best source.',
    },
    {
      q: 'What is missed call text back?',
      a: 'Missed call text back is software that automatically sends a text message to a caller when you do not answer, usually within seconds, so the conversation can continue by message. Check the rules on consent and business texting in your country before switching it on.',
    },
    {
      q: 'How can a small business stop missing calls without hiring?',
      a: 'Set two fixed callback times a day, improve your voicemail message, add online booking and use missed call text back. If you still lose valuable calls, use an answering service or an AI receptionist for overflow and after-hours calls.',
    },
  ],
};
