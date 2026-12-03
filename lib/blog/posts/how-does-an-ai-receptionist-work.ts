import { photos } from '../photos';
import type { Post } from '../types';

export const post: Post = {
  slug: 'how-does-an-ai-receptionist-work',
  title: 'How does an AI receptionist work? One phone call, second by second',
  metaTitle: 'How Does an AI Receptionist Work? One Call, Step by Step',
  excerpt:
    'Follow a single booking call through an AI receptionist: what it hears, how it decides, when it hands over to a person, and a 14-day plan for putting one on your own phone line.',
  category: 'Guides',
  tags: ['Voice AI', 'AI receptionist', 'Small business'],
  keywords: [
    'how does an AI receptionist work',
    'how do AI receptionists work',
    'what is an AI receptionist',
    'how does an AI voice receptionist work',
    'implementing AI receptionist',
    'AI receptionist setup',
  ],
  date: '2026-12-11',
  cover: photos.receptionTablet,
  takeaways: [
    'An AI receptionist repeats one loop on every turn of the call: hear, understand, act, speak.',
    'It knows only what you give it: your business information, your calendar and your handover rules.',
    'The read-back (“Tuesday at 3pm, correct?”) is the step that prevents most booking mistakes.',
    'A careful rollout takes about two weeks: prepare, test with your own team, then take overflow calls before taking all of them.',
  ],
  services: ['voice', 'ai-agents'],
  body: [
    {
      type: 'p',
      text: '**An AI receptionist works by turning the caller’s speech into text, using an AI model to decide what the caller needs, carrying out an allowed action such as checking your calendar, and speaking the reply back.** That loop repeats until the call is finished or passed to a person. Your phone number stays the same; calls are simply forwarded to the AI line.',
    },
    {
      type: 'p',
      text: 'That is the textbook answer. It is easier to judge whether one would suit your business by watching a single call, so here is a patient ringing a dental clinic to book a check-up.',
    },
    { type: 'h2', text: 'One booking call, second by second' },
    {
      type: 'timeline',
      title: 'A one-minute booking call',
      unit: 'seconds',
      total: 60,
      ticks: [0, 15, 30, 45, 60],
      rows: [
        { label: 'Greets, says it is an AI', start: 0, end: 5 },
        { label: 'Caller asks for a check-up', start: 5, end: 13 },
        { label: 'Checks the live calendar', start: 13, end: 15, hot: true },
        { label: 'Offers two free times', start: 15, end: 23 },
        { label: 'Caller picks, gives details', start: 23, end: 42 },
        { label: 'Reads everything back', start: 42, end: 52, hot: true },
        { label: 'Books and texts the caller', start: 52, end: 55, hot: true },
        { label: 'Says goodbye', start: 55, end: 60 },
      ],
      note: 'Illustrative call. Real calls vary with the caller and the booking system. Red marks the moments where the system is connected to your tools or protecting you from a mistake.',
    },
    {
      type: 'p',
      text: 'Most of the minute is ordinary conversation. The value sits in three short moments: checking the real calendar, reading the details back, and writing the booking into your system. An AI that does not do those three is an expensive voicemail.',
    },
    { type: 'h2', text: 'What happens between two sentences' },
    {
      type: 'flow',
      title: 'The loop that runs on every turn of the call',
      nodes: [
        { title: 'Hear', text: 'Speech recognition turns the caller’s words into text.' },
        { title: 'Understand', text: 'The AI model works out the request from the whole call so far.' },
        { title: 'Act', text: 'It uses a permitted tool: calendar, customer record, transfer.', hot: true },
        { title: 'Speak', text: 'A natural voice says the reply and listens for interruptions.' },
      ],
      outcomes: [
        { when: 'Routine request', then: 'Handled on the call, with a text confirmation.' },
        { when: 'Not sure', then: 'Asks one clarifying question, then takes a message.' },
        { when: 'Urgent or upset', then: 'Transfers to a person with a short summary.', hot: true },
      ],
    },
    {
      type: 'p',
      text: 'All of this has to finish quickly, because silence on the phone feels like a dropped line. We wrote a separate guide on [where voice agents lose time and how to fix it](/blog/voice-ai-agent-latency).',
    },
    { type: 'h2', text: 'What does it know about your business?' },
    {
      type: 'p',
      text: 'Only what you give it. A general AI model has no idea that you close early on Thursdays. Before launch, someone has to write down the things your front desk carries in their head:',
    },
    {
      type: 'list',
      items: [
        'Opening hours, holidays, address and parking.',
        'Services, how long each one takes and which staff can do it.',
        'Prices you are happy to quote by phone, and the ones you are not.',
        'The twenty questions callers ask most.',
        'Who gets which kind of call, and what to do when that person does not pick up.',
      ],
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'This list is useful even if you never buy anything',
      text: 'Writing it down usually reveals two staff members giving different answers to the same question. Fix that first and your human reception gets better this week.',
    },
    { type: 'h2', text: 'Implementing an AI receptionist: a 14-day plan' },
    {
      type: 'timeline',
      title: 'From first notes to live calls',
      unit: 'days',
      total: 14,
      ticks: [0, 2, 4, 6, 8, 10, 12, 14],
      rows: [
        { label: 'Write business info and rules', start: 0, end: 3 },
        { label: 'Connect calendar and phone', start: 2, end: 6 },
        { label: 'Your team makes test calls', start: 5, end: 9, hot: true },
        { label: 'Live after hours only', start: 9, end: 12 },
        { label: 'Live for missed calls too', start: 12, end: 14 },
      ],
      note: 'A typical plan for one location with one online calendar. Several branches, older booking software or call-recording rules can make it longer.',
    },
    {
      type: 'p',
      text: 'Do not shorten the test days. Ask your team to call as the difficult customer: the mumbler, the one in a noisy car, the one who changes their mind twice. Our guide to [testing a voice AI agent](/blog/testing-voice-ai-agents) has the full list.',
    },
    { type: 'h2', text: 'Is it right for your phone line?' },
    {
      type: 'compare',
      title: 'A quick honest check',
      left: {
        title: 'Probably not yet',
        items: ['You get a handful of calls a week', 'Most calls need expert judgement or comfort', 'Bookings live in a paper diary', 'Nobody has time to review the first calls'],
      },
      right: {
        title: 'Probably worth a trial',
        items: ['Calls go unanswered when you are busy or closed', 'Most callers want to book, move or ask something simple', 'You use an online calendar or booking system', 'Someone can read transcripts for the first two weeks'],
      },
    },
    {
      type: 'p',
      text: 'For what it handles well and where it struggles, read [AI receptionist for small business](/blog/ai-receptionist-small-business). To find out what unanswered calls cost you today, use [our missed-call calculation](/blog/missed-calls-cost-small-business). And if you want someone to look at your call flow, the [48-hour AI business audit](/packages/audit) is free, and we will say so if you do not need an AI.',
    },
  ],
  faq: [
    {
      q: 'How does an AI receptionist work?',
      a: 'An AI receptionist answers a forwarded phone call, turns the caller’s speech into text, uses an AI model to understand the request, carries out an allowed action such as checking a calendar, and speaks the reply. It repeats this loop until the call is resolved or transferred to a person.',
    },
    {
      q: 'Do I need to change my phone number to use an AI receptionist?',
      a: 'Usually not. You keep your existing number and set call forwarding to the AI line, either for every call, only when nobody answers, or only outside business hours. You can switch forwarding off at any time.',
    },
    {
      q: 'How long does it take to set up an AI receptionist?',
      a: 'A simple setup for one location with an online calendar can be ready in about two weeks, including testing. Several locations, older booking software and special call-handling rules add time. Off-the-shelf products can be faster but offer less control.',
    },
    {
      q: 'What happens when the AI receptionist does not understand the caller?',
      a: 'A well-built one asks a single clarifying question. If it is still unsure, it transfers the call or takes a message with the caller’s name, number and reason. It should never guess at an appointment time, price or medical or legal question.',
    },
  ],
};
