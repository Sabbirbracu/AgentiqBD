import { photos } from '../photos';
import type { Post } from '../types';

export const post: Post = {
  slug: 'ai-knowledge-base-for-hr-and-it',
  title: 'HR and IT answer the same questions every day. How to build an AI knowledge base that helps',
  metaTitle: 'AI Knowledge Base for HR & IT Teams: How to Build One',
  excerpt:
    '“How many leave days do I have?” “How do I reset my VPN?” How to set up an AI knowledge assistant for HR and IT with sources, permissions and a safe handover to a person.',
  category: 'Guides',
  tags: ['Knowledge base', 'HR', 'IT support'],
  keywords: [
    'HR knowledge base AI',
    'IT knowledge assistant',
    'AI knowledge assistant',
    'AI HR assistant for employees',
    'AI IT helpdesk assistant',
    'internal knowledge base AI',
  ],
  date: '2026-12-14',
  cover: photos.employeeDesk,
  takeaways: [
    'HR and IT are good first departments: questions repeat, the answers are written down, and success is easy to measure.',
    'Separate general policy questions from personal ones. The second kind needs login, permissions and live data.',
    'Every answer should show its source document and date; no source means no answer.',
    'Begin with the 30 most-asked questions and one channel your people already use.',
  ],
  services: ['knowledge-rag', 'chatbots', 'integrations'],
  body: [
    {
      type: 'p',
      text: '**An AI knowledge base for HR and IT is an assistant that answers employee questions from your approved policies and guides, shows where each answer came from, and opens a ticket when it cannot help.** Done well, it removes the repeat questions and leaves your team the ones that need a person.',
    },
    {
      type: 'p',
      text: 'Ask an HR manager what they did yesterday and part of it will be answers they have typed a hundred times: leave balance, salary certificate, notice period. IT has its own list: password, printer, VPN. The information exists. People just cannot find it, so they ask whoever replies fastest.',
    },
    {
      type: 'stats',
      title: 'Finding information is a problem almost everywhere',
      items: [
        { value: '47%', label: 'of digital workers struggle to find the information they need to do their jobs' },
        { value: '11', label: 'applications used by the average desk worker, up from 6 in 2019' },
        { value: '~1 in 3', label: 'made a wrong decision because they were not aware of key information' },
      ],
      note: 'Survey of 4,861 full-time employees in the US, UK, India and China, September to November 2022. Older than we would like, but large and clearly described.',
      source: {
        label: 'Gartner, May 2023',
        href: 'https://www.gartner.com/en/newsroom/press-releases/2023-05-10-gartner-survey-reveals-47-percent-of-digital-workers-struggle-to-find-the-information-needed-to-effectively-perform-their-jobs',
      },
    },
    { type: 'h2', text: 'Two kinds of question, two levels of risk' },
    {
      type: 'p',
      text: 'This is the distinction that decides how hard your project is. “What is the maternity leave policy?” has one answer for everybody. “How many days do I have left?” is different for each person, and showing the wrong one is a privacy incident.',
    },
    {
      type: 'table',
      head: ['Question type', 'HR example', 'IT example', 'What it needs'],
      rows: [
        ['General', 'How do I claim travel expenses?', 'How do I connect to the VPN?', 'Approved documents'],
        ['Personal', 'How many leave days do I have?', 'Which laptop is assigned to me?', 'Login, permissions and a connection to the HR or asset system'],
        ['Action', 'Request a salary certificate', 'Reset my password', 'All of the above, plus approval rules and a log'],
        ['Sensitive', 'I want to report my manager', 'I clicked a suspicious link', 'A person, immediately'],
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Launch with general questions only',
      text: 'They are usually the bulk of the volume and carry the least risk. Add personal and action requests once people trust the answers and your permissions have been tested.',
    },
    { type: 'h2', text: 'How a good answer is produced' },
    {
      type: 'flow',
      title: 'From an employee’s question to a sourced answer',
      nodes: [
        { title: 'Ask', text: 'In Teams, Slack or your intranet.' },
        { title: 'Check access', text: 'Only documents this person may see are searched.', hot: true },
        { title: 'Find', text: 'The most relevant passages are retrieved.' },
        { title: 'Answer', text: 'Written from those passages, with a link and date.' },
      ],
      outcomes: [
        { when: 'Source found', then: 'Short answer, document link, “was this helpful?”' },
        { when: 'No clear source', then: 'Says so, and opens a ticket with the question filled in.' },
        { when: 'Sensitive topic', then: 'No AI answer. Gives the right human contact.', hot: true },
      ],
      note: 'This method is called retrieval-augmented generation, or RAG.',
    },
    {
      type: 'p',
      text: 'The order matters. Access is checked before the search, not after the answer is written. If a salary document can reach the model, sooner or later it will reach the wrong employee. For the plain-language version of the technique, read [RAG explained](/blog/rag-explained).',
    },
    { type: 'photo', photo: photos.handsLaptop, caption: 'Put the assistant where people already ask questions, not behind one more login.' },
    { type: 'h2', text: 'A four-week plan' },
    {
      type: 'timeline',
      title: 'From question list to pilot team',
      unit: 'working days',
      total: 20,
      ticks: [0, 5, 10, 15, 20],
      rows: [
        { label: 'Collect the top 30 questions', start: 0, end: 4 },
        { label: 'Clean up the documents', start: 3, end: 9, hot: true },
        { label: 'Build search and answers', start: 6, end: 13 },
        { label: 'Test with known answers', start: 12, end: 16 },
        { label: 'Pilot with one department', start: 15, end: 20 },
      ],
      note: 'An example plan for general questions and one channel. Connecting HR or asset systems is a separate phase.',
    },
    {
      type: 'p',
      text: 'The highlighted row is where projects slip. If three versions of the leave policy exist, the assistant will find all three. Give each document one owner and one review date, and delete the old ones. It is dull work, and it decides the quality of everything after it.',
    },
    { type: 'h2', text: 'Buy a tool or build one?' },
    {
      type: 'list',
      items: [
        '**Use what you have** if all your policies sit in one suite whose built-in assistant respects permissions.',
        '**Buy an HR or helpdesk add-on** if your questions are standard and the tool connects to your HR system.',
        '**Build** if knowledge is spread across several systems, you need Bangla and English together, data must stay on your own servers, or you want it to complete requests as well as answer.',
      ],
    },
    { type: 'h2', text: 'How to tell whether it works' },
    {
      type: 'table',
      head: ['Measure', 'How to get it', 'Warning sign'],
      rows: [
        ['Answer accuracy', 'Review 50 answers a week against the source', 'Correct-sounding answers with the wrong source'],
        ['Questions solved without a ticket', 'Compare repeat tickets before and after', 'Fewer tickets but more direct messages to HR'],
        ['“No source” rate', 'Count and group the unanswered questions', 'The same gap appears every week and nobody writes the document'],
        ['Use after week four', 'Active users per week', 'A launch spike, then silence'],
      ],
    },
    {
      type: 'p',
      text: 'Our [RAG evaluation guide](/blog/rag-evaluation) shows how to score answers properly, and [AI knowledge assistants for employees](/blog/ai-knowledge-assistant-for-employees) covers the wider case beyond HR and IT. If you want help, see [AI Knowledge Base & RAG](/services/knowledge-rag), or send us ten real questions your team keeps getting and we will tell you which ones an assistant could handle.',
    },
  ],
  faq: [
    {
      q: 'What is an AI knowledge base for HR?',
      a: 'It is an assistant that answers employee questions about policies, benefits and procedures using the company’s own approved HR documents. It shows the source of each answer and passes personal or sensitive matters to the HR team.',
    },
    {
      q: 'Can an AI IT assistant reset passwords?',
      a: 'It can start the process when it is connected to your identity system and the employee’s identity is verified properly. Most teams should launch with how-to answers first and add actions such as resets later, with approval rules and a log of every action.',
    },
    {
      q: 'Is it safe to put HR documents into an AI assistant?',
      a: 'It can be, if access permissions are checked before documents are searched, personal files are kept out of the general index, your AI provider’s data terms are reviewed and every question is logged. Start with general policies that all employees may already read.',
    },
    {
      q: 'How long does it take to build an AI knowledge assistant for HR and IT?',
      a: 'A pilot that answers general questions in one channel can take around four weeks when the documents are in reasonable shape. Connecting HR, payroll or asset systems for personal answers is a separate phase.',
    },
  ],
};
