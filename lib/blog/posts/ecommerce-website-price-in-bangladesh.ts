import { photos } from '../photos';
import type { Post } from '../types';

/**
 * Price check behind the "six companies" chart (opened 2026-12-03, lowest published online-store price):
 * eomsbd.com 15,000; easytechsolutions.xyz 15,000; rupantok.com 20,000; tos.com.bd 30,000; rhfardin.com 50,000;
 * dcastalia.com 80,000. Custom builds: easytechsolutions 1,30,000–2,50,000, dcastalia from 2,50,000, rhfardin from
 * 3,00,000. Hosting and maintenance ranges: digivateit.com. Re-check these once a year and update the date in the text.
 */
export const post: Post = {
  slug: 'ecommerce-website-price-in-bangladesh',
  title: 'E-commerce website price in Bangladesh 2026: ৳15,000 or ৳3 lakh?',
  metaTitle: 'E-commerce Website Price in Bangladesh 2026',
  excerpt:
    'E-commerce website price in Bangladesh 2026, checked with 6 providers: ৳15,000 to ৳80,000 to start. What you get, hidden costs and what to ask first.',
  category: 'Guides',
  tags: ['Bangladesh', 'Ecommerce', 'Pricing'],
  keywords: [
    'e-commerce site price in Bangladesh 2026',
    'e-commerce website price in Bangladesh 2026',
    'ecommerce website price in Bangladesh',
    'website price in Bangladesh',
    'e-commerce website development cost in Bangladesh',
    'website making cost in Bangladesh',
    'ecommerce website cost Bangladesh 2026',
    'SSLCommerz setup fee',
    'online shop website price BD',
  ],
  date: '2026-12-03',
  cover: photos.thumbWebsitePrice,
  takeaways: [
    'On six Bangladeshi providers’ websites we checked, the lowest price for an online store ran from ৳15,000 to ৳80,000. Custom builds were listed from about ৳1,30,000 to ৳3,00,000 and up.',
    'The build price is only part of it. One payment gateway publishes a ৳25,500 setup fee, which is more than some websites cost.',
    'Most online shoppers in Bangladesh pay cash on delivery, so many new stores can add the gateway later.',
    'Before you pay anyone, get the domain in your name, the yearly cost in writing and the source code in the deal.',
  ],
  services: ['custom-software', 'integrations', 'chatbots'],
  body: [
    {
      type: 'p',
      text: '**In 2026, an e-commerce website in Bangladesh costs from about ৳15,000 for a ready-made template store to ৳3,00,000 or more for a custom build.** Most small sellers will see quotes between ৳15,000 and ৳80,000. Domain, hosting, payment fees and maintenance come on top, and in the first year they can cost more than the website itself.',
    },
    {
      type: 'p',
      text: 'We build online stores, so we have an interest here. This guide is meant to help you even if you never call us. It also says when you should not buy from us.',
    },
    { type: 'photo', photo: photos.clothesShop, caption: 'You would never buy stock without checking the quality. A website deserves the same care.' },
    { type: 'h2', text: 'What providers in Bangladesh charge to start' },
    {
      type: 'p',
      text: 'On 3 December 2026 we opened the price pages of six Bangladeshi providers, from a solo developer to agencies, and wrote down the lowest price each one shows for an online store. The highest starting price was more than five times the lowest.',
    },
    {
      type: 'bars',
      title: 'Lowest published price for an online store, in taka',
      items: [
        { label: 'Provider A', value: 15000 },
        { label: 'Provider B', value: 15000 },
        { label: 'Provider C', value: 20000 },
        { label: 'Provider D', value: 30000 },
        { label: 'Provider E', value: 50000 },
        { label: 'Provider F', value: 80000, hot: true },
      ],
      note: 'Our own check of public price pages on 3 December 2026. We left the names out because this is about the range, not about ranking anyone. Prices change, so ask for a written quote.',
    },
    { type: 'h2', text: 'Why is one website five times the price of another?' },
    {
      type: 'p',
      text: 'Because they are not the same website. “Ecommerce website” can mean a ready-made theme with your logo on it, or a system that runs your orders, stock and couriers.',
    },
    {
      type: 'table',
      head: ['Type', 'Typical price', 'What you usually get', 'Good for'],
      rows: [
        ['Template store', '৳15,000–৳35,000', 'Ready design, product pages, cart, cash on delivery, basic admin', 'Testing an idea, a small catalogue'],
        ['Standard store', '৳30,000–৳1,50,000', 'Your own branding, online payment, courier booking, coupons, reports', 'A page that already sells every day'],
        ['Custom store', '৳1,30,000–৳3,00,000+', 'Built around your process: stock, staff roles, special pricing', 'Several staff, real stock, daily volume'],
      ],
      caption: 'Ranges from the same price pages. Features differ from company to company, so compare lists, not labels.',
    },
    { type: 'photo', photo: photos.comparingLaptop, caption: 'Put quotes side by side by feature. The cheapest one often leaves out courier and payment work.' },
    { type: 'h2', text: 'The costs that are often missing from the quote' },
    {
      type: 'table',
      head: ['Cost', 'How much', 'When'],
      rows: [
        ['Payment gateway setup', '৳25,500, non-refundable (SSLCOMMERZ Basic plan)', 'Once'],
        ['Payment gateway fee', '2.5% of each successful payment, 3.5% for AMEX. Also applies to bKash and Nagad paid through it', 'Every online sale'],
        ['.com.bd domain', '৳700 to register, ৳1,020 to renew, plus VAT', 'Every year'],
        ['Hosting', '৳3,000–৳10,000 for shared hosting', 'Every year'],
        ['Maintenance', '৳10,000–৳85,000', 'Every year'],
        ['Cash-on-delivery charge', '1% of the cash collected, after the delivery charge (Steadfast)', 'Every COD parcel'],
      ],
      caption: 'Hosting and maintenance are ranges published by a local agency in 2026. Check every figure with the provider before you decide.',
    },
    {
      type: 'p',
      text: 'Official sources: [SSLCOMMERZ pricing](https://sslcommerz.com/pricing/), [BTCL domain prices reported by BSS](https://www.bssnews.net/news/350126) and [Steadfast terms](https://www.steadfast.com.bd/terms-and-condition).',
    },
    { type: 'h2', text: 'Example: how a ৳30,000 website becomes ৳1,03,200' },
    {
      type: 'bars',
      title: 'First-year cost of a ৳30,000 store with online payment, in taka',
      items: [
        { label: 'Building the website', value: 30000 },
        { label: 'Payment fees (2.5%)', value: 30000, hot: true },
        { label: 'Gateway setup', value: 25500, hot: true },
        { label: 'Maintenance', value: 12000 },
        { label: 'Hosting', value: 5000 },
        { label: '.com.bd domain', value: 700 },
      ],
      note: 'An example, not a quote. It assumes ৳1,00,000 a month in online payments, so ৳2,500 a month in fees. VAT, courier and advertising are not included.',
    },
    { type: 'photo', photo: photos.budgetCalculator, caption: 'Add up the first year before you compare any two quotes.' },
    { type: 'h2', text: 'The easiest way to save money: wait with the gateway' },
    {
      type: 'p',
      text: 'In a Bangladesh Bureau of Statistics survey, [86.8% of online shoppers had used cash on delivery](https://en.ittefaq.com.bd/16795/online-shoppers-growing-in-dhaka) and only 13.9% mobile money. If your customers are the same, open with cash on delivery and a normal bKash or Nagad merchant payment. Add the gateway when enough customers ask to pay online. In the example above, that takes ৳55,500 of gateway costs out of the first year. bKash and Nagad have their own merchant charges, so ask them for the current rate.',
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'Ask for it in the plan, not in the price',
      text: 'Tell the developer you want to add a gateway later. A well-built store can take it without a rebuild. If they say it must be done now or never, ask why.',
    },
    { type: 'h2', text: 'Do you need a website yet?' },
    {
      type: 'compare',
      title: 'Be honest about your stage',
      left: { title: 'Not yet', items: ['A few orders a week', 'You are still testing products', 'One person can answer every message', 'The money is needed for stock'] },
      right: { title: 'Yes, it is time', items: ['You lose orders in the inbox', 'Staff copy addresses by hand', 'Customers ask for your website', 'You pay for ads every month'] },
      note: 'If you are in the left column, keep the money. A free Google Sheet and saved replies will do the job for now.',
    },
    { type: 'h2', text: 'Copy this message and send it to every developer' },
    {
      type: 'p',
      text: 'Send the same ten questions to three companies on WhatsApp. The answers will tell you more than the price will.',
    },
    {
      type: 'code',
      lang: 'text',
      caption: 'Bangla version',
      code: `আসসালামু আলাইকুম।
আমি একটি ই-কমার্স সাইট বানাতে চাই।
দাম বলার আগে দয়া করে এই প্রশ্নগুলোর উত্তর দিন:

১. মোট খরচ কত, আর তার মধ্যে কী কী থাকছে?
২. ডোমেইন ও হোস্টিং কার নামে কেনা হবে?
৩. দ্বিতীয় বছর থেকে প্রতি বছর কত দিতে হবে?
৪. পেমেন্ট গেটওয়ে সেটআপ ফি কি ধরা আছে?
৫. কুরিয়ার বুকিং কি ওয়েবসাইট থেকেই হবে?
৬. সোর্স কোড ও পাসওয়ার্ড কি আমি পাব?
৭. পণ্য আপলোড কে করবে, কয়টি পর্যন্ত?
৮. চালু হওয়ার পর কত দিন ফ্রি সাপোর্ট?
৯. ব্যাকআপ কত দিন পরপর নেওয়া হয়?
১০. আপনাদের বানানো ৩টি চালু সাইটের লিংক দিন।`,
    },
    {
      type: 'code',
      lang: 'text',
      caption: 'English version',
      code: `Hello, I want to build an ecommerce website.
Before you quote, please answer these:

1. What is the total cost, and what does it include?
2. In whose name will the domain and hosting be bought?
3. What do I pay each year from the second year?
4. Is the payment gateway setup fee included?
5. Can we book couriers from the website itself?
6. Will I get the source code and admin passwords?
7. Who uploads the products, and how many?
8. How long is free support after launch?
9. How often do you take backups?
10. Please send links to 3 live sites you built.`,
    },
    { type: 'photo', photo: photos.ownerReading, caption: 'A clear written answer to all ten is worth more than a discount.' },
    { type: 'h2', text: '5 warning signs before you pay' },
    {
      type: 'list',
      ordered: true,
      items: [
        '**The domain will be in their name.** Then your brand belongs to them. Walk away, or change it in writing.',
        '**Full payment in advance.** Pay in steps, each one after you have seen something working.',
        '**“Free hosting forever.”** Someone pays for it. Ask what happens when they stop.',
        '**No live site to show.** Screenshots are not proof. Open the sites on your own phone and place a test order.',
        '**No price for year two.** A cheap first year can hide an expensive renewal.',
      ],
    },
    {
      type: 'p',
      text: 'Already stuck with someone who stopped replying? Read [what to do when a developer disappears](/blog/developer-disappeared-software-project-rescue).',
    },
    { type: 'h2', text: 'Where our own price sits' },
    {
      type: 'p',
      text: 'Our [AI Commerce Launch](/packages/commerce) package costs **$800 to $3,000** and usually takes two to six weeks. It includes the store, bKash, Nagad and card payment integration, courier booking, AI product search and an AI support assistant. The gateway company’s own fees are separate, as they are with everyone.',
    },
    {
      type: 'p',
      text: 'So we are not the cheapest. If your budget is ৳30,000 and you need a simple catalogue, a good template store is the better choice, and the ten questions above will help you find one. If orders, couriers and customer messages are eating your day, start with our free [48-hour AI business audit](/packages/audit). You will get a clear plan, whether or not you build with us.',
    },
  ],
  faq: [
    {
      q: 'What is the price of an ecommerce website in Bangladesh?',
      a: 'In December 2026, six Bangladeshi providers we checked listed starting prices between ৳15,000 and ৳80,000 for an online store. Custom builds were listed from about ৳1,30,000 to ৳3,00,000 and more. Domain, hosting, payment fees and maintenance are usually extra.',
    },
    {
      q: 'What is the yearly cost of running an ecommerce website in Bangladesh?',
      a: 'Plan for hosting, domain renewal and maintenance every year. Published ranges are about ৳3,000 to ৳10,000 for shared hosting and ৳10,000 to ৳85,000 for maintenance, plus ৳1,020 and VAT to renew a .com.bd domain. Payment fees depend on your online sales.',
    },
    {
      q: 'How much does SSLCOMMERZ cost for a new online store?',
      a: 'In December 2026 the SSLCOMMERZ pricing page lists a Basic plan with a one-time, non-refundable setup fee of ৳25,500 and a fee of 2.5% per successful transaction, or 3.5% for AMEX. The rate covers cards, bKash, Nagad and Rocket. Confirm the current price with SSLCOMMERZ.',
    },
    {
      q: 'Can I start an online store in Bangladesh without a payment gateway?',
      a: 'Yes. Many stores start with cash on delivery and a bKash or Nagad merchant payment, then add a gateway later. In a Bangladesh Bureau of Statistics survey, 86.8% of online shoppers had used cash on delivery.',
    },
    {
      q: 'Who should own the domain and the source code?',
      a: 'You should. Register the domain and hosting in your own name or your company’s name, keep the admin passwords, and have the handover of the source code written into the agreement before you make the first payment.',
    },
  ],
};
