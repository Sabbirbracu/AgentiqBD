import { photos } from '../photos';
import type { Post } from '../types';

export const post: Post = {
  slug: 'ai-agent-testing-tools',
  title: '3 of these 6 AI agent testing tools got sold in 2026. Which one should you use now?',
  metaTitle: '3 of These 6 AI Agent Testing Tools Got Sold',
  excerpt:
    'AI agent testing tools compared: promptfoo, DeepEval, Ragas, LangSmith, Langfuse and Phoenix. See who bought whom and how to pick in one afternoon.',
  category: 'Engineering',
  tags: ['AI agents', 'Testing', 'Tools'],
  keywords: [
    'AI agent testing tools',
    'LLM evaluation tools',
    'AI agent evaluation tools',
    'promptfoo vs DeepEval',
    'LangSmith vs Langfuse',
    'Ragas',
    'Arize Phoenix',
    'open source LLM evaluation',
  ],
  date: '2026-11-16',
  updated: '2026-12-03',
  cover: photos.thumbTestingTools,
  takeaways: [
    'Testing tools fall into two groups: test runners (promptfoo, DeepEval, Ragas) that grade outputs before release, and tracing platforms (LangSmith, Langfuse, Phoenix) that record what the agent did and run evaluations on it.',
    'Most teams need one of each: a runner in CI to block bad releases and a tracing tool to see real conversations in production.',
    'promptfoo suits config-driven tests and red teaming; DeepEval suits Python teams who like pytest; Ragas is the specialist for RAG metrics.',
    'No tool fixes a weak test set. Start with 30–50 real scenarios and pass/fail rules, then pick the tool that runs them with the least friction.',
  ],
  services: ['ai-agents', 'knowledge-rag'],
  body: [
    {
      type: 'p',
      text: '**AI agent testing tools run a set of test conversations against your agent, grade the answers automatically, and show you what changed between versions.** The six most common choices are promptfoo, DeepEval, Ragas, LangSmith, Langfuse and Arize Phoenix. They overlap, but each has a home turf, and picking the wrong one usually means a tool your team stops opening after two weeks.',
    },
    {
      type: 'p',
      text: 'This guide compares them from the point of view of a team shipping a real agent: a support bot, a booking agent, a document assistant. If you have not yet decided what to test, read [how to test AI agents](/blog/testing-ai-agents-before-go-live) first; the tool comes after the test plan.',
    },
    { type: 'h2', text: 'Who bought whom in 2026' },
    {
      type: 'p',
      text: 'Half of this list changed owners in 2026. ClickHouse [bought Langfuse](https://langfuse.com/blog/joining-clickhouse) in January. OpenAI [announced it was buying promptfoo](https://openai.com/index/openai-to-acquire-promptfoo/) in March, and the project now describes itself as part of OpenAI. Dynatrace [completed its purchase of Arize](https://dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize), the company behind Phoenix, in October.',
    },
    {
      type: 'table',
      head: ['Tool', 'New owner', 'What users were told', 'What to check'],
      rows: [
        ['Langfuse', 'ClickHouse (January)', 'Stays open source and self-hostable, no planned licence changes', 'Where the cloud version stores your traces'],
        ['promptfoo', 'OpenAI (announced March)', 'Stays open source and keeps supporting many model providers', 'That non-OpenAI models stay well supported'],
        ['Arize Phoenix', 'Dynatrace (October)', 'Phoenix and the paid AX platform both continue', 'The licence, and how it fits with Dynatrace products'],
      ],
    },
    {
      type: 'p',
      text: 'None of this is a reason to panic or switch. It is a reason to keep your test cases in your own repository, in a plain format such as CSV or JSON. Then changing tools costs you a day, not a quarter.',
    },
    { type: 'h2', text: 'The two kinds of AI testing tool' },
    { type: 'photo', photo: photos.clipboardCheck, caption: 'A test runner is the inspector: same checklist, every release, no exceptions.' },
    {
      type: 'table',
      head: ['Kind', 'What it does', 'When it runs', 'Examples'],
      rows: [
        ['Test runner', 'Runs a fixed set of test cases, grades each answer with rules or an AI judge, reports pass/fail', 'Before release, in CI, on every prompt or model change', 'promptfoo, DeepEval, Ragas'],
        ['Tracing and evaluation platform', 'Records every step of real and test runs (prompts, tool calls, latency, cost), stores datasets, runs evaluations on traces', 'During development and in production', 'LangSmith, Langfuse, Arize Phoenix'],
      ],
    },
    {
      type: 'p',
      text: 'The line is blurring: tracing platforms now run dataset evaluations, and test runners now export results to dashboards. Still, asking “do I need to block bad releases, or see what happened in production?” tells you which tool to look at first.',
    },
    {
      type: 'flow',
      title: 'How the two kinds work together',
      nodes: [
        { title: 'Write test cases', text: 'Real questions, each with a clear pass or fail rule.' },
        { title: 'Runner checks them', text: 'In CI, on every prompt, model or tool change.', hot: true },
        { title: 'Release', text: 'Only when the pass rate stays above your threshold.' },
        { title: 'Tracer watches', text: 'Every step of real conversations is recorded.', hot: true },
        { title: 'Failures return', text: 'Each bad trace becomes a new test case, and the loop starts again.' },
      ],
    },
    {
      type: 'bars',
      title: 'Most teams watch their agents. Fewer test them first',
      unit: '%',
      items: [
        { label: 'Some form of observability', value: 89 },
        { label: 'Detailed step-by-step tracing', value: 62 },
        { label: 'Offline tests on a test set', value: 52.4, hot: true },
        { label: 'Evaluation on live traffic', value: 37.3 },
      ],
      note: 'Share of organisations, from a survey of more than 1,300 professionals. LangChain makes LangSmith, one of the tools compared here.',
      source: { label: 'LangChain, State of Agent Engineering', href: 'https://www.langchain.com/state-of-agent-engineering' },
    },
    { type: 'h2', text: 'The six tools at a glance' },
    {
      type: 'table',
      head: ['Tool', 'Type', 'Best for', 'Open source', 'Language'],
      rows: [
        ['promptfoo', 'Test runner + red teaming', 'Config-driven tests, comparing prompts and models, security scans', 'Yes (MIT)', 'YAML config, CLI (Node.js)'],
        ['DeepEval', 'Test runner', 'Python teams who want pytest-style tests and ready-made metrics', 'Yes (Apache 2.0)', 'Python'],
        ['Ragas', 'Metrics library', 'Measuring RAG quality: faithfulness, context precision and recall', 'Yes (Apache 2.0)', 'Python'],
        ['LangSmith', 'Tracing + evaluation (hosted)', 'Teams on LangChain or LangGraph, or anyone wanting a managed platform', 'No (SDKs are open)', 'Python, TypeScript'],
        ['Langfuse', 'Tracing + evaluation', 'Teams who want open-source tracing they can self-host', 'Yes (MIT core, some paid features)', 'Python, TypeScript, OpenTelemetry'],
        ['Arize Phoenix', 'Tracing + evaluation', 'OpenTelemetry-based tracing and evals, local or self-hosted', 'Source available (Elastic License 2.0)', 'Python, TypeScript, OpenTelemetry'],
      ],
      caption: 'Arize calls Phoenix open source, but its licence does not let you resell it as a hosted service. Licences, hosting and pricing change often, so check each project’s site.',
    },
    {
      type: 'bars',
      title: 'GitHub stars, a rough guide to popularity',
      items: [
        { label: 'Langfuse', value: 38167 },
        { label: 'promptfoo', value: 27970 },
        { label: 'DeepEval', value: 19870 },
        { label: 'Ragas', value: 16526 },
        { label: 'Arize Phoenix', value: 12529 },
      ],
      note: 'Counted on each project’s GitHub page on 3 December 2026. LangSmith is a hosted product, so it has no comparable repository. Stars show attention, not quality.',
    },
    { type: 'h2', text: 'promptfoo: tests as a config file' },
    {
      type: 'p',
      text: 'promptfoo describes tests in a YAML file: the prompts or agent endpoint, the test inputs, and assertions such as “contains the order number”, “is valid JSON” or “an AI judge rates it as polite and correct”. One command runs every case against one or more models and shows a side-by-side table. It also has a red-teaming mode that generates attack inputs such as prompt injection and data-leak attempts.',
    },
    {
      type: 'list',
      items: [
        '**Pick it if** you want tests that non-Python team members can read and edit, you compare models or prompts often, or you need security testing alongside quality testing.',
        '**Watch out for** very complex multi-step agent flows, where a custom script calling your agent may be easier than expressing everything in config.',
      ],
    },
    { type: 'h2', text: 'DeepEval: pytest for LLM apps' },
    { type: 'photo', photo: photos.twoScreens, caption: 'If your engineers already live in pytest, DeepEval will feel familiar.' },
    {
      type: 'p',
      text: 'DeepEval lets you write test cases in Python and assert on metrics such as answer relevancy, faithfulness, hallucination, task completion or a custom rubric scored by an AI judge. Tests run with a pytest-style command, so they slot into an existing Python CI pipeline.',
    },
    {
      type: 'list',
      items: [
        '**Pick it if** your agent is written in Python and your engineers already live in pytest.',
        '**Watch out for** treating built-in metric scores as truth. Check a sample of the judge’s grades against your own before you trust a threshold.',
      ],
    },
    { type: 'h2', text: 'Ragas: the RAG specialist' },
    {
      type: 'p',
      text: 'Ragas is a library of metrics for retrieval-augmented generation: did the retriever find the right passages (context precision and recall), and does the answer stick to them (faithfulness)? It is not a full test harness, so teams often call Ragas metrics from their own scripts or from another runner. Our [RAG evaluation guide](/blog/rag-evaluation) explains what each of these measures means in practice.',
    },
    {
      type: 'list',
      items: [
        '**Pick it if** your agent answers from documents and you need to know whether bad answers come from retrieval or from generation.',
        '**Watch out for** using it on agents that mostly call tools; its metrics are built around retrieved context.',
      ],
    },
    { type: 'h2', text: 'LangSmith, Langfuse and Phoenix: see what the agent did' },
    { type: 'photo', photo: photos.reviewingScreen, caption: 'A good trace lets two people look at the same failure and agree on the cause.' },
    {
      type: 'p',
      text: 'An agent that fails in production rarely fails at the last step. It picked the wrong tool, got an empty search result, or misread a date three steps earlier. Tracing platforms record each step as a trace so you can replay the run, then turn a bad trace into a new test case with a click.',
    },
    {
      type: 'table',
      head: ['', 'LangSmith', 'Langfuse', 'Arize Phoenix'],
      rows: [
        ['Hosting', 'Managed cloud; self-hosting on enterprise plans', 'Managed cloud or self-host', 'Run locally, self-host, or use Arize’s cloud'],
        ['Strongest fit', 'LangChain and LangGraph projects (works without them too)', 'Framework-neutral teams wanting open source', 'Teams already standardising on OpenTelemetry'],
        ['Datasets and evals', 'Yes', 'Yes', 'Yes'],
        ['Prompt management', 'Yes', 'Yes', 'Yes'],
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Traces contain customer data',
      text: 'Traces hold full conversations, which can include names, phone numbers and order details. Decide where traces are stored, who can see them and how long they are kept before you switch tracing on in production. Self-hosting or masking personal data may be required by your contracts.',
    },
    { type: 'h2', text: 'How to choose in one afternoon' },
    { type: 'photo', photo: photos.teamChoosing, caption: 'Let the people who will read the results every week pick the tool.' },
    {
      type: 'steps',
      items: [
        { title: 'Write 30 test cases first', text: 'Real questions from support tickets or call logs, each with a pass/fail rule. Our [test case template](/blog/ai-agent-test-cases) gives you the categories.' },
        { title: 'Pick a runner by language', text: 'Python agent: DeepEval (add Ragas metrics if it answers from documents). Anything else, or mixed teams: promptfoo.' },
        { title: 'Pick a tracer by hosting needs', text: 'Must self-host: Langfuse or Phoenix. Must be open source: Langfuse. Already on LangChain and happy with managed: LangSmith.' },
        { title: 'Run the same 30 cases in each candidate', text: 'Time how long setup takes and whether failures are easy to understand. The tool your team can read quickly wins.' },
        { title: 'Wire the runner into CI', text: 'Block a release when the pass rate drops below your threshold. That is where the tool pays for itself.' },
      ],
    },
    { type: 'h2', text: 'Do you need a tool at all?' },
    {
      type: 'p',
      text: 'For a first prototype, a spreadsheet of test questions and a short script that calls your agent and checks the answers is enough. Move to a dedicated tool when you change prompts or models weekly, when more than one person edits the agent, or when you need a record of quality over time for a client or auditor. Whatever you pick, the score only means something if the test set reflects real users; see [AI agent evaluation metrics](/blog/ai-agent-evaluation-metrics) for which numbers to track.',
    },
    {
      type: 'p',
      text: 'Every [AI agent we build](/services/ai-agents) ships with its test set, an automated runner in CI and production tracing, so the client can see quality, not just hear about it. If you have an agent that works in demos but surprises you in production, the free [48-hour AI business audit](/packages/audit) is a good place to start.',
    },
  ],
  faq: [
    {
      q: 'Which AI agent testing tools were acquired in 2026?',
      a: 'Three of the six most common ones. ClickHouse acquired Langfuse in January 2026, OpenAI announced its acquisition of promptfoo in March 2026, and Dynatrace completed its acquisition of Arize, the maker of Phoenix, in October 2026. All three projects said they would continue.',
    },
    {
      q: 'What is the best tool for testing AI agents?',
      a: 'There is no single best tool. promptfoo is strong for config-driven tests and red teaming, DeepEval suits Python teams using pytest, Ragas specialises in RAG metrics, and LangSmith, Langfuse and Arize Phoenix trace and evaluate agents in development and production. Most teams use one test runner plus one tracing platform.',
    },
    {
      q: 'What is the difference between LangSmith and Langfuse?',
      a: 'Both trace LLM and agent runs and run evaluations on datasets. LangSmith is a managed platform from the LangChain team and fits LangChain and LangGraph projects especially well. Langfuse is open source, framework-neutral and can be self-hosted, which matters when traces contain customer data.',
    },
    {
      q: 'Is promptfoo or DeepEval better?',
      a: 'promptfoo uses YAML config and a command-line tool, so it suits mixed teams, model comparisons and security red teaming. DeepEval uses Python and pytest-style tests with built-in metrics, so it suits Python engineering teams. Both are open source and both can run in CI.',
    },
    {
      q: 'Are there free AI agent testing tools?',
      a: 'Yes. promptfoo, DeepEval, Ragas and the core of Langfuse are open source, and Arize Phoenix is source available under the Elastic License 2.0. All five can be run for free on your own machines, though you still pay for the model calls your tests make. Managed cloud versions of these tools usually have free tiers with paid plans above them.',
    },
  ],
};
