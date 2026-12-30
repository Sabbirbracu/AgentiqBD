import { photos } from '../photos';
import type { Post } from '../types';

export const post: Post = {
  slug: 'missed-call-text-back-templates',
  title: 'You missed the call. You have about a minute: 12 texts that win the customer back',
  metaTitle: 'Missed Call Text Back: 12 Messages to Copy',
  excerpt:
    '12 missed call text back templates for plumbers, HVAC, salons, clinics and law firms, plus the US texting rules to know before you switch it on.',
  category: 'Guides',
  tags: ['Missed calls', 'Small business', 'Automation'],
  keywords: [
    'missed call text back',
    'missed call text back template',
    'missed call text message examples',
    'missed call auto text',
    'sorry we missed your call text',
    'missed call text back for contractors',
    'A2P 10DLC small business',
  ],
  date: '2027-01-01',
  cover: photos.thumbMissedCallText,
  takeaways: [
    'A good missed call text says who you are, says sorry once and asks one easy question.',
    'Keep it to one message. Do not add an offer: that can turn a helpful reply into marketing, which has stricter rules.',
    'US carriers expect businesses to register before sending automated texts from a local number.',
    'Somebody has to answer the reply. An auto text followed by silence is worse than no text.',
  ],
  services: ['workflow-automation', 'voice'],
  body: [
    {
      type: 'p',
      text: '**A missed call text back is an automatic text sent to someone the moment you miss their call. The best ones do three things: name your business, apologize once and ask one question that is easy to answer.** Here is one that works almost anywhere:',
    },
    { type: 'quote', text: 'Hi, it’s [name] at [business]. Sorry we missed your call! What can we help you with? You can reply right here.' },
    {
      type: 'p',
      text: 'Speed matters because the caller still has the phone in their hand. A few minutes later they may be talking to the next company on the list.',
    },
    { type: 'photo', photo: photos.callerWaiting, caption: 'Right after a missed call, the customer is still looking for help.' },
    { type: 'h2', text: '12 missed call text back templates' },
    { type: 'h3', text: 'For any business' },
    {
      type: 'list',
      items: [
        '**Working hours:** Hi, it’s [name] at [business]. Sorry we missed you, we’re with a customer. What do you need help with?',
        '**After hours:** Hi, this is [business]. We’re closed until [8 am]. Tell us what you need and you’ll be first on our list tomorrow.',
        '**Busy day:** Hi, it’s [business]. Every line is busy right now, sorry! Reply with your name and question and we’ll call you by [time].',
        '**Holiday:** Hi, this is [business]. We’re closed for [holiday] and back on [day]. Reply here and we’ll get back to you that morning.',
      ],
    },
    { type: 'h3', text: 'For home services' },
    {
      type: 'list',
      items: [
        '**Plumber:** Hi, it’s [name] at [company]. I’m on a job. Is water leaking right now? Reply YES or NO and I’ll know how fast to call you.',
        '**HVAC:** Hi, this is [company]. Sorry we missed you! Is it no cooling, no heat or something else? If you smell gas, leave the house and call 911.',
        '**Electrician:** Hi, it’s [company]. We’re up a ladder. What’s going on, and what’s your ZIP code? If you see smoke or sparks, call 911.',
        '**Roofer or remodeler:** Hi, it’s [name] at [company]. Sorry I missed you. Is this a repair or a new project? A photo helps if you have one.',
      ],
    },
    { type: 'h3', text: 'For appointments and offices' },
    {
      type: 'list',
      items: [
        '**Salon or barber:** Hi, it’s [salon]. We’re mid-haircut! Want to book? Pick a time here: [link], or reply with the day you’d like.',
        '**Dental or medical office:** Hi, this is [office]. Sorry we missed you. Reply 1 to book, 2 to change a visit, 3 for a call. Please don’t text health details.',
        '**Law firm:** Hi, this is [firm]. Sorry we missed your call. What’s a good time to reach you today? Please don’t text details of your case.',
        '**Restaurant:** Hi, it’s [restaurant]. We’re busy at the counter! Book a table here: [link], or reply with your question.',
      ],
    },
    { type: 'callout', tone: 'tip', title: 'Test it first', text: 'Change the words in brackets, then send the text to your own phone before you switch it on.' },
    { type: 'h2', text: 'Why these work' },
    {
      type: 'compare',
      title: 'The text people ignore, and the text they answer',
      left: { title: 'Gets ignored', items: ['“Your call is important to us”', 'No business name', 'Three questions at once', 'A discount code nobody asked for', 'No reply for two hours after they answer'] },
      right: { title: 'Gets a reply', items: ['A real name and business name', 'One clear reason you missed the call', 'One question, answerable in a word', 'A time when you will call', 'A person ready to reply'] },
    },
    {
      type: 'p',
      text: 'The plumber text shows the idea best. “Is water leaking right now?” takes one word to answer, and it tells the plumber which call to return first.',
    },
    { type: 'photo', photo: photos.plumber, caption: 'A text goes out by itself while both hands are busy.' },
    { type: 'h2', text: 'Is missed call text back legal in the US?' },
    {
      type: 'p',
      text: 'One prompt, helpful reply to a person who just called you is generally seen as low risk, but no rule says a phone call gives you permission for texts in general. The closest federal guidance is a [2015 FCC ruling](https://docs.fcc.gov/public/attachments/FCC-15-72A1.txt) that allows a single text sent right after a consumer asks for one, containing only what they asked for. So stay close to that: one text, straight away, no selling.',
    },
    {
      type: 'table',
      head: ['Rule', 'What it means for you'],
      rows: [
        ['No marketing without written consent', 'Do not add the caller to a promo list because they rang once. Ask first, and keep the answer'],
        ['Honor STOP', 'Your software must stop texting that number at once. Test it yourself'],
        ['Register your number', 'Automated texts from a normal local number need [A2P 10DLC registration](https://www.twilio.com/docs/messaging/compliance/a2p-10dlc). Without it, carriers can filter or block them. Your texting provider handles the form'],
        ['Texas marketing texts', 'Texas has extra rules for sales texts since September 2025. After a court settlement that November, [consent-based campaigns are exempt from its registration rule](https://www.kelleydrye.com/viewpoints/blogs/ad-law-access/an-update-on-texas-mini-tcpa-clarification-on-consent-based-text-marketing)'],
        ['Health and legal details', 'Ask people not to text them. Move the conversation to a call'],
      ],
      caption: 'General information, checked in December 2026. Not legal advice; ask an attorney about your own setup.',
    },
    { type: 'h2', text: 'Set it up in one afternoon' },
    {
      type: 'steps',
      items: [
        { title: 'Check what you already pay for', text: 'Many business phone and CRM plans include missed call texts. Look for “auto reply” or “missed call text” in the settings.' },
        { title: 'Register the number', text: 'Do this first, because approval can take days or longer.' },
        { title: 'Pick two templates', text: 'One for working hours and one for after hours. You do not need twelve.' },
        { title: 'Leave out the wrong people', text: 'Skip staff, suppliers and spam numbers. Limit it to one text per caller per day.' },
        { title: 'Name one person for replies', text: 'They answer within ten minutes in working hours. This step decides whether the rest was worth doing.' },
        { title: 'Count for two weeks', text: 'Write down missed calls, replies and jobs booked. Keep the text that gets more answers.' },
      ],
    },
    { type: 'h2', text: 'When a text is not enough' },
    {
      type: 'p',
      text: 'Landlines cannot get your text. Some callers are driving, and some will not type out a problem they wanted to talk through. If you still lose good calls, the next step is having every call answered. Compare [what an AI receptionist costs](/blog/ai-receptionist-cost) with [what your missed calls cost you](/blog/missed-calls-cost-small-business) before you pay for anything.',
    },
    {
      type: 'p',
      text: 'If you want the text, the reply and the follow-up connected to the tools you already use, that is the kind of [workflow automation](/services/workflow-automation) we build. A [free 48-hour audit](/packages/audit) will show you whether you need it.',
    },
  ],
  faq: [
    {
      q: 'What should a missed call text back say?',
      a: 'Say who you are, apologize once and ask one easy question. For example: “Hi, it’s Sam at Oak Plumbing. Sorry we missed your call! What can we help you with? You can reply right here.” Leave out discounts and long explanations.',
    },
    {
      q: 'How fast should a missed call text go out?',
      a: 'Within about a minute, while the caller still has the phone in their hand. After that, many people have already started calling another business. Make sure a person can answer the reply soon after.',
    },
    {
      q: 'Do I need to register to send automatic business texts in the US?',
      a: 'If you send automated texts from a normal local number, US carriers expect A2P 10DLC registration, and unregistered messages can be filtered or blocked. Toll-free numbers have their own verification. Your texting provider submits the forms.',
    },
    {
      q: 'Is missed call text back better than voicemail?',
      a: 'For many callers, yes, because replying to a text is easier than leaving a message. Keep the voicemail as well, since landlines cannot receive your text and some people prefer to speak.',
    },
  ],
};
