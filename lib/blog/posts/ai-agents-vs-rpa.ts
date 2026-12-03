import { photos } from '../photos';
import type { Post } from '../types';

export const post: Post = {
  slug: 'ai-agents-vs-rpa',
  title: 'Is your new AI agent just old RPA in disguise? AI agents vs RPA, explained',
  metaTitle: 'AI Agents vs RPA: Is Your AI Agent a Fake?',
  excerpt:
    'AI agents vs RPA: some “agents” are old bots with a new label. Learn the real difference, 5 questions that expose a fake, and when RPA is the better buy.',
  category: 'Strategy',
  tags: ['AI agents', 'Automation', 'RPA'],
  keywords: [
    'AI agents vs RPA',
    'RPA vs AI agents',
    'agentic automation',
    'RPA vs agentic AI',
    'will AI agents replace RPA',
    'intelligent automation',
    'difference between RPA and AI',
  ],
  date: '2026-11-21',
  updated: '2026-12-03',
  cover: photos.thumbAgentsVsRpa,
  takeaways: [
    'RPA (robotic process automation) copies fixed human steps on screens and systems: same input, same clicks, every time.',
    'AI agents read unstructured input such as emails, documents and chats, decide what to do, and use tools to do it, adapting when cases differ.',
    'Use RPA for stable, high-volume, rule-based tasks; use AI agents where input varies or judgement is needed; combine them where an agent decides and a bot executes in legacy systems.',
    'AI agents are not a drop-in replacement for working RPA. Replace a bot when it breaks constantly or when exceptions eat the savings.',
  ],
  services: ['ai-agents', 'workflow-automation', 'integrations'],
  body: [
    {
      type: 'p',
      text: '**RPA follows fixed rules to repeat the same steps a person would take in software; an AI agent understands the input, decides what to do and adapts when the case is different.** RPA is a very fast, very literal clerk. An AI agent is closer to a junior colleague who can read an email, work out what the customer wants and choose the right next step, within limits you set.',
    },
    {
      type: 'p',
      text: 'That difference decides which one fits a process. Many companies already run RPA bots and are being told AI agents will replace them. Sometimes that is true. Often the better answer is to let each do what it is good at.',
    },
    { type: 'h2', text: 'Agent washing: when an old bot gets a new label' },
    {
      type: 'p',
      text: 'In June 2025, Gartner [warned about “agent washing”](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027). It means rebranding existing products, including RPA, chatbots and AI assistants, as AI agents without adding real agent abilities.',
    },
    {
      type: 'stats',
      title: 'Why it pays to check',
      items: [
        { value: '~130', label: 'agentic AI vendors that Gartner estimates are real, out of thousands' },
        { value: '40%+', label: 'of agentic AI projects Gartner predicts will be cancelled by the end of 2027' },
      ],
      note: 'Estimates and forecasts from June 2025, not measured results.',
      source: { label: 'Gartner', href: 'https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027' },
    },
    {
      type: 'p',
      text: 'We build AI agents ourselves, so ask us these questions too. A real agent is not always the better choice, but you should know which one you are paying for.',
    },
    { type: 'photo', photo: photos.watchingPresentation, caption: 'Everything looks like an agent in a demo. Ask for a case the vendor did not prepare.' },
    { type: 'h2', text: '5 questions that expose a fake AI agent' },
    {
      type: 'list',
      ordered: true,
      items: [
        '**“Can I type my own request?”** Bring a messy real email. A script in disguise needs the input in an exact format.',
        '**“What happens if a field or document layout changes?”** If the answer is “we update the script”, it is RPA.',
        '**“Who decides the next step?”** In an agent, the model chooses between tools within limits. In a bot, every step was written in advance.',
        '**“Can you show me the log of one decision?”** A real agent can show what it read, which tools it called and what came back.',
        '**“What does it do when it is unsure?”** Good agents ask or hand over to a person. A bot stops with an error, or carries on wrongly.',
      ],
    },
    {
      type: 'compare',
      title: 'Same demo, different machine',
      left: { title: 'Old bot, new label', items: ['Needs the input in one exact format', 'Every step scripted in advance', 'Breaks when a screen changes', 'New cases go to an error queue'] },
      right: { title: 'Real AI agent', items: ['Reads messy emails and documents', 'Chooses tools within set limits', 'Copes with new layouts', 'Asks or hands over when unsure'] },
    },
    { type: 'h2', text: 'AI agents vs RPA, side by side' },
    {
      type: 'table',
      head: ['', 'RPA', 'AI agent'],
      rows: [
        ['How it works', 'Scripted steps: click here, copy this field, paste there', 'A language model reasons about the goal and calls tools until it is done'],
        ['Input it handles', 'Structured and predictable: forms, fixed-layout files, known screens', 'Unstructured and varied: emails, chats, PDFs, free text, voice'],
        ['When things change', 'Breaks when a screen, field or file layout changes', 'Copes with variation; may still need updates when tools change'],
        ['Decisions', 'Only rules written in advance', 'Judgement within limits: classify, prioritise, choose an action'],
        ['Predictability', 'Same input gives the same result', 'Mostly consistent, not guaranteed; needs testing and guardrails'],
        ['Best interface', 'Screens and legacy systems without APIs', 'APIs, databases and documents'],
        ['Main cost', 'Licences plus maintaining fragile scripts', 'Model usage plus building, testing and monitoring'],
        ['Audit', 'Very clear: each step is scripted', 'Needs deliberate logging of reasoning and tool calls'],
      ],
    },
    { type: 'h2', text: 'Where RPA still wins' },
    { type: 'photo', photo: photos.factoryArms, caption: 'RPA is the software version of a factory arm: the same move, perfectly, all day.' },
    {
      type: 'list',
      items: [
        '**Stable, high-volume data moves.** Copying approved orders from one system to another thousands of times a day, where the format never changes.',
        '**Legacy systems with no API.** An old desktop or mainframe screen that only a bot clicking through the interface can reach.',
        '**Strict, rule-only processes.** Where any variation must be rejected, and predictability matters more than flexibility.',
        '**Processes that already work.** A bot that runs reliably and rarely needs fixing is not a problem to solve.',
      ],
    },
    { type: 'h2', text: 'Where AI agents win' },
    { type: 'photo', photo: photos.officeLaptopMan, caption: 'If a task needs someone to read and think first, a script will struggle with it.' },
    {
      type: 'list',
      items: [
        '**Email and ticket triage.** Reading what a customer actually wants and routing, answering or escalating. See [AI customer support automation](/blog/ai-customer-support-automation).',
        '**Documents that vary.** Invoices, purchase orders and forms from many suppliers in different layouts. See [AI document processing](/blog/ai-document-processing).',
        '**Exception handling.** The 20% of cases that RPA bots push to a human queue because they do not match the rules.',
        '**Conversations.** Chat and phone interactions, such as an [AI receptionist](/blog/ai-receptionist-small-business), where no two callers phrase things the same way.',
        '**Research and summaries.** Gathering information from several sources and writing it up for a person to decide.',
      ],
    },
    { type: 'h2', text: 'The hybrid: agent decides, bot or API executes' },
    {
      type: 'p',
      text: 'The most practical design for many companies combines the two. The AI agent handles the messy front end: reading the email, understanding the request, extracting the details and deciding the action. The execution then runs through an API where one exists, or through an existing RPA bot where the only way into a legacy system is its screen.',
    },
    {
      type: 'steps',
      items: [
        { title: 'Email arrives', text: 'A supplier sends an updated price list as a PDF with a short note.' },
        { title: 'Agent reads and decides', text: 'It extracts the new prices, compares them with current ones, and flags changes over a set threshold for approval.' },
        { title: 'Person approves exceptions', text: 'The purchasing manager reviews flagged items in one screen.' },
        { title: 'Bot or API updates the system', text: 'Approved prices are written to the ERP through its API, or through the existing RPA bot for the old system.' },
        { title: 'Everything is logged', text: 'Each decision, approval and update is recorded for audit.' },
      ],
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'Prefer APIs over screens',
      text: 'Whether you use RPA or agents, an API connection is faster and far less fragile than automating clicks on a screen. When modernising, connecting systems properly often removes the need for screen bots altogether.',
    },
    { type: 'h2', text: 'Should you replace your RPA bots with AI agents?' },
    { type: 'photo', photo: photos.taskBoard, caption: 'Decide process by process. “Replace everything” is rarely the right answer.' },
    {
      type: 'p',
      text: 'Remember that RPA had its own hype years. An [EY study found that 30% to 50% of initial RPA projects failed](https://globaltaxnews.ey.com/news/2019-6407-five-design-principles-to-help-build-confidence-in-robotic-process-automation-implementations). The lesson is the same for agents: start small, and judge each process on its own.',
    },
    {
      type: 'table',
      head: ['Situation', 'Recommendation'],
      rows: [
        ['Bot runs reliably, inputs are structured', 'Keep it. Add agents around it for the exceptions.'],
        ['Bot breaks every time a screen or file layout changes', 'Replace the fragile part with an API integration or an agent that reads variable input.'],
        ['Most cases end up in a manual exception queue', 'Add an agent to handle exceptions; keep the bot for the clean cases.'],
        ['New process with unstructured input', 'Start with an agent (plus APIs). Do not build new screen bots for it.'],
        ['Regulated, rule-only process', 'Keep deterministic automation; use AI only for drafting or flagging, with human approval.'],
      ],
    },
    {
      type: 'p',
      text: 'Whatever you choose, an agent needs the discipline RPA teams already know: clear process documentation, test cases, monitoring and an owner. Our guide to [fixing the process before adding AI](/blog/fix-the-process-before-ai) is the right first step, and [AI agent ROI](/blog/ai-agent-roi) shows how to compare the options in money.',
    },
    {
      type: 'p',
      text: 'We build [AI agents](/services/ai-agents) and [workflow automation](/services/workflow-automation) that work alongside existing systems, including the ones without modern APIs, through [integrations](/services/integrations). If you have bots that break or exception queues that keep growing, the free [48-hour AI business audit](/packages/audit) will identify which processes to change first.',
    },
  ],
  faq: [
    {
      q: 'What is agent washing?',
      a: 'Agent washing is when a vendor rebrands an existing product, such as RPA, a chatbot or an AI assistant, as an AI agent without adding real agent abilities. Gartner described it in June 2025 and estimated that only about 130 of the thousands of agentic AI vendors are real.',
    },
    {
      q: 'What is the difference between RPA and AI agents?',
      a: 'RPA (robotic process automation) follows fixed, pre-written steps to repeat what a person does in software, and works best with structured, predictable input. AI agents use language models to understand varied input such as emails and documents, decide what to do, and call tools to do it, adapting when cases differ.',
    },
    {
      q: 'Will AI agents replace RPA?',
      a: 'Not entirely. AI agents are replacing RPA for tasks with varied input and frequent exceptions, and for bots that break often. RPA remains useful for stable, high-volume, rule-based work and for legacy systems without APIs. Many companies combine them: the agent decides, and an API or bot executes.',
    },
    {
      q: 'What is agentic automation?',
      a: 'Agentic automation is automation where an AI agent, rather than a fixed script, decides the steps needed to reach a goal and uses tools such as APIs, databases or existing bots to complete them, usually with guardrails and human approval for risky actions.',
    },
    {
      q: 'Is RPA cheaper than AI agents?',
      a: 'It depends on the process. RPA can be cheap to run for stable, structured tasks, but maintenance costs rise when screens or formats change often. AI agents have model usage costs and need testing and monitoring, but can handle exceptions that would otherwise need staff. Compare total cost including maintenance and manual exception handling.',
    },
  ],
};
