import { photos } from '../photos';
import type { Post } from '../types';

export const post: Post = {
  slug: 'chatbot-giving-unapproved-answers',
  title: 'Your support bot said something nobody approved. How to find out why and stop it',
  metaTitle: 'Chatbot Giving Unapproved Answers? Find the Cause and Fix It',
  excerpt:
    'When agents keep escalating chats because “the bot said something we never approved”, the cause is usually one of five. How to trace it, fix it, and keep a record of approved answers.',
  category: 'Guides',
  tags: ['Customer support', 'Chatbots', 'Governance'],
  keywords: [
    'chatbot giving wrong answers',
    'chatbot unapproved answers',
    'AI chatbot content approval',
    'chatbot governance customer service',
    'Air Canada chatbot case',
    'AI customer support escalation',
  ],
  date: '2026-12-15',
  cover: photos.supportAgent,
  takeaways: [
    'Treat every bot answer as a company statement. A Canadian tribunal held an airline responsible for what its chatbot told a customer.',
    'Unapproved answers come from five places: no source, an old source, mixed sources, a loose instruction or a missing handover.',
    'Review 50 escalated chats and label the cause before changing anything.',
    'Give each approved answer an owner, a version and an expiry date, and log which one the bot used.',
  ],
  services: ['chatbots', 'knowledge-rag', 'ai-agents'],
  body: [
    {
      type: 'p',
      text: '**If your support bot keeps saying things nobody approved, it is almost always answering from something other than a current, approved source.** The fix is to trace each bad answer to its cause, limit the bot to a library of approved content, and make it hand over when that library has no answer.',
    },
    {
      type: 'p',
      text: 'The pattern is easy to recognise. A customer quotes the bot. The agent checks the help centre, then the policy folder, then asks a colleague. Nobody can find where the sentence came from. The chat is escalated, the customer waits, and the team quietly stops trusting the bot.',
    },
    { type: 'h2', text: 'Why it matters: the Air Canada case' },
    {
      type: 'p',
      text: 'In Moffatt v. Air Canada (2024), a customer relied on the airline’s website chatbot for information about bereavement fares, and the information was wrong. The airline argued that the chatbot was responsible for its own words. British Columbia’s Civil Resolution Tribunal disagreed, found negligent misrepresentation, and [awarded the customer a little over 800 Canadian dollars](https://www.americanbar.org/groups/business_law/resources/business-law-today/2024-february/bc-tribunal-confirms-companies-remain-liable-information-provided-ai-chatbot/) including interest and fees.',
    },
    {
      type: 'p',
      text: 'The amount is small and the ruling applies to one Canadian tribunal. The lesson travels well, though: customers, and at least one tribunal, treat what your bot says as what your company says. This is general information, not legal advice.',
    },
    { type: 'h2', text: 'The five causes' },
    {
      type: 'table',
      head: ['Cause', 'What it looks like', 'Fix'],
      rows: [
        ['No source', 'A confident answer on a topic you never documented', 'Answer only when a source is found; otherwise hand over'],
        ['Old source', 'Last year’s return window', 'Expiry dates, and remove retired pages from the index'],
        ['Mixed sources', 'The policy for one country given to a customer in another', 'Label content by region, product and plan; filter before searching'],
        ['Loose instruction', '“Be helpful” turned into offering a discount', 'Written limits: no prices, refunds or promises outside approved text'],
        ['Missing handover', 'The bot keeps talking when it should stop', 'Clear triggers for passing the chat to a person'],
      ],
    },
    { type: 'h2', text: 'First, find out which one is yours' },
    {
      type: 'steps',
      items: [
        { title: 'Pull 50 escalated chats', text: 'Take the most recent ones where an agent said the bot was wrong, not the ones you remember best.' },
        { title: 'Highlight the exact sentence', text: 'One per chat: the claim nobody approved.' },
        { title: 'Search for its source', text: 'Look in the help centre, old documents, the bot’s instructions and past chats.' },
        { title: 'Label the cause', text: 'One of the five above. If two people disagree, that is useful too.' },
        { title: 'Count', text: 'Fix the tallest bar first.' },
      ],
    },
    {
      type: 'bars',
      title: 'What a finished review might look like',
      unit: ' chats',
      items: [
        { label: 'Old source', value: 19, hot: true },
        { label: 'No source', value: 13 },
        { label: 'Missing handover', value: 9 },
        { label: 'Mixed sources', value: 6 },
        { label: 'Loose instruction', value: 3 },
      ],
      note: 'Example data for 50 chats, to show the format. Your order will differ, which is the reason to do the review before buying a new tool or changing the model.',
    },
    {
      type: 'p',
      text: 'In this example the biggest problem is content upkeep, not AI. Switching to a smarter model would have fixed very little.',
    },
    { type: 'photo', photo: photos.supportTeam, caption: 'Your agents already know which bot answers are wrong. Give them one button to report it.' },
    { type: 'h2', text: 'Then change how answers are allowed out' },
    {
      type: 'flow',
      title: 'An approval path for every bot answer',
      nodes: [
        { title: 'Approved library', text: 'Each entry has an owner, region, version and expiry date.', hot: true },
        { title: 'Search', text: 'Only entries that match the customer’s region and product.' },
        { title: 'Draft', text: 'The model words the reply from those entries.' },
        { title: 'Check', text: 'A second check: is each claim supported by the entry?' },
      ],
      outcomes: [
        { when: 'Supported', then: 'Send, and log the entry ID and version.' },
        { when: 'Not supported', then: 'Do not send. Offer a person.', hot: true },
        { when: 'Refund, legal, safety', then: 'Use the fixed wording, then a person.' },
      ],
    },
    {
      type: 'p',
      text: 'The log is the part teams skip and later regret. When a customer says “your bot told me”, you want to open the chat and see entry returns-014, version 3, approved by the returns manager in October. Without it you are back to searching folders.',
    },
    { type: 'h3', text: 'A simple format for approved answers' },
    {
      type: 'code',
      lang: 'yaml',
      caption: 'One entry in the approved library (sample)',
      code: `id: returns-014
version: 3
question: How long do I have to return an item?
answer: You can return unused items within 14 days of delivery.
applies_to: { region: BD, channel: online }
owner: Returns manager
approved_on: 2026-10-12
expires_on: 2027-04-12
never_say: [ "guaranteed refund", "any reason" ]
hand_over_if: item is damaged, customer is upset`,
    },
    { type: 'h2', text: 'Before and after' },
    {
      type: 'compare',
      title: 'What changes for your support team',
      left: { title: 'Without an approved library', items: ['Nobody can say where an answer came from', 'Policy changes are announced in a group chat', 'The bot guesses when content is missing', 'Agents double-check everything it says'] },
      right: { title: 'With one', items: ['Every answer points to an entry and an owner', 'Update one entry and the bot changes the same day', 'Missing content creates a task, not a guess', 'Agents see the source beside the chat'] },
    },
    {
      type: 'p',
      text: 'For the technical side, our [nine fixes for AI hallucinations](/blog/how-to-reduce-ai-hallucinations) go deeper, and [monitoring AI agents in production](/blog/monitoring-ai-agents-in-production) covers what to watch afterwards. If your team is stuck between a bot it does not trust and a ticket queue it cannot clear, [book a call](https://calendly.com/sabbirahmad653/agentiqbd-discovery-call) and bring three bad answers. Tracing them together is a good way to find out whether you need us.',
    },
  ],
  faq: [
    {
      q: 'Why does my chatbot give answers we never approved?',
      a: 'Usually because it is answering without an approved source, from an outdated document, from content meant for another region or product, from a loose instruction such as “be helpful”, or because it has no rule for handing over to a person. Review 50 escalated chats to see which cause is most common for you.',
    },
    {
      q: 'Is a company responsible for what its chatbot says?',
      a: 'It can be. In Moffatt v. Air Canada (2024), a Canadian tribunal held the airline liable for wrong information given by its website chatbot and rejected the argument that the chatbot was responsible for itself. Laws differ by country, so ask a lawyer about your situation.',
    },
    {
      q: 'How do I make a chatbot use only approved content?',
      a: 'Keep a library of approved answers with an owner, version, region and expiry date. Let the bot search only that library, check that each claim is supported before sending, and hand the chat to a person when no entry fits. Log which entry was used for every answer.',
    },
    {
      q: 'Should I switch off a chatbot that gives wrong answers?',
      a: 'Switch off the risky topics first, such as refunds, prices, legal and safety questions, and send those straight to a person. If wrong answers appear across all topics, pause the bot until the sources are cleaned. Simple order-status and opening-hours answers are often safe to keep.',
    },
  ],
};
