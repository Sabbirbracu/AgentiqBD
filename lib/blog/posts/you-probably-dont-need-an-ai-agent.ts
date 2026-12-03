import { photos } from '../photos';
import type { Post } from '../types';

export const post: Post = {
  slug: 'you-probably-dont-need-an-ai-agent',
  title: 'You probably don’t need an AI agent. (Yes, we build them for a living)',
  metaTitle: 'You Probably Don’t Need an AI Agent, Say AI Agent Builders',
  excerpt:
    'Gartner expects over 40% of agentic AI projects to be cancelled by the end of 2027. Take this 60-second test before you pay anyone, including us.',
  category: 'Strategy',
  tags: ['AI agents', 'Buying advice', 'Automation'],
  keywords: ['do I need an AI agent', 'AI agent not worth it', 'why AI projects fail', 'agent washing', 'AI agent or automation'],
  date: '2026-12-07',
  cover: photos.laptopRegret,
  takeaways: [
    'If you can write the rules on one page, you need automation, not an AI agent.',
    'Gartner predicts over 40% of agentic AI projects will be cancelled by the end of 2027, citing cost, unclear value and weak risk controls.',
    'An agent earns its price when the input is messy, the volume is high and mistakes can be checked.',
    'Ask any vendor one question: “What would you build if AI did not exist?”',
  ],
  services: ['workflow-automation', 'ai-agents', 'custom-software'],
  body: [
    {
      type: 'p',
      text: '**Most small businesses that ask for an AI agent need something simpler: a clean process, a form, or a plain automation.** It costs less, breaks less, and nobody has to wonder what it was thinking. We make our living building AI agents, so this is an odd thing to publish. It is cheaper for both of us to say it now.',
    },
    {
      type: 'p',
      text: 'We are not the only ones saying it. Gartner [predicts that over 40% of agentic AI projects will be cancelled by the end of 2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027), because of rising costs, unclear business value or weak risk controls. It also has a name for old products sold with a new label: agent washing.',
    },
    {
      type: 'stats',
      title: 'Gartner’s warning to buyers',
      items: [
        { value: '40%+', label: 'of agentic AI projects expected to be cancelled by the end of 2027' },
        { value: '~130', label: 'vendors Gartner considers genuine, out of thousands that claim to sell agentic AI' },
      ],
      note: 'A forecast and an estimate from June 2025, not measured results.',
      source: { label: 'Gartner', href: 'https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027' },
    },
    { type: 'h2', text: 'The 60-second test' },
    {
      type: 'p',
      text: 'Think of the one job you want the agent to do. Answer yes or no.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Does the input arrive in messy human language, such as emails, calls or photos of documents?',
        'Does it happen at least 20 times a week?',
        'Would two sensible employees sometimes handle it slightly differently?',
        'Can a mistake be spotted and undone cheaply?',
        'Is the process already written down, or can one person explain it clearly?',
      ],
    },
    {
      type: 'flow',
      title: 'Count your yes answers',
      nodes: [
        { title: 'Pick one job', text: 'Not “use AI”. One job, with a name.' },
        { title: 'Answer five questions', text: 'Be honest about question five.' },
        { title: 'Count', text: 'How many were yes?', hot: true },
      ],
      outcomes: [
        { when: '0 to 2', then: 'Fix or write down the process first. Spend nothing yet.' },
        { when: '3 to 4', then: 'Try plain automation, with AI on one step if needed.' },
        { when: 'All 5', then: 'An AI agent may be worth it. Start with a small pilot.', hot: true },
      ],
      note: 'A rule of thumb from how we scope work, not a scientific test.',
    },
    { type: 'h2', text: 'What people ask for, and what often solves it' },
    {
      type: 'table',
      head: ['“We need an AI agent to…”', 'Try this first', 'AI needed?'],
      rows: [
        ['Remind customers about appointments', 'A scheduled SMS or WhatsApp message', 'No'],
        ['Send the daily sales report', 'An automatic report from your database', 'No'],
        ['Collect leads from forms', 'One form, one list, one alert', 'No'],
        ['Answer “where is my order?”', 'A tracking link in every confirmation message', 'Rarely'],
        ['Read supplier invoices in ten layouts', 'Document reading, checked by a person', 'Yes'],
        ['Handle phone calls after hours', 'A voice agent with clear handover rules', 'Yes'],
      ],
    },
    { type: 'h2', text: 'Four signs somebody is selling you a label' },
    {
      type: 'list',
      items: [
        'They show a demo before asking how your process works.',
        'They cannot say what happens when the AI is wrong.',
        'Every problem you mention has the same answer.',
        'They avoid the question: **“What would you build if AI did not exist?”**',
      ],
    },
    {
      type: 'p',
      text: 'That last question is our favourite. A good engineer answers it quickly, and sometimes the answer turns out to be your whole project.',
    },
    { type: 'h2', text: 'When an agent really is the right tool' },
    {
      type: 'p',
      text: 'When messy input arrives all day, the rules bend, and people are tired of copying and deciding, an agent can be excellent. Our guide to [AI agents, chatbots and automation](/blog/ai-agent-vs-chatbot-vs-automation) explains the difference, and [the ROI guide](/blog/ai-agent-roi) helps you check the numbers.',
    },
    {
      type: 'p',
      text: 'Want a second opinion? The [48-hour AI business audit](/packages/audit) is free. You get your top three opportunities and an action plan, and “you do not need AI for this” is a result we are happy to write down.',
    },
  ],
  faq: [
    {
      q: 'Do I need an AI agent for my business?',
      a: 'Probably not if the rules for the job fit on one page; plain automation is cheaper and more reliable. An AI agent makes sense when input is messy human language, volume is high, some judgement is needed and mistakes can be caught and undone.',
    },
    {
      q: 'Why do AI agent projects fail?',
      a: 'Gartner names rising costs, unclear business value and inadequate risk controls as the reasons it expects over 40% of agentic AI projects to be cancelled by the end of 2027. Starting with a tool instead of one clearly defined job makes all three more likely.',
    },
    {
      q: 'What is agent washing?',
      a: 'Agent washing is Gartner’s term for rebranding existing products such as chatbots, assistants or robotic process automation as “AI agents” without real agentic ability. Ask the vendor what the system decides by itself and what happens when it is wrong.',
    },
  ],
};
