import { photos } from '../photos';
import type { Post } from '../types';

export const post: Post = {
  slug: 'deepfake-video-call-25-million',
  title: 'Everyone else on the video call was fake. It cost the company $25 million',
  metaTitle: 'Everyone on the Video Call Was Fake. It Cost $25 Million',
  excerpt:
    'A finance employee was suspicious of the email. Then the “CFO” and colleagues joined a video call. How the Arup deepfake scam worked, and a free rule that could stop it at your company.',
  category: 'Lessons',
  tags: ['Deepfakes', 'Security', 'Finance'],
  keywords: ['deepfake video call scam', 'Arup deepfake $25 million', 'deepfake CFO fraud', 'prevent deepfake fraud business', 'payment approval process'],
  date: '2026-12-08',
  cover: photos.videoCall,
  takeaways: [
    'Engineering firm Arup lost about HK$200 million (roughly $25 million) after a video call with a fake CFO and fake colleagues.',
    'The employee was suspicious at first. Seeing familiar faces removed the doubt.',
    'You do not need to detect deepfakes. You need a payment process that does not depend on recognising a face.',
    'One free rule: call back on a number you already had, before any new or unusual payment.',
  ],
  services: ['workflow-automation', 'business-systems'],
  body: [
    {
      type: 'p',
      text: '**The employee did the first thing right: they were suspicious.** A message claiming to come from the company’s UK-based chief financial officer asked for a confidential transaction. It [looked like a phishing email](https://dpo.hku.hk/news/engineering-giant-arup-falls-victim-to-deepfake-scam). Then came a video call, with the CFO and other colleagues on screen, looking and sounding like themselves. The doubt went away. So did about HK$200 million.',
    },
    {
      type: 'p',
      text: 'Hong Kong police said [everyone on that call except the victim was a deepfake](https://incidentdatabase.ai/reports/3630). The company turned out to be Arup, the British engineering firm that worked on the Sydney Opera House. It reported the case to police in January 2024 and confirmed that false voices and images were used, [CFO Dive reported](https://www.cfodive.com/news/scammers-siphon-25m-engineering-firm-arup-deepfake-cfo-ai/716501/).',
    },
    {
      type: 'stats',
      title: 'The Arup case',
      items: [
        { value: '$25M', label: 'lost, approximately (HK$200 million)' },
        { value: '5', label: 'Hong Kong bank accounts received the money' },
        { value: '0', label: 'other real people on the call, according to police' },
      ],
      note: 'The police statement is from press reports collected by the AI Incident Database.',
      source: { label: 'CFO Dive, May 2024', href: 'https://www.cfodive.com/news/scammers-siphon-25m-engineering-firm-arup-deepfake-cfo-ai/716501/' },
    },
    { type: 'h2', text: 'Why a smart person believed it' },
    {
      type: 'flow',
      title: 'How doubt was removed, step by step',
      nodes: [
        { title: 'Authority', text: 'The request comes from the CFO.' },
        { title: 'Secrecy', text: '“Confidential”, so do not ask around.' },
        { title: 'Proof', text: 'Familiar faces on a video call.', hot: true },
        { title: 'Action', text: 'Several transfers are made.' },
      ],
      outcomes: [
        { when: 'What happened', then: 'The fraud was found after checking with head office, when the money had gone.' },
        { when: 'What would have stopped it', then: 'The same check with head office, made before the first transfer.', hot: true },
      ],
    },
    {
      type: 'p',
      text: 'Look at the second step. Secrecy is the part that does the damage, because it cuts the person off from the colleague who would have said “that sounds odd”. Any payment request that asks you not to tell anybody should set off an alarm by itself.',
    },
    { type: 'h2', text: '“We are too small for that”' },
    {
      type: 'p',
      text: 'Nobody will build a fake boardroom to steal from a company of ten. They do not need to. A short voice note that sounds like the boss, sent to the accountant at 5:40 on a Thursday, is far less work. And if you run a small business, there are probably videos of you speaking online.',
    },
    { type: 'h2', text: 'The free rule that works at any size' },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Call back on a number you already had',
      text: 'Before any new payee, changed bank details or urgent transfer, hang up and call the person on a number saved before today. Never use the number, link or meeting in the request. No exceptions for the boss, and the boss must be the one to say so.',
    },
    {
      type: 'table',
      head: ['Situation', 'Rule', 'Cost'],
      rows: [
        ['New supplier or new bank account', 'Call back on a known number', 'Free'],
        ['Payment above your limit', 'Two people approve, in the system, not in chat', 'Free to low'],
        ['“Urgent and confidential”', 'Automatic stop. Tell a second person', 'Free'],
        ['Boss asks by voice note', 'Agree a code word in person', 'Free'],
        ['Many payments every week', 'Approval workflow with limits and a log', 'Software'],
      ],
    },
    { type: 'h2', text: 'What to say to your team this week' },
    {
      type: 'code',
      lang: 'text',
      caption: 'Copy, edit, send',
      code: `Hi everyone,

From today, nobody will ever be in trouble for delaying a payment
to check it. That includes payments I ask for.

1. New bank details or a new payee: call back on a saved number.
2. Anything above [amount]: two people approve.
3. "Urgent" and "confidential" together: stop and tell [name].

If I get annoyed because you called to check, remind me of this
message.

[your name]`,
    },
    {
      type: 'p',
      text: 'The first paragraph does most of the work. These scams work best when an employee is more afraid of the boss than of the fraud.',
    },
    {
      type: 'p',
      text: 'If approvals at your company happen in WhatsApp and memory, we can move them into a simple system with limits, two-person approval and a history. See [AI & Workflow Automation](/packages/automation), or just send the message above. It costs nothing and helps today.',
    },
  ],
  faq: [
    {
      q: 'What happened in the Arup deepfake scam?',
      a: 'An employee in Arup’s Hong Kong office made transfers of about HK$200 million, roughly $25 million, after a video call with a fake CFO and fake colleagues created with AI. Arup notified Hong Kong police in January 2024 and was publicly named in May 2024.',
    },
    {
      q: 'How can a small business prevent deepfake payment fraud?',
      a: 'Call back on a number you saved earlier before paying a new payee or changed bank details, require two people to approve larger payments, treat “urgent and confidential” as a stop sign, and promise staff they will never be punished for checking.',
    },
    {
      q: 'Can you spot a deepfake on a video call?',
      a: 'Not reliably, and the fakes keep improving. Do not build your security on spotting them. Use a process that confirms the request through a separate, known channel so it does not matter how real the face looks.',
    },
  ],
};
