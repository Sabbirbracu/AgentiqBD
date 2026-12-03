import { photos } from '../photos';
import type { Post } from '../types';

export const post: Post = {
  slug: 'call-your-own-business-tonight',
  title: 'Call your own business at 9pm tonight. What happens next may hurt',
  metaTitle: 'Call Your Own Business at 9pm Tonight. It May Hurt',
  excerpt:
    'Five free tests that show what your customers really experience when you are not looking: the call, the form, the message, the search and the booking. Takes 15 minutes.',
  category: 'Guides',
  tags: ['Small business', 'Customer experience', 'Missed calls'],
  keywords: ['mystery shop your own business', 'test your own customer service', 'why am I losing customers', 'after hours calls small business', 'customer experience checklist'],
  date: '2026-12-10',
  cover: photos.nightPhone,
  takeaways: [
    'Test your own business as a stranger: call, fill in the form, send a message, search for yourself and try to book.',
    'In a CallRail survey of 1,000 US consumers, 78% said they had abandoned a business after an unanswered call.',
    'Score each test from 0 to 2. A total below 6 means customers are probably slipping away.',
    'Most fixes are free: a better voicemail, an auto-reply with a time, corrected opening hours.',
  ],
  services: ['voice', 'workflow-automation', 'chatbots'],
  body: [
    {
      type: 'p',
      text: '**Tonight at 9pm, borrow a phone your business does not know and call your own number.** Do not warn anyone. Let it ring. Whatever you hear is what your next customer hears after work, which is when many people finally have time to call.',
    },
    {
      type: 'p',
      text: 'You know your business from the inside, where everyone is trying hard. Your customers know it from the outside, where nobody picks up. The gap between the two is often the cheapest growth available to you.',
    },
    {
      type: 'stats',
      title: 'What an unanswered call can do',
      items: [
        { value: '78%', label: 'of consumers say they have abandoned a business after an unanswered call' },
        { value: '42%', label: 'say they leave a voicemail' },
        { value: '21%', label: 'say they call another business immediately' },
      ],
      note: 'Survey of 1,000 US consumers. CallRail sells call software, so it has an interest in the answer. Your own test tells you more.',
      source: { label: 'CallRail, September 2025', href: 'https://www.callrail.com/blog/missed-calls-cost-businesses-more-than-ever' },
    },
    { type: 'h2', text: 'The 15-minute test' },
    {
      type: 'timeline',
      title: 'Five tests, starting at 9pm',
      unit: 'minutes after 9pm',
      total: 15,
      ticks: [0, 3, 6, 9, 12, 15],
      rows: [
        { label: '1. Call the number', start: 0, end: 3, hot: true },
        { label: '2. Fill in your web form', start: 3, end: 6 },
        { label: '3. Message your page', start: 6, end: 8 },
        { label: '4. Google yourself', start: 8, end: 12 },
        { label: '5. Try to book or buy', start: 12, end: 15 },
      ],
      note: 'Use a different phone and email address, so nobody recognises you.',
    },
    { type: 'h2', text: 'Score yourself honestly' },
    {
      type: 'table',
      head: ['Test', '0 points', '1 point', '2 points'],
      rows: [
        ['Call', 'Rings out, or the mailbox is full', 'Voicemail with no promise', 'Answered, or a message saying when you will call back'],
        ['Form', 'Nothing arrives', '“Thank you for your submission”', 'Instant reply that says what happens next and when'],
        ['Message', 'No reply by noon tomorrow', 'Reply in the morning', 'Useful auto-reply now, a person in the morning'],
        ['Search', 'Wrong hours or an old number', 'Correct, but no photos or replies to reviews', 'Correct, recent and answered'],
        ['Book or buy', 'Not possible online', 'Possible after several messages', 'Done in two minutes'],
      ],
    },
    {
      type: 'flow',
      title: 'What your total means',
      nodes: [
        { title: 'Test', text: 'Run all five tonight.' },
        { title: 'Wait', text: 'Check replies at noon tomorrow.' },
        { title: 'Add up', text: 'Maximum 10 points.', hot: true },
      ],
      outcomes: [
        { when: '0 to 5', then: 'You are probably losing customers every week. Start with the call and the form.', hot: true },
        { when: '6 to 8', then: 'Solid. Fix the lowest score this month.' },
        { when: '9 to 10', then: 'Excellent. Repeat it every three months.' },
      ],
      note: 'Our own simple scale, made for a quick check.',
    },
    { type: 'h2', text: 'Fix the worst one tomorrow, for free' },
    {
      type: 'list',
      items: [
        '**Call:** record a new voicemail. “We are closed now. Leave your name and we will call you back before 11am tomorrow.” Then do it.',
        '**Form:** send yourself a test every Monday. Broken forms are silent, which is what makes them expensive.',
        '**Message:** set an away message with a real time, not “we will get back to you soon”.',
        '**Search:** correct your hours and phone number in your Google Business Profile.',
        '**Book:** put one booking or order link everywhere: page, profile, voicemail, email signature.',
      ],
    },
    { type: 'h3', text: 'A voicemail script to copy' },
    {
      type: 'code',
      lang: 'text',
      caption: 'About 15 seconds when read aloud',
      code: `Hello, you have reached [business name].
We are closed right now, but we do not want to miss you.

Leave your name, number and what you need,
and [first name] will call you before 11 tomorrow morning.

To book straight away, visit [short link].
Thank you for calling.`,
    },
    { type: 'h2', text: 'If the calls keep coming after hours' },
    {
      type: 'p',
      text: 'A voicemail promise is enough for many businesses. If you miss many calls every week and most of them are bookings or simple questions, an AI receptionist can answer at 9pm, book the slot and pass urgent calls on. Read [what it can and cannot handle](/blog/ai-receptionist-small-business) before you spend anything.',
    },
    {
      type: 'p',
      text: 'Did the test hurt? Send us your five scores through the [free 48-hour audit](/packages/audit). You will get your top three fixes in order, including the ones you can do without us.',
    },
  ],
  faq: [
    {
      q: 'How do I test my own customer service?',
      a: 'Act like a stranger. After closing time, call your number from an unknown phone, fill in your website form, message your page, search for your business on Google and try to book or buy. Score each from 0 to 2 and fix the lowest score first.',
    },
    {
      q: 'What should a business voicemail say after hours?',
      a: 'Say the business name, that you are closed, exactly when you will call back, what to leave in the message and a link for booking straight away. A specific promise such as “before 11 tomorrow morning” is better than “as soon as possible”.',
    },
    {
      q: 'Why am I losing customers without knowing it?',
      a: 'Many losses are silent: unanswered calls, a broken contact form, wrong opening hours on Google, or a message answered two days late. The customer does not complain; they choose someone else. Testing your own business as a stranger makes these gaps visible.',
    },
  ],
};
