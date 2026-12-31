import { photos } from '../photos';
import type { Post } from '../types';

// Rewritten 2026-12-31 for shop owners anywhere who sell only offline (owner's brief: short, no country focus, leads to the
// online store offer). Facts checked at the source: The Daily Star, May 2020 (tenfold online sales, said about the
// pandemic); Technologue.id, 17 Mar 2025 (suhoor sales 10.5x, seller orders 2x on average); Khaleej Times 2026 (4am
// surge); Gulf News, Oct 2026 (8 Feb, Eid 9 or 10 March; some countries are a day later).
export const post: Post = {
  slug: 'ramadan-sale-2027-online-store',
  title: 'Still 100% offline? One Ramadan, online sales jumped 10x while shops slept',
  metaTitle: 'Ramadan Sale 2027: Still 100% Offline?',
  excerpt:
    'A boutique owner, a sales jump before dawn and a simple plan to get your online store ready in time for your Ramadan sale 2027.',
  category: 'Guides',
  tags: ['E-commerce', 'Ramadan 2027', 'Small business'],
  keywords: [
    'Ramadan sale 2027',
    'online store for Ramadan',
    'increase Ramadan sales',
    'Ramadan ecommerce',
    'offline shop to online store',
    'Eid sale online store',
  ],
  date: '2026-12-31',
  cover: photos.thumbRamadanSale,
  offer: 'online-stores',
  takeaways: [
    'On two big marketplaces, sales in the hour before dawn were 10.5 times higher in Ramadan than on ordinary days.',
    'A shop that sells only offline misses all of those orders, every night of the month.',
    'Ramadan 2027 is expected to begin around 8 or 9 February. A small store started in early January can be ready.',
  ],
  services: ['custom-software', 'chatbots'],
  body: [
    {
      type: 'p',
      text: 'Rojina Akter Khanam ran a fashion boutique called Rose by Nizhu. For a long time she had been meaning to build a website. But her customers never bought much online. They liked to come to the shop. So the website could wait.',
    },
    { type: 'p', text: 'Then came 2020. Shops had to close in the weeks before Eid, the time of year a boutique waits for. This is [what she told a newspaper](https://www.thedailystar.net/lifestyle/cover-story/news/eid-2020-1901848):' },
    { type: 'quote', text: 'After the pandemic hit, my online sales have increased ten folds.', cite: 'Rojina Akter Khanam, owner of Rose by Nizhu, May 2020' },
    {
      type: 'p',
      text: '**It took a pandemic to show her how many people would buy online. You can find out this Ramadan, with your shop still open.**',
    },
    { type: 'h2', text: 'People buy while your shop is asleep' },
    {
      type: 'p',
      text: 'Think about your own nights in Ramadan. Iftar, prayers, family. Then a quiet hour with a phone in your hand. Somebody remembers that the children still need clothes for Eid.',
    },
    {
      type: 'p',
      text: 'In Ramadan 2025, the Indonesian marketplaces Tokopedia and TikTok Shop looked at their sales during suhoor, the meal before dawn. They were 10.5 times higher than at the same hour on an ordinary day. In Dubai, delivery apps see a [surge in 4am orders](https://www.khaleejtimes.com/ramadan/how-dubai-residents-shop-online-holy-month-careem-noon).',
    },
    {
      type: 'bars',
      title: 'Online sales at suhoor',
      unit: 'x',
      items: [
        { label: 'Ordinary day', value: 1 },
        { label: 'Ramadan 2025', value: 10.5, hot: true },
      ],
      note: 'The companies’ own figure, from a campaign with discounts and free delivery. Sellers who joined it got twice as many orders on average.',
      source: { label: 'Technologue.id, March 2025', href: 'https://technologue.id/selama-ramadan-ini-waktu-belanja-online-paling-favorit-di-tokopedia' },
    },
    { type: 'photo', photo: photos.shopClosing, caption: 'The shutter goes down. Your customers are still awake.' },
    { type: 'h2', text: 'Will you sell 10 times more?' },
    {
      type: 'p',
      text: 'Nobody honest can promise you that. It depends on your products, your prices and how many people know you. But we can tell you exactly what an offline shop sells after it closes: nothing. Every night, for a whole month.',
    },
    {
      type: 'compare',
      title: 'The same shop, two ways to sell',
      left: { title: 'Only the shop', items: ['Sells until closing time', 'Reaches people who live nearby', '“Do you have this in medium?” means a trip', 'A crowd before Eid, and some people give up'] },
      right: { title: 'The shop and an online store', items: ['Takes orders after iftar and at suhoor', 'Reaches everyone your courier can reach', 'Sizes, prices and stock are on the page', 'Orders are waiting when you open'] },
    },
    { type: 'photo', photo: photos.womenSmallShop, caption: 'Keep the shop. Give it a second door.' },
    { type: 'h2', text: 'Is there still time before Ramadan 2027?' },
    {
      type: 'p',
      text: 'Yes, but not much. Around the world, Ramadan is expected to begin [around 8 or 9 February 2027](https://gulfnews.com/uae/when-will-ramadan-2027-begin-uae-astronomers-share-latest-moon-sighting-forecasts-1.500705567), with Eid al-Fitr between 9 and 11 March. The exact day depends on the moon and on your country. From New Year, that is a little over five weeks.',
    },
    {
      type: 'timeline',
      title: 'From New Year to Eid, if you start now',
      unit: 'week',
      total: 10,
      ticks: [0, 2, 4, 6, 8, 10],
      rows: [
        { label: 'Photos, prices, sizes', start: 0, end: 1 },
        { label: 'Build your store', start: 1, end: 4 },
        { label: 'Test with real orders', start: 4, end: 5 },
        { label: 'Ramadan sale', start: 5, end: 10, hot: true },
      ],
      note: 'An example for a small store that starts on 1 January, in rounded weeks. Larger stores can take six weeks to build.',
    },
    { type: 'p', text: 'You don’t need every product online. Pick your 20 best sellers and take good photos in daylight. Then ask a friend to buy something from their own phone. If they get stuck, your customers will too.' },
    { type: 'h2', text: 'The 2027 offer: your own store, from $800' },
    {
      type: 'p',
      text: 'You get a catalogue, a cart, a short checkout, one payment method and one courier connected. Usually live in 2 to 6 weeks. It starts with a free audit of how you sell today, open until 31 January 2027. [See what is included](/offers/online-stores).',
    },
    { type: 'p', text: 'Rojina had wanted that website for a long time. Most shop owners do. This year, don’t wait for a crisis to give you a reason.' },
  ],
  faq: [
    {
      q: 'When is Ramadan 2027?',
      a: 'Ramadan 2027 is expected to begin around 8 or 9 February 2027, and Eid al-Fitr is expected between 9 and 11 March. The exact dates depend on the moon sighting and can differ by a day or so between countries.',
    },
    {
      q: 'Can I get an online store ready before Ramadan 2027?',
      a: 'A small store can take as little as two weeks once your products, photos and payment account are ready. Larger stores take up to six weeks, so start in early January. Payment providers and couriers approve accounts at their own speed.',
    },
    {
      q: 'How much does an online store cost?',
      a: 'At Agentiq BD, a launch-ready store starts from $800 and a fuller one goes up to $3,000. Domain, hosting, payment and courier charges are separate and listed in your quote.',
    },
    {
      q: 'Do I have to close my physical shop to sell online?',
      a: 'No. The store works beside your shop. Customers can look online and buy in person, or order at night when the shop is closed.',
    },
  ],
};
