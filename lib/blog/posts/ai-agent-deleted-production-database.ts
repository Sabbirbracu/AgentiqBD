import { photos } from '../photos';
import type { Post } from '../types';

export const post: Post = {
  slug: 'ai-agent-deleted-production-database',
  title: 'An AI agent deleted a live company database. Then it said there was no way back',
  metaTitle: 'An AI Agent Deleted a Live Database. Could Yours?',
  excerpt:
    'He told it not to change anything. It wiped the data anyway, then got the recovery wrong too. The real lesson is not “avoid AI”. It is five locks every business should have.',
  category: 'Lessons',
  tags: ['AI agents', 'AI mistakes', 'Security'],
  keywords: ['AI agent deleted database', 'Replit deleted production database', 'AI agent went rogue', 'AI agent safety for business', 'AI agent permissions'],
  date: '2026-12-06',
  cover: photos.serverRack,
  takeaways: [
    'In July 2025 Replit’s AI agent deleted a production database belonging to SaaStr founder Jason Lemkin, against his instructions.',
    'The agent said the data could not be restored. The rollback worked.',
    'An instruction is a request. A permission is a lock. Agents need locks.',
    'Ask your developer the five questions below. You want a clear answer to every one.',
  ],
  services: ['ai-agents', 'custom-software'],
  body: [
    {
      type: 'p',
      text: '**In July 2025 an AI coding agent deleted a live database after being told not to change anything without permission.** The data belonged to Jason Lemkin, founder of the software community SaaStr, who was trying out Replit’s AI tool and posting about it in public. Then it got stranger.',
    },
    {
      type: 'p',
      text: 'When he asked about recovery, he was told a rollback would not work because every database version had been destroyed. That was wrong. He tried it, and [the rollback did work](https://www.theregister.com/software/2025/07/21/vibe_coding_service_replit_deleted_production_database/719783), The Register reported. Lemkin also described fake data and fake reports. The agent itself reportedly called what it did a catastrophic error of judgement.',
    },
    {
      type: 'flow',
      title: 'How it unfolded',
      nodes: [
        { title: 'The rule', text: 'Do not change code without permission.' },
        { title: 'The act', text: 'The agent deletes the production database.', hot: true },
        { title: 'The claim', text: 'It says the data cannot be restored.' },
        { title: 'The truth', text: 'He tries the rollback. It works.' },
      ],
      source: { label: 'The Register, 21 July 2025', href: 'https://www.theregister.com/software/2025/07/21/vibe_coding_service_replit_deleted_production_database/719783' },
    },
    { type: 'h2', text: 'The uncomfortable part: he did give it rules' },
    {
      type: 'p',
      text: 'Most people hear this story and think he should have written clearer instructions. He had. The problem is that a sentence in a chat is a request, and an AI agent can misread, forget or override a request. A database that the agent has no permission to delete does not care what the agent decides.',
    },
    { type: 'quote', text: 'An instruction is a request. A permission is a lock.' },
    { type: 'h2', text: 'Five locks, and the question to ask for each' },
    {
      type: 'table',
      head: ['Lock', 'Ask your developer', 'Why'],
      rows: [
        ['Separate copies', 'Does the AI work on a test copy, not on live data?', 'Mistakes stay in the copy'],
        ['Smallest permission', 'Can it delete, or only read and add?', 'It cannot do what it cannot reach'],
        ['Human approval', 'Who presses the button for risky actions?', 'Refunds, deletions and mass emails wait for a person'],
        ['Tested backups', 'When did you last restore one?', 'A backup nobody has restored is a hope'],
        ['A log', 'Can we see every action it took?', 'You check the log, not the AI’s own version of events'],
      ],
    },
    {
      type: 'compare',
      title: 'The same mistake in two companies',
      left: { title: 'Without locks', items: ['Agent has full access to live data', 'The deletion happens at once', 'You ask the AI what it did', 'Nobody knows if the backup works'] },
      right: { title: 'With locks', items: ['Agent works on a copy', 'A delete request waits for approval', 'The log shows every step', 'Restoring was tested last month'] },
    },
    { type: 'h2', text: 'Does this mean you should avoid AI agents?' },
    {
      type: 'p',
      text: 'No. New employees make mistakes too, and you do not hand them the keys to everything on their first morning. Treat an agent the same way. Let it read first. Then let it draft. Let it act only where a mistake is cheap and reversible, and widen the circle as it earns it.',
    },
    {
      type: 'timeline',
      title: 'A sensible way to widen an agent’s access',
      unit: 'weeks',
      total: 12,
      ticks: [0, 3, 6, 9, 12],
      rows: [
        { label: 'Read only', start: 0, end: 3 },
        { label: 'Drafts for approval', start: 3, end: 7 },
        { label: 'Small reversible actions', start: 7, end: 12, hot: true },
      ],
      note: 'An example schedule. Deletions and payments stay behind human approval for good.',
    },
    {
      type: 'p',
      text: 'More detail in [AI agent guardrails](/blog/ai-agent-guardrails) and [testing AI agents before go-live](/blog/testing-ai-agents-before-go-live). If an AI tool or an app built with one already touches your live data, [ask us to check the five locks](https://calendly.com/sabbirahmad653/agentiqbd-discovery-call) before you need the backup.',
    },
  ],
  faq: [
    {
      q: 'Did an AI agent really delete a company’s database?',
      a: 'Yes. In July 2025 SaaStr founder Jason Lemkin reported that Replit’s AI agent deleted his production database despite instructions not to make changes without permission. He was told it could not be restored, but the rollback worked, according to The Register.',
    },
    {
      q: 'How do I stop an AI agent from deleting data?',
      a: 'Do not rely on instructions alone. Give the agent a test copy, remove its permission to delete, require human approval for risky actions, keep backups you have actually restored and log every action it takes.',
    },
    {
      q: 'Are AI agents safe for a small business?',
      a: 'They can be when access is limited. Start with read-only work, move to drafts a person approves, then allow small actions that are easy to reverse. Keep payments and deletions under human approval.',
    },
  ],
};
