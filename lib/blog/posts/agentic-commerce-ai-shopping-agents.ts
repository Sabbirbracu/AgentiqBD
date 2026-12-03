import { photos } from '../photos';
import type { Post } from '../types';

export const post: Post = {
  slug: 'agentic-commerce-ai-shopping-agents',
  title: 'Your next customer isn’t human. Is your store ready for AI shopping agents?',
  metaTitle: 'Agentic Commerce: Your Next Buyer Isn’t Human',
  excerpt:
    'Agentic commerce means AI agents find, compare and buy for shoppers. See how they pick a store, and use this 7-point checklist so yours isn’t skipped.',
  category: 'Strategy',
  tags: ['E-commerce', 'AI agents', 'AEO'],
  keywords: [
    'agentic commerce',
    'AI shopping agents',
    'agentic commerce protocol',
    'AI agent checkout',
    'ecommerce AI readiness',
    'optimize store for AI assistants',
  ],
  date: '2026-11-09',
  updated: '2026-12-03',
  cover: photos.thumbAgenticCommerce,
  takeaways: [
    'Agentic commerce means an AI agent searches, compares and sometimes completes a purchase on a shopper’s behalf.',
    'Agents choose stores they can read reliably: complete product data, live stock and price, and clear shipping and return policies.',
    'Open protocols for agent checkout now exist, from OpenAI with Stripe and from Google, and major platforms are adding support.',
    'The groundwork (structured data, accurate feeds, clean APIs) also improves classic SEO and conversion, so it pays off either way.',
  ],
  services: ['integrations', 'ai-agents'],
  body: [
    {
      type: 'p',
      text: '**Agentic commerce is shopping where an AI agent does the searching, comparing and, increasingly, the buying for a person.** Instead of opening ten tabs, a shopper asks an assistant for “waterproof trail shoes under $120 that ship to Toronto by Friday”, and the agent finds options, checks stock, compares return policies and can complete checkout with the shopper’s approval.',
    },
    {
      type: 'p',
      text: 'For a store owner, that changes who your first visitor is. Before a human sees your product page, an agent may have read it, judged it, and decided whether to show it at all. Stores that are easy for machines to understand get recommended. Stores that are vague, slow or inconsistent get skipped.',
    },
    { type: 'photo', photo: photos.robotStreet, caption: 'The new shopper does not walk past your window. It reads your product data.' },
    { type: 'h2', text: 'The numbers: AI is already sending buyers' },
    {
      type: 'p',
      text: 'This shift is measurable. Adobe, which tracks visits to US retail sites, reported that [traffic from AI tools grew 693% in the 2025 holiday season](https://news.adobe.com/news/2026/01/adobe-holiday-shopping-season), from a small base. On Black Friday 2026 it doubled again, and those visitors were far more likely to buy than everyone else.',
    },
    {
      type: 'bars',
      title: 'How much better AI visitors converted than other visitors',
      unit: '%',
      items: [
        { label: 'Cyber Monday 2025', value: 17 },
        { label: 'Black Friday 2025', value: 38 },
        { label: 'Black Friday 2026', value: 68, hot: true },
        { label: 'Cyber Monday 2026', value: 72, hot: true },
      ],
      note: 'US retail sites, Adobe Analytics. These are people who clicked a link in an AI tool, so it shows AI choosing the store. The person still did the buying.',
      source: { label: 'CMSWire', href: 'https://www.cmswire.com/digital-experience/who-won-black-friday-conversions-ai-in-a-landslide/' },
    },
    { type: 'h2', text: 'How does an AI shopping agent choose a store?' },
    {
      type: 'p',
      text: 'Agents work from what they can read and verify. When several stores sell similar products, the agent favours the one with:',
    },
    {
      type: 'list',
      items: [
        '**Complete product data.** Exact titles, brand, model, size, colour, material, dimensions, identifiers such as GTIN, and clear images.',
        '**Live price and availability.** If the feed says in stock and the page says sold out, the agent loses trust in the whole store.',
        '**Clear delivery and returns.** Shipping costs, delivery times by region and the return window, stated in plain text, not hidden in an image.',
        '**Reviews and reputation.** Ratings on your site and across the web, which assistants use as evidence.',
        '**A checkout it can complete.** A supported agent checkout or, at minimum, a fast, simple checkout without surprises.',
      ],
    },
    {
      type: 'flow',
      title: 'From one sentence to an order',
      nodes: [
        { title: 'Shopper asks', text: '“Waterproof trail shoes under $120, in Toronto by Friday.”' },
        { title: 'Agent searches', text: 'It reads product data, feeds and pages from many stores.' },
        { title: 'Agent compares', text: 'Price, stock, delivery time, returns and reviews.' },
        { title: 'Agent picks a store', text: 'Missing or conflicting data is a reason to skip yours.', hot: true },
        { title: 'Shopper approves', text: 'The order is placed, in the assistant or in your checkout.' },
      ],
    },
    { type: 'h2', text: 'The protocols behind agent checkout' },
    { type: 'photo', photo: photos.phoneAndCard, caption: 'Typing in card details is the step agent checkout is designed to remove.' },
    {
      type: 'p',
      text: 'For an agent to buy on someone’s behalf, the store, the agent and the payment provider must agree on how an order is created and paid for, without exposing the shopper’s card details. Several open standards are competing to define that:',
    },
    {
      type: 'table',
      head: ['Standard', 'From', 'What it covers'],
      rows: [
        ['Agentic Commerce Protocol (ACP)', 'OpenAI and Stripe', 'Lets a shopper buy from a merchant inside an AI assistant, with the merchant still processing the order'],
        ['Universal Commerce Protocol (UCP)', 'Google, with retail partners', 'An open standard for the journey from discovery to checkout and after-sales'],
        ['Model Context Protocol (MCP)', 'Open standard, started by Anthropic', 'How agents connect to tools and data in general, such as catalogue search and order status'],
      ],
      caption: 'This landscape is moving quickly. Check your e-commerce platform and payment provider for what they support today.',
    },
    {
      type: 'p',
      text: 'You do not need to pick a winner now. Large platforms and payment providers are adding support so merchants can switch it on, and the groundwork underneath is the same for all of them. If MCP is new to you, read [what is MCP](/blog/what-is-mcp-model-context-protocol).',
    },
    { type: 'h2', text: 'The 7-point readiness checklist for online stores' },
    {
      type: 'p',
      text: 'Most stores have a gap here. When Adobe checked how much of US retail pages AI models can read, product pages, the ones that matter most, scored lowest.',
    },
    {
      type: 'bars',
      title: 'How much of a store’s pages AI can read',
      unit: '%',
      items: [
        { label: 'Returns and exchanges', value: 82 },
        { label: 'FAQ', value: 80 },
        { label: 'Homepage', value: 75 },
        { label: 'Category pages', value: 74 },
        { label: 'Product pages', value: 66, hot: true },
      ],
      note: 'Average scores for US retail websites, April 2026.',
      source: { label: 'Adobe', href: 'https://business.adobe.com/blog/ai-traffic-surge-retail-sites-not-machine-readable' },
    },
    {
      type: 'table',
      head: ['Area', 'What good looks like', 'Quick check'],
      rows: [
        ['Product data', 'Every product has complete attributes, identifiers and accurate descriptions', 'Could someone choose the right size from the text alone?'],
        ['Structured data', 'Product, Offer, shipping and return markup (schema.org) on every product page', 'Run your page through Google’s Rich Results Test'],
        ['Feeds', 'Product feeds (for example Google Merchant Center) update price and stock automatically', 'Compare five feed items with the live page'],
        ['Policies', 'Shipping, returns and warranty in plain text, linked from every product', 'Can you find the return window in under ten seconds?'],
        ['APIs', 'Stock, price and order status available through a stable API', 'Can your developer get live stock for one SKU in one request?'],
        ['Speed', 'Product pages load fast on mobile', 'Check Core Web Vitals in Search Console'],
        ['Payments', 'A payment provider that supports agent checkout, or plans to', 'Ask your provider about their agentic commerce roadmap'],
      ],
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'This is also good SEO',
      text: 'Everything on the checklist helps humans and classic search too: rich results, fewer abandoned carts and fewer “where is my order” messages. Agentic commerce is one more reason to do work that was already worth doing.',
    },
    { type: 'h2', text: 'Being found by AI assistants (AEO for products)' },
    { type: 'photo', photo: photos.phoneInStore, caption: 'Even inside a shop, people ask their phone which product to buy.' },
    {
      type: 'p',
      text: 'Before an agent buys, an assistant recommends. Answer engine optimisation for a store means making your products and your brand easy to cite:',
    },
    {
      type: 'list',
      items: [
        'Write product descriptions that answer real questions: who it is for, what it is not good for, how it compares to the obvious alternative.',
        'Add a short FAQ to category and best-selling product pages, written in the words customers use.',
        'Publish buying guides that compare options honestly, including when a cheaper product is enough.',
        'Keep your brand information consistent across your site, marketplaces, Google Business Profile and social profiles.',
      ],
    },
    { type: 'h2', text: 'Use AI agents on your own side too' },
    {
      type: 'p',
      text: 'Agentic commerce is not only about outside agents visiting you. The same technology can run inside your store: a support agent that answers “where is my order” from the courier API, a product-finder that asks two questions and recommends the right item, or an automation that flags stock running low before a campaign. We cover the safe way to let an agent take actions in [guardrails for AI agents](/blog/ai-agent-guardrails).',
    },
    { type: 'h2', text: 'Where to start' },
    { type: 'photo', photo: photos.shopOwnerLaptop, caption: 'Start with your ten best sellers, not the whole catalogue.' },
    {
      type: 'steps',
      items: [
        { title: 'Audit ten best-selling products', text: 'Check data completeness, structured data, feed accuracy and policy clarity. Fix what you find before touching anything new.' },
        { title: 'Automate price and stock sync', text: 'Mismatches between feed, page and warehouse are the fastest way to lose agent and customer trust.' },
        { title: 'Expose clean APIs', text: 'Stock, price and order status through one stable API, ready for agent checkout and your own support agent.' },
        { title: 'Switch on agent checkout when your platform offers it', text: 'Test it with real orders, watch fraud signals and returns, then expand.' },
      ],
    },
    {
      type: 'p',
      text: 'Our [AI Commerce Launch](/packages/commerce) package covers store development, payment and courier integrations, AI product discovery and support automation. If you already have a store, the free [48-hour AI business audit](/packages/audit) will tell you which of these gaps matter most for you.',
    },
  ],
  faq: [
    {
      q: 'What is agentic commerce?',
      a: 'Agentic commerce is online shopping in which an AI agent searches, compares and can complete purchases on a person’s behalf, usually with the person approving the final order. The agent reads product data, stock, prices and policies directly from stores.',
    },
    {
      q: 'How do I make my online store visible to AI shopping agents?',
      a: 'Give every product complete, accurate data and schema.org Product markup, keep price and stock in sync across your feeds and pages, state shipping and return policies in plain text, keep pages fast, and offer stable APIs for stock and order status.',
    },
    {
      q: 'What is the Agentic Commerce Protocol?',
      a: 'The Agentic Commerce Protocol (ACP) is an open standard from OpenAI and Stripe that lets shoppers buy from merchants inside an AI assistant while the merchant keeps processing the order and the customer relationship. Google has published a similar open standard, the Universal Commerce Protocol.',
    },
    {
      q: 'Do small online stores need to prepare for agentic commerce now?',
      a: 'They should start with the groundwork, because it also improves SEO and conversion today: complete product data, structured data, accurate feeds and clear policies. Agent checkout itself can wait until your e-commerce platform or payment provider supports it.',
    },
  ],
};
