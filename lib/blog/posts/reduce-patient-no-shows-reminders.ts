import { photos } from '../photos';
import type { Post } from '../types';

// Figures checked 2026-12-31 in the PubMed abstracts: Robotham et al., BMJ Open 2016 (27798006): no-show 15% vs 21%,
// attendance 67% vs 54%. Gurol-Urganci et al., Cochrane 2013 (24310741): attendance 67.8 / 78.6 / 80.3%.
export const post: Post = {
  slug: 'reduce-patient-no-shows-reminders',
  title: '21 in 100 patients never showed up. Reminders brought it down to 15',
  metaTitle: 'Reduce Patient No-Shows: What Really Works',
  excerpt:
    'What medical reviews say about appointment reminders, when to send them, and 6 messages your clinic can copy today to reduce patient no-shows.',
  category: 'Guides',
  tags: ['Healthcare', 'Appointments', 'Automation'],
  keywords: [
    'reduce patient no-shows',
    'appointment reminder text template',
    'patient appointment reminder message',
    'clinic no-show rate',
    'dental appointment reminder text',
    'clinic appointment automation',
  ],
  date: '2027-01-03',
  cover: photos.thumbNoShows,
  takeaways: [
    'In a 2016 review of 21 studies, no-shows were 15% with electronic reminders and 21% without.',
    'Two or more reminders worked better than one.',
    'Text messages did about as well as phone calls in another review, and they cost less.',
    'A reminder should make it easy to cancel. An early “no” gives you time to fill the slot.',
  ],
  services: ['workflow-automation', 'chatbots'],
  body: [
    {
      type: 'p',
      text: '**The simplest proven way to reduce patient no-shows is to send electronic reminders, and to send more than one.** A [review of 21 studies in BMJ Open](https://pubmed.ncbi.nlm.nih.gov/27798006/) found that 15% of patients who got a reminder missed their visit, compared with 21% of those who got none.',
    },
    {
      type: 'p',
      text: 'Six fewer empty chairs in every hundred sounds small. For a clinic with 400 appointments a month, the same gap would be 24 visits. That is an example, not a promise, so measure your own rate first.',
    },
    {
      type: 'bars',
      title: 'Patients who did not show up',
      unit: '%',
      items: [
        { label: 'No reminder', value: 21, hot: true },
        { label: 'With electronic reminders', value: 15 },
      ],
      source: { label: 'Robotham et al., BMJ Open, 2016', href: 'https://pubmed.ncbi.nlm.nih.gov/27798006/' },
    },
    { type: 'h2', text: 'Text or phone call?' },
    {
      type: 'p',
      text: 'Use texts for most patients. A [Cochrane review](https://pubmed.ncbi.nlm.nih.gov/24310741/) found attendance of about 79% with text reminders and 80% with phone calls, against 68% with no reminder. In two of its studies, a text cost 55% and 65% less than a call for each visit attended.',
    },
    {
      type: 'p',
      text: 'The authors rated the evidence as low to moderate quality and asked for better trials. The direction is clear, but the exact numbers will be different in your clinic.',
    },
    { type: 'photo', photo: photos.receptionTablet, caption: 'Every reminder call reception does not make is time for the patient at the desk.' },
    { type: 'h2', text: 'When to send reminders' },
    {
      type: 'flow',
      title: 'A simple reminder schedule',
      nodes: [
        { title: 'At booking', text: 'Confirm the day, time and place' },
        { title: '3 days before', text: 'Ask them to confirm or change', hot: true },
        { title: 'The day before', text: 'Short reminder with directions' },
      ],
      outcomes: [
        { when: 'They confirm', then: 'No more messages' },
        { when: 'They cancel', then: 'Offer the slot to the next patient', hot: true },
        { when: 'No answer', then: 'Reception calls this short list' },
      ],
      note: 'A common starting point, not a rule from the studies. Adjust it to how far ahead your patients book.',
    },
    { type: 'p', text: 'The last branch saves the most time. Reception stops calling everyone and calls only the few people who stayed silent.' },
    { type: 'h2', text: '6 appointment reminder messages to copy' },
    {
      type: 'list',
      items: [
        '**Booking confirmed:** Hi [name], you’re booked at [clinic] on [day] at [time]. Need to change it? Reply here.',
        '**Three days before:** Hi [name], see you at [clinic] on [day] at [time]? Reply 1 to confirm, 2 to change, 3 to cancel.',
        '**The day before:** Reminder: [clinic], tomorrow at [time]. Address: [address]. Please come 10 minutes early.',
        '**After a cancellation:** Thanks for telling us, [name]. Would you like another time? We have [day] at [time] or [day] at [time].',
        '**A slot has opened:** Hi [name], an earlier time opened up at [clinic]: [day] at [time]. Reply YES in the next hour and it’s yours.',
        '**After a missed visit:** Hi [name], we missed you today. Is everything OK? Reply here and we’ll find you another time.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Leave the medical details out',
      text: 'Other people see phone screens. Do not name the treatment, the test or a specialist that gives it away. “Your appointment at [clinic]” is enough. If even your clinic’s name reveals something, use a neutral one.',
    },
    { type: 'h2', text: 'Four mistakes that keep chairs empty' },
    {
      type: 'compare',
      title: 'Reminders that fail, and reminders that work',
      left: { title: 'Does not help', items: ['One message a week before', 'A number that cannot receive replies', 'Making people phone to cancel', 'A scolding tone after a missed visit'] },
      right: { title: 'Helps', items: ['Two or more reminders', 'Reply with one digit', 'Cancelling takes five seconds', 'A kind message and a new time'] },
    },
    {
      type: 'p',
      text: 'Making it easy to cancel feels wrong, but look at it from the desk. A patient who cancels on Monday gives you two days to fill Wednesday. A patient who stays silent gives you an empty room.',
    },
    { type: 'photo', photo: photos.scheduleLaptop, caption: 'An early cancellation is a slot you can still fill.' },
    { type: 'h2', text: 'Set it up this week' },
    {
      type: 'steps',
      items: [
        { title: 'Count last month', text: 'Missed visits divided by all booked visits. Write the number on the wall.' },
        { title: 'Check your current software', text: 'Many clinic systems have reminders that nobody switched on.' },
        { title: 'Get permission', text: 'Ask for consent to message at booking and record it. Patient privacy rules differ by country, so check yours.' },
        { title: 'Start with two messages', text: 'Three days before and one day before.' },
        { title: 'Count again after a month', text: 'Compare it with the number on the wall.' },
      ],
    },
    {
      type: 'p',
      text: 'If your system has no reminders, or the replies land where nobody looks, we can connect them. Our [2027 clinic offer](/offers/clinics) starts with a free audit, and the assistant never gives medical advice.',
    },
  ],
  faq: [
    {
      q: 'Do text reminders reduce no-shows?',
      a: 'Yes, according to several reviews. A 2016 review of 21 studies in BMJ Open found a no-show rate of 15% among patients who received electronic reminders and 21% among those who received none. Sending more than one reminder worked better than one.',
    },
    {
      q: 'How many appointment reminders should a clinic send?',
      a: 'Two is a good start: one about three days before, asking the patient to confirm or change, and a short one the day before. Stop sending once the patient has confirmed or cancelled.',
    },
    {
      q: 'What should an appointment reminder say?',
      a: 'Say the name of the clinic, the day, the time and how to confirm or cancel with one reply. Leave out the treatment, test results and any other health details, because other people may see the screen.',
    },
  ],
};
