import { photos } from '../photos';
import type { Post } from '../types';

// Dates checked 2026-12-31: Ramadan likely 9 Feb and Eid 11 Mar (Islamic Foundation schedule, Prothom Alo); the 2027
// government holiday list marks 10 March. Eid-ul-Fitr 2026 was 21 March. All depend on the moon sighting.
export const post: Post = {
  slug: 'eid-2027-online-shop-checklist-bangladesh',
  title: 'Eid comes about 10 days earlier in 2027. Is your online shop ready?',
  metaTitle: 'Eid 2027 Checklist for Online Shops in BD',
  excerpt:
    'Ramadan is expected on 9 February 2027 and Eid around 10 or 11 March. A week-by-week checklist for online shops and Facebook sellers in Bangladesh.',
  category: 'Guides',
  tags: ['E-commerce', 'Bangladesh', 'Small business'],
  keywords: [
    'Eid 2027 Bangladesh',
    'Eid 2027 online shop',
    'Ramadan 2027 Bangladesh business',
    'online business checklist Bangladesh',
    'Facebook seller Bangladesh Eid',
    'ecommerce Bangladesh 2027',
  ],
  date: '2027-01-04',
  cover: photos.thumbEid,
  takeaways: [
    'Ramadan is likely to begin on 9 February 2027, and Eid-ul-Fitr is expected on 10 or 11 March, depending on the moon.',
    'That is about 10 days earlier than in 2026, so last year’s calendar will make you late.',
    'Order stock and packaging in January. Finish all website changes before Ramadan starts.',
    'Publish your last safe order date for Dhaka and for other districts, and stick to it.',
  ],
  services: ['custom-software', 'chatbots'],
  body: [
    {
      type: 'p',
      text: '**Eid-ul-Fitr 2027 is expected on 10 or 11 March in Bangladesh, about 10 days earlier than in 2026.** Ramadan is [likely to begin on 9 February](https://en.prothomalo.com/bangladesh/134qyzz16q), according to the schedule from the Islamic Foundation. Both dates depend on the moon. If you sell online, your preparation month is January.',
    },
    {
      type: 'timeline',
      title: 'Ten weeks from New Year to Eid',
      unit: 'week',
      total: 10,
      ticks: [0, 2, 4, 6, 8, 10],
      rows: [
        { label: 'Stock and packaging', start: 0, end: 4 },
        { label: 'Website and payment fixes', start: 0, end: 5 },
        { label: 'Ramadan', start: 5.5, end: 9.8 },
        { label: 'Busiest selling weeks', start: 6.5, end: 8.7, hot: true },
        { label: 'Last orders, then support', start: 8.7, end: 10 },
      ],
      note: 'Weeks counted from 1 January 2027. The busiest weeks are our estimate, so check them against your own sales from last year.',
    },
    { type: 'h2', text: 'January: get the shop ready' },
    {
      type: 'list',
      items: [
        '**Look at last Eid’s orders.** Find your ten best sellers, the sizes that ran out and the areas with the most returns.',
        '**Order stock early.** Suppliers and tailors fill up before Ramadan. Agree the delivery dates in writing.',
        '**Buy packaging now.** Nobody remembers tape and poly bags until the night they run out.',
        '**Fix your product information.** Every product needs its price, sizes, fabric and a real photo. Each missing detail becomes an inbox message.',
        '**Start your account applications.** Payment gateways and couriers approve accounts on their own schedule.',
      ],
    },
    { type: 'photo', photo: photos.clothesShop, caption: 'Online buyers cannot touch the fabric, so the product page has to answer for it.' },
    { type: 'h2', text: 'Before 9 February: test everything' },
    {
      type: 'steps',
      items: [
        { title: 'Place an order from your own phone', text: 'Use mobile data, not Wi-Fi. Time it. If you get annoyed, so will your customers.' },
        { title: 'Pay with every method you offer', text: 'Then refund one of the payments, because you will need to know how.' },
        { title: 'Count your inbox', text: 'How many messages can one person answer in an hour? Compare that with your busiest day last year.' },
        { title: 'Protect your page', text: 'Turn on two-factor login and remove old admins. Our [Facebook page protection plan](/blog/facebook-page-hacked-business-plan) takes 30 minutes.' },
        { title: 'Stop changing things', text: 'No new website features once Ramadan starts. Fix problems only.' },
      ],
    },
    { type: 'h2', text: 'During Ramadan: protect every order' },
    {
      type: 'p',
      text: 'Expect messages at unusual hours, late at night and before sehri. Decide now who answers and when. If nobody can, set up an automatic reply that gives the price, the delivery charge and the time a person will be back.',
    },
    { type: 'p', text: 'Cash on delivery brings another problem: people who order and then do not take the parcel. Confirm each order by call or message before you hand it to the courier.' },
    { type: 'quote', text: 'Assalamu alaikum [name], this is [shop]. You ordered [product], size [size], total [amount] taka including delivery. Shall we send it to [address]? Reply YES to confirm.' },
    { type: 'photo', photo: photos.parcels, caption: 'One confirmation message costs far less than a returned parcel.' },
    { type: 'h2', text: 'Set your last order date' },
    {
      type: 'p',
      text: 'Couriers slow down as Eid gets close, and the public holidays begin before Eid day. Ask your courier for its cut-off dates in writing. Then choose dates that are two days earlier and put them everywhere.',
    },
    {
      type: 'table',
      head: ['Where', 'Example last order date', 'Your date'],
      rows: [
        ['Other districts', '1 March', 'Courier’s date minus 2 days'],
        ['Dhaka and nearby', '4 March', 'Courier’s date minus 2 days'],
        ['Made to order', '20 February', 'Your tailor’s date minus 3 days'],
      ],
      caption: 'Example dates only. Confirm with your own courier and supplier.',
    },
    { type: 'h2', text: 'After Eid' },
    {
      type: 'p',
      text: 'Keep the phone numbers of everyone who bought and agreed to hear from you. Pohela Boishakh is on 14 April, and Eid-ul-Adha is expected around 17 May. Selling again to someone who trusts you is easier than finding a stranger.',
    },
    { type: 'h2', text: 'Is there still time to launch a website?' },
    {
      type: 'p',
      text: 'A simple store, yes, if you start in the first half of January with your products and photos ready. Ours take two to six weeks. If you are starting in late January, keep selling on Facebook, fix your order process and launch after Eid. A new website in the middle of Ramadan helps nobody.',
    },
    {
      type: 'p',
      text: 'Wondering about cost first? See [e-commerce website prices in Bangladesh](/blog/ecommerce-website-price-in-bangladesh). To find out what would help most before Eid, book the free audit on our [2027 online store offer](/offers/online-stores).',
    },
  ],
  faq: [
    {
      q: 'When is Eid-ul-Fitr 2027 in Bangladesh?',
      a: 'Eid-ul-Fitr 2027 is expected on 10 or 11 March in Bangladesh. The final date depends on the moon sighting and is announced by the National Moon Sighting Committee.',
    },
    {
      q: 'When does Ramadan 2027 start in Bangladesh?',
      a: 'Ramadan is likely to begin on 9 February 2027 in Bangladesh, according to the Islamic Foundation’s schedule. The date is confirmed after the moon is sighted.',
    },
    {
      q: 'When should online shops in Bangladesh start preparing for Eid 2027?',
      a: 'Start in early January. Order stock and packaging first, then finish website and payment changes before Ramadan begins in February, so your team can spend the busy weeks on orders.',
    },
  ],
};
