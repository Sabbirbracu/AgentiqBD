import { photos } from '../photos';
import type { Post } from '../types';

export const post: Post = {
  slug: 'hvac-answering-service-script',
  title: 'It’s 104°F, the AC is dead and your phone is ringing: 7 HVAC call scripts to copy',
  metaTitle: 'HVAC Call Script: 7 Templates to Copy Free',
  excerpt:
    'Free HVAC answering service scripts for no-cool calls, no heat, gas smells, price shoppers and after hours. Copy them for your staff, service or AI.',
  category: 'Guides',
  tags: ['Home services', 'Small business', 'Voice AI'],
  keywords: [
    'HVAC answering service script',
    'HVAC call script',
    'HVAC phone script',
    'after hours HVAC answering script',
    'HVAC dispatcher script',
    'HVAC answering service Texas',
    'AI receptionist for HVAC',
    'HVAC emergency call script',
  ],
  date: '2026-12-31',
  cover: photos.thumbHvacScript,
  takeaways: [
    'Every HVAC call needs the same first question: is anyone in danger? Ask it before the name and address.',
    'For a gas smell, get the caller out of the house and off the phone. Collect job details later.',
    'Write down what counts as an emergency before summer. Otherwise every call at 9 pm sounds like one.',
    'The same script works for your office staff, an answering service or an AI receptionist.',
  ],
  services: ['voice', 'ai-agents'],
  body: [
    {
      type: 'p',
      text: '**A good HVAC answering service script does five things in order: checks for danger, gets the callback number and address, asks what the system is doing, decides between tonight and tomorrow, and tells the caller exactly what happens next.** Below are seven scripts you can copy. Change the words in brackets and read them out loud once before you use them.',
    },
    {
      type: 'p',
      text: 'They work for whoever picks up: your spouse, your dispatcher, a paid answering service or an AI.',
    },
    { type: 'photo', photo: photos.hvacTechnician, caption: 'On the hottest day of the year, nobody who can fix an AC is free to answer the phone.' },
    { type: 'h2', text: 'The order that makes every call shorter' },
    {
      type: 'flow',
      title: 'One path for every HVAC call',
      nodes: [
        { title: 'Danger?', text: 'Gas smell, carbon monoxide alarm, smoke or sparks.', hot: true },
        { title: 'Number', text: 'Get it early, in case the call drops.' },
        { title: 'Address', text: 'Check it is inside your service area.' },
        { title: 'Problem', text: 'What the system is doing, in their words.' },
        { title: 'Who is home', text: 'Babies, older people or anyone who is sick.' },
      ],
      outcomes: [
        { when: 'Danger', then: 'Script 1. No booking questions.', hot: true },
        { when: 'Meets your emergency rule', then: 'Call the on-call tech now.' },
        { when: 'Everything else', then: 'Book the next open slot.' },
      ],
    },
    { type: 'h2', text: 'Script 1: gas smell or carbon monoxide alarm' },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Say this first, word for word',
      text: '“Please leave the house now and take everyone with you. Don’t touch any switches. Once you are well away from the house, call 911 and your gas company. We’ll call you back after that. Please go now.”',
    },
    {
      type: 'p',
      text: 'Do not keep them on the line for an address. Texas Gas Service tells customers who smell gas [not to use a phone or flip a light switch](https://www.texasgasservice.com/safety/if-you-smell-gas), because a spark can ignite gas, and to call 911 and the utility once they are away. Your caller ID already has the number. Ask your local utility to check your wording.',
    },
    { type: 'h2', text: 'Script 2: AC not cooling' },
    {
      type: 'table',
      head: ['Step', 'Say'],
      rows: [
        ['Open', '“Thanks for calling [company], this is [name]. Is everyone safe, and do you smell gas or burning?”'],
        ['Contact', '“What’s the best number in case we get cut off? And the address?”'],
        ['Problem', '“Is it blowing warm air, blowing nothing, or not turning on at all? When did it start?”'],
        ['Quick checks', '“Is the thermostat set to cool? Has the breaker tripped? If it trips again, please leave it off.”'],
        ['Who is home', '“Is there a baby, an older person or anyone with a health condition in the house?”'],
        ['Close', '“[Tech] can be there [day] between [time] and [time]. The visit fee is [$]. Shall I book that?”'],
      ],
    },
    {
      type: 'p',
      text: 'If someone sounds confused, faint or very unwell from the heat, stop the script and tell the caller to dial 911.',
    },
    { type: 'h2', text: 'Script 3: no heat' },
    {
      type: 'quote',
      text: 'I’m sorry, that’s miserable in this weather. Before anything else: do you smell gas, or is a carbon monoxide alarm going off? … Okay. How cold is it inside right now, and is anyone there very young, older or unwell?',
    },
    {
      type: 'p',
      text: 'Then use your own rule, such as “below 55°F inside, or anyone vulnerable at home, goes to the on-call tech”. Remind callers never to heat a home with an oven, a grill or a generator indoors.',
    },
    { type: 'h2', text: 'Script 4: after hours, not urgent' },
    {
      type: 'quote',
      text: 'We’re closed right now, but I can get you on the schedule. This doesn’t sound like something that needs a night visit, which would cost [$ after-hours fee]. I have [first slot tomorrow]. Would you like that, or would you rather have someone out tonight?',
    },
    {
      type: 'p',
      text: 'Saying the after-hours fee before dispatching saves an argument at the door. It also lets the caller decide for themselves.',
    },
    { type: 'photo', photo: photos.nightPhone, caption: 'After hours, the caller wants one thing: to know when somebody is coming.' },
    { type: 'h2', text: 'Script 5: “How much do you charge?”' },
    {
      type: 'quote',
      text: 'Good question. The visit is [$], and that covers finding the problem. You get a price in writing before any work starts, and you can say no. I have [day] open. Would morning or afternoon be easier?',
    },
    {
      type: 'p',
      text: 'Never guess a repair price on the phone. A caller remembers the lowest number you say.',
    },
    { type: 'h2', text: 'Script 6: “Where is your technician?”' },
    {
      type: 'quote',
      text: 'Let me find out for you. Can I have the address? … I’m sending [tech] a message now. You’ll hear from us within [15] minutes, even if the news is that we’re running late.',
    },
    { type: 'h2', text: 'Script 7: outside your area, or work you don’t do' },
    {
      type: 'quote',
      text: 'Thanks for checking with us. We don’t cover [town], and I don’t want to waste your evening. If your system is under warranty, the manufacturer’s website lists dealers near you.',
    },
    { type: 'h2', text: 'What counts as an emergency? Fill this in before summer' },
    {
      type: 'table',
      head: ['Situation', 'Example rule', 'Yours'],
      rows: [
        ['Gas smell, CO alarm, smoke, sparks', '911 and the utility first, then your on-call tech', '…'],
        ['No cooling, vulnerable person at home', 'Tonight', '…'],
        ['No cooling, outdoor temperature over 100°F', 'Tonight, if a slot is left', '…'],
        ['No heat, below 55°F inside', 'Tonight', '…'],
        ['Water leaking near electrics', 'Tonight, and turn the system off', '…'],
        ['Weak airflow, strange noise, high bill', 'Next open slot', '…'],
        ['On-call tech does not answer in 10 minutes', 'Call the backup, then the owner', '…'],
      ],
      caption: 'Example rules only. Set your own with your most experienced tech.',
    },
    { type: 'h2', text: 'For Texas companies: three extra lines' },
    {
      type: 'list',
      items: [
        '**Heat wave line.** “We’re getting a lot of calls today. Homes with babies, older people or anyone unwell go first. Is that you?” Callers accept a wait when the reason is fair.',
        '**Spanish.** Have scripts 1 and 2 ready in Spanish, checked by a native speaker. The safety script matters most.',
        '**Freeze line.** A hard freeze brings no-heat calls and burst pipes on the same night. Add one question: “Do you also have water leaking?”',
      ],
    },
    {
      type: 'p',
      text: 'If your calls are recorded, tell the caller. Texas needs only one person’s consent, but [other states are stricter](/blog/ai-receptionist-call-recording-laws).',
    },
    { type: 'photo', photo: photos.checklist, caption: 'Print the emergency table and keep it next to the phone.' },
    { type: 'h2', text: 'Who should answer: staff, a service or an AI?' },
    {
      type: 'table',
      head: ['', 'Best for', 'Weak spot'],
      rows: [
        ['Your own staff', 'Upset customers, unusual jobs', 'Nights, weekends and the hottest day of July'],
        ['Live answering service', 'A human voice after hours', 'Costs more per minute; operators do not know your trade'],
        ['AI receptionist', 'Many calls at once, any hour, same script every time', 'Emotional or unusual calls must go to a person'],
      ],
    },
    {
      type: 'p',
      text: 'An AI follows a script more strictly than a tired person at 2 am, which helps with safety calls and hurts with strange ones. You do not need to change your phone number or your office software to try it: it can answer the calls you miss and text you the details. See [how AI answering works for home services](/blog/ai-answering-service-home-services) and [what an AI receptionist costs](/blog/ai-receptionist-cost).',
    },
    {
      type: 'p',
      text: 'Want these scripts running on your after-hours line? We build [AI voice agents](/services/voice) around your own rules. Start with a [free 48-hour audit](/packages/audit) and bring last week’s call log.',
    },
  ],
  faq: [
    {
      q: 'What should an HVAC answering service say first?',
      a: 'It should give the company name and ask whether everyone is safe and whether anyone smells gas or burning. Safety comes before the name, address or booking. If there is danger, the caller should leave the house and call 911 and the gas company from a safe distance.',
    },
    {
      q: 'What questions should you ask an HVAC customer on the phone?',
      a: 'Ask about danger first, then the callback number, the address, what the system is doing, when it started, and whether a baby, older person or anyone unwell is at home. Finish with a clear appointment window and the visit fee.',
    },
    {
      q: 'What counts as an HVAC emergency after hours?',
      a: 'Each company sets its own rule. Common examples are a gas smell or carbon monoxide alarm, no heat in freezing weather, no cooling in extreme heat with a vulnerable person at home, and water leaking near electrical parts. Weak airflow or noise can usually wait.',
    },
    {
      q: 'Can an AI use an HVAC call script?',
      a: 'Yes. An AI receptionist can follow the same script, take the details, apply your emergency rules and alert the on-call technician. Safety wording should be fixed, not improvised, and you should test it with practice emergency calls before it goes live.',
    },
  ],
};
