import { photos } from '../photos';
import type { Post } from '../types';

// Legal facts checked 2026-12-29: 18 U.S.C. 2511, Texas Penal Code 16.02, Fla. Stat. 934.03, Cal. Penal Code 632.7, recordinglaw.com matrix, RCFP guide.
export const post: Post = {
  slug: 'ai-receptionist-call-recording-laws',
  title: 'Your AI receptionist records every call. In 12 states, silence about it is a problem',
  metaTitle: 'Can AI Record Your Calls? Rules by State',
  excerpt:
    'Texas needs one person’s consent to record a call. California and Florida need everyone’s. See the rules by state and copy one greeting that covers you.',
  category: 'Guides',
  tags: ['Voice AI', 'Small business', 'Compliance'],
  keywords: [
    'AI receptionist legal',
    'call recording laws by state',
    'two-party consent states',
    'can AI record phone calls',
    'do you have to disclose AI on phone calls',
    'Texas call recording law',
    'California call recording law business',
    'AI call disclosure',
  ],
  date: '2026-12-30',
  cover: photos.thumbCallRecording,
  takeaways: [
    'Using an AI to answer your business phone is legal in the US. Recording the call without telling people is where trouble starts.',
    'Federal law and most states, including Texas, need one person’s consent. About 12 states expect everyone on a phone call to agree.',
    'You often cannot tell which state a caller is in, so use the strict rule for every call.',
    'One ten-second greeting can cover both points: this is an AI, and this call is recorded.',
  ],
  services: ['voice', 'ai-agents'],
  body: [
    {
      type: 'p',
      text: '**Yes, an AI receptionist can legally answer and record business calls in the US, as long as you follow the recording consent rules.** Federal law and most states need the consent of one person on the call. About 12 states, including California, Florida and Pennsylvania, expect everyone on a phone call to agree. The simple fix is to tell every caller at the start.',
    },
    {
      type: 'p',
      text: 'This matters more with AI than with a person at the desk. Most AI receptionists keep a recording, a transcript or both, on every call, by default. Many owners switch one on without noticing that.',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'This is a guide, not legal advice',
      text: 'We build voice systems; we are not lawyers. State laws have exceptions and they change. Have an attorney in your state approve your greeting before you go live.',
    },
    { type: 'h2', text: 'Which states need everyone’s consent to record a call?' },
    {
      type: 'table',
      head: ['State', 'Rule for phone calls'],
      rows: [
        ['California', 'Everyone must consent. [Penal Code 632.7](https://california.public.law/codes/penal_code_section_632.7) covers calls involving a cell phone'],
        ['Connecticut', 'Everyone, for phone calls. Enforced through civil lawsuits'],
        ['Delaware', 'Two laws conflict. Treat it as everyone'],
        ['Florida', '[Everyone must give prior consent](https://www.flsenate.gov/Laws/Statutes/2025/934.03)'],
        ['Illinois', 'Everyone, for private conversations'],
        ['Maryland', 'Everyone'],
        ['Massachusetts', 'Everyone. Secret recording is the issue'],
        ['Montana', 'Everyone must know about the recording'],
        ['Nevada', 'Everyone, for phone calls'],
        ['New Hampshire', 'Everyone'],
        ['Pennsylvania', 'Everyone'],
        ['Washington', 'Everyone, for private conversations'],
      ],
      caption: 'Based on the 2026 state matrix at RecordingLaw.com. Oregon is not listed because its stricter rule covers in-person and video conversations, not ordinary phone calls. Lists differ slightly between sources.',
    },
    {
      type: 'p',
      text: 'These are often called “two-party consent states”, but the rule covers everyone on the line, even if five people join. Every other state, plus DC, follows the one-person rule. You can check your own state in [the full 50-state table](https://recordinglaw.com/united-states-recording-laws/) or in the [Reporters Committee guide](https://www.rcfp.org/introduction-to-reporters-recording-guide/).',
    },
    {
      type: 'stats',
      title: 'Phone call recording rules at a glance',
      items: [
        { value: '1', label: 'person’s consent is enough under federal law and in most states' },
        { value: '12', label: 'states where you should have everyone’s consent on a phone call' },
        { value: '1', label: 'short greeting that works for callers from any state' },
      ],
      note: 'Counts depend on how a source treats states with split or conflicting laws.',
      source: { label: 'RecordingLaw.com', href: 'https://recordinglaw.com/united-states-recording-laws/' },
    },
    { type: 'photo', photo: photos.mobileCall, caption: 'A caller with a Texas number may be standing in California.' },
    { type: 'h2', text: 'Can a business record calls in Texas?' },
    {
      type: 'p',
      text: 'Yes. Texas is a one-party state: [Penal Code 16.02](https://texas.public.law/statutes/tex._penal_code_section_16.02) allows recording when you are part of the call or when one person on it has agreed. A Houston plumber talking to a Houston homeowner has a simple situation.',
    },
    {
      type: 'p',
      text: 'It gets less simple when that homeowner is calling about a rental house while on vacation in Florida. No fixed rule settles which state’s law wins. In a well-known case, Kearney v. Salomon Smith Barney, California’s top court applied California’s strict rule to calls recorded in Georgia. So the careful choice is to treat every call as if everyone must agree.',
    },
    { type: 'h2', text: 'Do you have to tell callers they are talking to an AI?' },
    {
      type: 'p',
      text: 'There is no single federal rule for calls your customers make to you. The states differ, and these are the ones that come up most:',
    },
    {
      type: 'table',
      head: ['State', 'What to know'],
      rows: [
        ['Maine', 'Its [AI chatbot law](https://codes.findlaw.com/me/title-10-commerce-and-trade/me-rev-st-tit-10-sect-1500-dd/) includes spoken conversations. You need clear notice where a reasonable customer could think they are dealing with a human'],
        ['Utah', 'You must answer truthfully when someone clearly asks if they are talking to AI. [Telling people from the start](https://le.utah.gov/xcode/Title13/Chapter77/C13-77-S104_2025050720250507.html) gives you added protection'],
        ['Texas', 'The [2026 AI law](https://www.nortonrosefulbright.com/en/insights/publications/2025/12/the-texas-responsible-ai-governance-act) puts its disclosure duty mainly on government agencies and health care. If you run a clinic, ask your attorney'],
        ['California', 'Has rules for online bots and for automated outbound calls. Ask before your AI calls customers, not only when it answers'],
      ],
      caption: 'A summary for owners, checked in December 2026. Not a complete list.',
    },
    {
      type: 'p',
      text: 'Our advice is the same in all 50 states: say it in the first sentence. A caller who finds out halfway through feels tricked, and no law is needed to make that bad for business.',
    },
    { type: 'h2', text: 'Copy this greeting' },
    {
      type: 'quote',
      text: 'Thanks for calling [business name]. I’m an AI assistant, and this call is recorded so we can help you. How can I help today?',
    },
    {
      type: 'p',
      text: 'It takes about ten seconds to say. The order matters: name, AI, recording, then the question. The caller hears everything before giving any details, and can hang up or ask for a person.',
    },
    {
      type: 'table',
      head: ['Situation', 'Words to use'],
      rows: [
        ['The caller does not want to be recorded', '“No problem. I’ll have someone call you back. What number is best?” Then end the recorded call'],
        ['The caller asks “Are you a real person?”', '“No, I’m an AI assistant for [business name]. I can book a visit, take a message or get you a person.”'],
        ['The call moves to your staff', '“I’m connecting you now. This call is still being recorded.” Only if it is'],
        ['Spanish-speaking callers', 'Give the same notice in Spanish. A notice nobody understands does not help you'],
      ],
    },
    { type: 'photo', photo: photos.officeCaller, caption: 'Callers forgive an AI quickly. They do not forgive being fooled.' },
    { type: 'h2', text: 'Six checks before you go live' },
    {
      type: 'list',
      ordered: true,
      items: [
        '**Find the recording switch.** Ask your vendor whether calls are recorded, transcribed or both, and whether you can turn it off.',
        '**Listen to the greeting on a real call.** Make sure the notice plays before any question, and on every phone number you own.',
        '**Set a deletion date.** Keep recordings only as long as you need them. Ninety days is enough for many small businesses, unless your industry has its own rule.',
        '**Ask what the vendor does with your calls.** Get it in writing whether recordings are used to train their AI.',
        '**Keep card numbers out.** Send a payment link instead of letting a caller read out a card.',
        '**Have a no-recording route.** One person or one voicemail box for callers who say no.',
      ],
    },
    {
      type: 'p',
      text: 'Need no recording at all? You can run an AI receptionist that saves only a written message, the way a person would take notes. A transcript may still count as recording in some states, so ask about that too.',
    },
    {
      type: 'p',
      text: 'We set up [AI voice agents](/services/voice) with the notice built into the first line. If you are still comparing options, see [what an AI receptionist costs](/blog/ai-receptionist-cost) and [how one handles a call, second by second](/blog/how-does-an-ai-receptionist-work).',
    },
  ],
  faq: [
    {
      q: 'Is it legal to use an AI receptionist in the US?',
      a: 'Yes. Businesses can use AI to answer calls from customers. The rules to watch are call recording consent, which varies by state, and AI disclosure laws in states such as Maine and Utah. Telling callers at the start that they are speaking with an AI and being recorded is the safest approach.',
    },
    {
      q: 'Which states require two-party consent for phone calls?',
      a: 'For phone calls, plan on needing everyone’s consent in California, Connecticut, Delaware, Florida, Illinois, Maryland, Massachusetts, Montana, Nevada, New Hampshire, Pennsylvania and Washington. Lists vary slightly because some state laws are split or conflicting.',
    },
    {
      q: 'Is Texas a one-party consent state?',
      a: 'Yes. Texas allows a call to be recorded when one person on the call consents, and that person can be you. If the other person is in a state such as California or Florida, the stricter rule may apply, so it is safer to tell every caller.',
    },
    {
      q: 'What should an AI receptionist say about recording?',
      a: 'A short notice at the start works well: “Thanks for calling [business name]. I’m an AI assistant, and this call is recorded so we can help you. How can I help today?” Ask an attorney in your state to approve your final wording.',
    },
  ],
};
