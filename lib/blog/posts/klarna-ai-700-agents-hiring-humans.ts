import { photos } from '../photos';
import type { Post } from '../types';

export const post: Post = {
  slug: 'klarna-ai-700-agents-hiring-humans',
  title: 'Its AI did the work of 700 people. So why did this company start hiring humans again?',
  metaTitle: 'Klarna’s AI Did the Work of 700. Why Hire Humans Again?',
  excerpt:
    'Headlines said Klarna’s AI failed. Its CEO says the AI is doing more work than ever. Both are partly right, and the truth is a better plan for your own customer service.',
  category: 'Strategy',
  tags: ['Customer support', 'AI agents', 'Case study'],
  keywords: ['Klarna AI customer service', 'Klarna 700 agents AI', 'Klarna hiring humans again', 'AI replace customer service', 'AI and human customer support'],
  date: '2026-12-09',
  cover: photos.emptyOffice,
  takeaways: [
    'Klarna said in February 2024 that its AI assistant did the work of 700 full-time agents.',
    'In May 2025 it began hiring human agents again so customers could always reach a person.',
    'It did not switch the AI off. The CEO said AI was handling more work, about two-thirds of chats.',
    'The lesson for a smaller company: automate the repeat questions and invest in the human moments.',
  ],
  services: ['chatbots', 'ai-agents'],
  body: [
    {
      type: 'p',
      text: '**Klarna started hiring humans again because customers needed to be able to reach a person, not because it gave up on AI.** In February 2024 the Swedish payments company said its AI assistant was doing the work of 700 full-time agents. In May 2025 its CEO said the company was recruiting human agents again. The internet declared that AI had failed.',
    },
    {
      type: 'p',
      text: 'Then, less than two weeks later, the same CEO said the opposite of the headlines: Klarna was [giving AI more customer service work, not less](https://www.cmswire.com/contact-center/klarna-ceo-were-giving-ai-more-customer-service-work-not-less/). So which is it?',
    },
    { type: 'h2', text: 'Two headlines, one company' },
    {
      type: 'compare',
      title: 'What was reported in May 2025',
      leftIs: 'human',
      left: {
        title: 'More humans',
        items: ['Human agents recruited again, working remotely', 'Goal: a customer can always reach a person', 'CEO said cheaper AI support had meant “lower quality”'],
      },
      right: {
        title: 'More AI',
        items: ['About 1.3 million errands a month handled by AI', 'Two-thirds of chats covered by the bot', 'Satisfaction score said to match human agents'],
      },
      note: 'Figures come from Klarna and have not been independently checked. Left: Entrepreneur, 9 May 2025. Right: CMSWire, 20 May 2025.',
      source: { label: 'Entrepreneur', href: 'https://www.entrepreneur.com/business-news/klarna-ceo-reverses-course-by-hiring-more-humans-not-ai/' },
    },
    {
      type: 'bars',
      title: 'Average time to resolve a chat at Klarna',
      unit: ' min',
      items: [
        { label: 'Human agent', value: 11 },
        { label: 'AI assistant', value: 2, hot: true },
      ],
      note: 'As stated by the company. The two may not handle the same kinds of chat, so do not read it as a like-for-like race.',
      source: { label: 'CMSWire, May 2025', href: 'https://www.cmswire.com/contact-center/klarna-ceo-were-giving-ai-more-customer-service-work-not-less/' },
    },
    { type: 'h2', text: 'What both sides missed' },
    {
      type: 'p',
      text: 'Customers with a simple question want speed and do not care who answers. Customers with a frightening question, such as money missing or a wrong charge, want a person who can take responsibility. One company has both kinds, often on the same day. “AI or humans?” was the wrong question from the start.',
    },
    {
      type: 'matrix',
      title: 'Who should answer? Place your own questions',
      x: ['Simple', 'Complicated'],
      y: ['low emotion', 'High emotion'],
      quadrant: 'Person, quick fix',
      points: [
        { label: 'Angry about a late order', x: 28, y: 72, hot: true },
        { label: 'Wrong charge on the card', x: 66, y: 84, hot: true },
        { label: 'Cancelling after years', x: 78, y: 64, hot: true },
        { label: 'Where is my order?', x: 14, y: 30 },
        { label: 'Opening hours and prices', x: 26, y: 14 },
        { label: 'Comparing two plans', x: 70, y: 30 },
      ],
      note: 'Our judgement, not Klarna data. Red: a person. Grey: AI can answer, or prepare the answer for a person.',
    },
    { type: 'h2', text: 'How to copy the good part without 700 agents' },
    {
      type: 'steps',
      items: [
        { title: 'List last month’s 100 most recent questions', text: 'Mark each one simple or complicated, calm or upset.' },
        { title: 'Give AI the simple and calm ones', text: 'Answers come only from your approved information.' },
        { title: 'Make the human exit obvious', text: 'A customer who types “person” gets one, or a clear time when one will call.' },
        { title: 'Spend the saved time on the hard ones', text: 'Call upset customers. That is the moment they decide to stay or leave.' },
        { title: 'Watch quality, not only cost', text: 'Track repeat contacts and complaints. Cheap and wrong is expensive.' },
      ],
    },
    {
      type: 'p',
      text: 'Step five is where Klarna says it learned its lesson: cost had weighed too heavily in the decision. Our guide to [AI customer support automation](/blog/ai-customer-support-automation) goes through each step.',
    },
    {
      type: 'p',
      text: 'Curious which of your questions belong to AI? Send us ten of them on [WhatsApp](https://wa.me/8801304867542), with customer names removed, and we will sort them with you.',
    },
  ],
  faq: [
    {
      q: 'Did Klarna stop using AI for customer service?',
      a: 'No. In May 2025 Klarna began hiring human agents again so customers could always reach a person, but its CEO also said AI was taking on more customer service work, covering about two-thirds of chats.',
    },
    {
      q: 'Why did Klarna start hiring humans again?',
      a: 'CEO Sebastian Siemiatkowski said that focusing on cost had led to lower quality support, and that customers should always be able to speak to a human. The new roles were remote and aimed at higher-value conversations.',
    },
    {
      q: 'Can AI replace customer service staff in a small business?',
      a: 'It can take over many repeat questions, such as opening hours, prices and order status. Upset customers, unusual problems and decisions about money still need a person. Most small teams do best with AI for simple questions and an easy route to a human.',
    },
  ],
};
