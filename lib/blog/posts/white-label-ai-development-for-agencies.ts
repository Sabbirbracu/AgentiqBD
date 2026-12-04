import { photos } from '../photos';
import type { Post } from '../types';

/** TODO(owner): confirm you are happy to take white-label work; no commission rates or terms are promised here on purpose. */
export const post: Post = {
  slug: 'white-label-ai-development-for-agencies',
  title: 'Your clients are asking for AI. How agencies can say yes without hiring an AI team',
  metaTitle: 'White-Label AI Development for Agencies: A Practical Guide',
  excerpt:
    'Clients want AI agents, chatbots and automation, and your agency has no AI engineers. Three partnership models, a worked margin example and the agreement points that matter.',
  category: 'Strategy',
  tags: ['Partnerships', 'Agencies', 'White label'],
  keywords: [
    'white label AI development',
    'white label AI agency',
    'AI development partner for agencies',
    'white label software development',
    'AI automation partner',
    'outsource AI projects agency',
  ],
  date: '2026-12-03',
  cover: photos.handshake,
  takeaways: [
    'There are three ways to work with an AI development partner: refer the client, deliver together, or white-label the work under your brand.',
    'Choose by asking who should own the client relationship and who carries the risk if something goes wrong.',
    'Price from the full cost (partner fee, your own time and a contingency), not from the partner quote alone.',
    'Start with one small, paid project for a client who already trusts you.',
  ],
  services: ['ai-agents', 'workflow-automation', 'custom-software'],
  body: [
    {
      type: 'p',
      text: '**White-label AI development means another company designs and builds the AI system, and your agency sells and delivers it under your own brand.** You keep the client relationship. The partner supplies the engineers. It suits marketing, web and IT agencies whose clients have started asking for chatbots, AI agents and automation faster than the agency can hire for them.',
    },
    {
      type: 'p',
      text: 'If a client has asked “can you do AI for us?” in the last few months, you know the uncomfortable part. Say no, and they ask someone else, who may take the rest of the account too. Say yes without the skills, and you risk the relationship. A good partner is the third option.',
    },
    { type: 'h2', text: 'Three partnership models, compared' },
    {
      type: 'table',
      head: ['Model', 'Who the client deals with', 'Your work', 'Best when'],
      rows: [
        ['Referral', 'The AI partner, after your introduction', 'Make the introduction', 'You want to help the client but not manage a software project'],
        ['Co-delivery', 'Both teams, openly', 'Strategy, design or account management; the partner builds', 'The client wants to talk to the engineers directly'],
        ['White label', 'Your agency only', 'Sales, scope, client communication, first-line support', 'You want AI to become one of your own services'],
      ],
    },
    {
      type: 'p',
      text: 'None of these is more serious than the others. Co-delivery is a good place to begin, because it is the easiest one to do honestly: nobody has to pretend, and you learn how AI projects really run before you put your own name on one.',
    },
    { type: 'h2', text: 'How a white-label project runs' },
    {
      type: 'flow',
      title: 'Who does what, from first conversation to support',
      nodes: [
        { title: 'You find the problem', text: 'Your client describes a slow, repetitive or expensive process.' },
        { title: 'Partner scopes it', text: 'Checks whether AI fits, what it must connect to, and the price range.' },
        { title: 'You sell it', text: 'Your proposal, your price, your brand.' },
        { title: 'Partner builds it', text: 'Weekly demos you can show the client as you go.', hot: true },
      ],
      outcomes: [
        { when: 'At handover', then: 'Code, accounts and documentation go to the owner named in the contract.' },
        { when: 'After launch', then: 'You answer the client first. The partner fixes what needs an engineer.', hot: true },
      ],
    },
    { type: 'h2', text: 'What should you charge? A worked example' },
    {
      type: 'p',
      text: 'The usual mistake is adding a percentage to the partner quote and calling the difference profit. Your own hours and the surprises come out of that difference too. Here is an invented project with round numbers, so you can swap in yours.',
    },
    {
      type: 'bars',
      title: 'Where a $6,000 client price goes',
      prefix: '$',
      items: [
        { label: 'Partner builds the system', value: 3500 },
        { label: 'Your scoping and account time', value: 700 },
        { label: 'Contingency (10%)', value: 600 },
        { label: 'Left for your agency', value: 1200, hot: true },
      ],
      note: 'Example figures only, not a quote. If nothing goes wrong, the contingency is yours as well.',
    },
    {
      type: 'p',
      text: 'The second income stream is the one agencies forget: monthly support. AI systems need monitoring, updated content and small changes, and your client would rather have that from a team they already know. For typical build costs, see our [AI agent cost guide](/blog/ai-agent-development-cost) and the price ranges on our [packages page](/packages).',
    },
    { type: 'photo', photo: photos.teamLaptops, caption: 'The best first project is small, real, and for a client who already trusts you.' },
    { type: 'h2', text: 'Seven points to agree in writing' },
    {
      type: 'list',
      ordered: true,
      items: [
        '**Who owns the code.** Normally the end client, once paid. It has to be stated in both contracts.',
        '**Whose accounts.** Hosting, AI provider and phone accounts should belong to the client or to you, never to the partner.',
        '**Non-solicitation.** The partner does not approach your client directly. Set a time limit that both sides think is fair.',
        '**Confidentiality.** Whether the partner may show the work in a portfolio. In a white-label deal the default is no.',
        '**Data handling.** What client data the partner can see, where it is stored and when it is deleted.',
        '**Response times.** How quickly the partner reacts to a broken system compared with a small request.',
        '**What happens if it does not work.** Agree the acceptance tests before the build starts. [These test cases](/blog/ai-agent-test-cases) are a ready-made starting point.',
      ],
    },
    { type: 'h2', text: 'How to check a partner before you risk a client' },
    {
      type: 'list',
      items: [
        'Ask to speak to the person who will build it, not only the person who sells it.',
        'Give them a bad idea and see whether they push back. A partner who says yes to everything will say yes to your client’s worst request.',
        'Ask how they test. “We try it and see” is not an answer.',
        'Use them on an internal project first, such as your own lead follow-up or reporting.',
      ],
    },
    {
      type: 'p',
      text: 'Our [twelve questions for choosing an AI development company](/blog/how-to-choose-an-ai-development-company) work for partners as well as for direct clients.',
    },
    { type: 'h2', text: 'Easy first projects to offer your clients' },
    {
      type: 'table',
      head: ['If your agency does…', 'Offer this first', 'Why it is an easy yes'],
      rows: [
        ['Marketing or paid ads', '[Automated lead follow-up](/blog/automated-lead-follow-up)', 'It makes the leads you already generate worth more'],
        ['Websites', 'A website assistant that answers from approved content', 'It sits on a site you already maintain'],
        ['IT support', '[An internal knowledge assistant](/blog/ai-knowledge-assistant-for-employees)', 'It reduces repeat tickets you already handle'],
        ['Accounting or consulting', '[Document processing](/blog/ai-document-processing)', 'You already know which paperwork hurts'],
      ],
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'Talk to us about a partnership',
      text: 'We are an AI and software engineering company in Dhaka, and we welcome enquiries from agencies, consultants and technology providers. [Apply on our partner page](/partners) or email [sales@agentiqbd.com](mailto:sales@agentiqbd.com?subject=Partnership%20enquiry) with what your clients are asking for. You will talk to the engineer who would build it, and terms are agreed project by project.',
    },
  ],
  faq: [
    {
      q: 'What is white-label AI development?',
      a: 'White-label AI development is when a specialist company builds an AI system such as a chatbot, AI agent or automation, and another agency sells and delivers it to the client under its own brand. The agency keeps the client relationship while the specialist supplies the engineering.',
    },
    {
      q: 'Should I tell my client that a partner is building the project?',
      a: 'Check your client contract first, because many require you to disclose subcontractors, especially when personal data is involved. Even when it is not required, saying that you work with a specialist engineering partner is usually received well and avoids an awkward discovery later.',
    },
    {
      q: 'Who owns the code in a white-label software project?',
      a: 'Whoever the contracts name. In most cases the end client should own the custom code after payment. The partner contract must assign the rights to your agency and your client contract must pass them on, otherwise you may be selling something you do not own.',
    },
    {
      q: 'What AI service is easiest for an agency to start selling?',
      a: 'Start with the one closest to the work you already do. Marketing agencies can begin with automated lead follow-up, web agencies with a website assistant, and IT companies with an internal knowledge assistant. Each has a narrow scope and a result the client can see.',
    },
  ],
};
