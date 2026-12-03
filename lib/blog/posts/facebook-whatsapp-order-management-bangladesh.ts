import { photos } from '../photos';
import type { Post } from '../types';

export const post: Post = {
  slug: 'facebook-whatsapp-order-management-bangladesh',
  title: 'Losing orders in Messenger and WhatsApp? How Bangladeshi online sellers can fix it',
  metaTitle: 'Facebook & WhatsApp Order Management for BD Online Sellers',
  excerpt:
    'Orders buried in the inbox, wrong items delivered, cash-on-delivery parcels coming back. A practical order system for Facebook and WhatsApp sellers in Bangladesh, step by step.',
  category: 'Guides',
  tags: ['Bangladesh', 'Ecommerce', 'WhatsApp'],
  keywords: [
    'Facebook order management Bangladesh',
    'WhatsApp order management system',
    'f-commerce Bangladesh',
    'online business software Bangladesh',
    'cash on delivery return Bangladesh',
    'Messenger order automation',
  ],
  date: '2026-12-13',
  cover: photos.parcels,
  takeaways: [
    'The inbox is a place to talk, not a place to store orders. Every confirmed order needs one row in one list.',
    'In a BBS survey, 86.8% of online shoppers in Bangladesh used cash on delivery, so confirming before dispatch matters more than any payment gateway.',
    'The most common complaint was goods not delivered as ordered. A written order summary in the chat helps prevent it.',
    'Start with a free sheet and saved replies; move to software when you have several staff, real stock and too many orders to check by hand.',
  ],
  services: ['custom-software', 'workflow-automation', 'chatbots'],
  body: [
    {
      type: 'p',
      text: '**To stop losing Facebook and WhatsApp orders, move each confirmed order out of the chat and into one order list, with a fixed format, a status and a confirmation step before the courier collects it.** You can do it with a spreadsheet today. Software makes it faster later, but the habit comes first.',
    },
    {
      type: 'p',
      text: 'If you sell through a page, this will sound familiar. A customer sends a screenshot, then the size, then the address two hours later, then “apu, colour ta change korben?” Someone on your team replies from a different phone. The parcel leaves with the first colour. It comes back, and you pay the courier anyway.',
    },
    { type: 'h2', text: 'What the national numbers say' },
    {
      type: 'bars',
      title: 'How online shoppers in Bangladesh pay',
      unit: '%',
      items: [
        { label: 'Cash on delivery', value: 86.8, hot: true },
        { label: 'Mobile money (bKash, Nagad)', value: 13.9 },
        { label: 'Debit or credit card', value: 3.1 },
        { label: 'Internet banking', value: 1.1 },
      ],
      note: 'Share of online shoppers using each method; the shares add to more than 100%. Bangladesh Bureau of Statistics, ICT Access and Use Survey 2024–25, reported by BSS in June 2026.',
      source: { label: 'The Daily Ittefaq', href: 'https://en.ittefaq.com.bd/16795/online-shoppers-growing-in-dhaka' },
    },
    {
      type: 'bars',
      title: 'What went wrong, among shoppers who had a problem',
      unit: '%',
      items: [
        { label: 'Not delivered as ordered', value: 50.7, hot: true },
        { label: 'Poor product quality', value: 44.8 },
        { label: 'Delayed delivery', value: 19.3 },
        { label: 'Higher price than quoted', value: 9.7 },
      ],
      note: 'In the same survey, 11.4% of online shoppers reported a problem.',
      source: { label: 'The Daily Ittefaq', href: 'https://en.ittefaq.com.bd/16795/online-shoppers-growing-in-dhaka' },
    },
    {
      type: 'p',
      text: 'Put the two charts together. Most buyers pay at the door, so they can refuse at the door. And the top complaint is getting something different from what was ordered. In a cash-on-delivery business an unclear order is an expensive mistake, and it is one of the cheapest to fix.',
    },
    { type: 'h2', text: 'The order flow that works' },
    {
      type: 'flow',
      title: 'From “price koto?” to delivered',
      nodes: [
        { title: 'Chat', text: 'Answer price, size and stock questions with saved replies.' },
        { title: 'Order summary', text: 'Send one message with item, size, colour, total, address and phone. The customer replies “confirm”.', hot: true },
        { title: 'Order list', text: 'Copy the confirmed order into one shared list with an order number.' },
        { title: 'Pre-dispatch check', text: 'Call or message new customers and high-value orders before packing.', hot: true },
        { title: 'Courier', text: 'Book the parcel, save the tracking number beside the order, and send it to the customer.' },
      ],
      outcomes: [
        { when: 'Delivered', then: 'Match the courier payment to the order. Ask for a review.' },
        { when: 'Returned', then: 'Write down the reason, put the item back in stock, mark the number.', hot: true },
      ],
    },
    { type: 'h3', text: 'Copy this order summary' },
    {
      type: 'code',
      lang: 'text',
      caption: 'Save it as a quick reply',
      code: `Order #1042
Item: Cotton panjabi
Size: 42   Colour: Navy   Qty: 1
Price: 1,450 + delivery 70 = 1,520 BDT
Name:
Phone:
Full address (area, thana, district):
Payment: Cash on delivery

Reply CONFIRM if everything is correct.`,
    },
    {
      type: 'p',
      text: 'The prices are only a sample. The important part is that the customer sees the size, the colour and the full total including delivery, and agrees in writing.',
    },
    { type: 'photo', photo: photos.dhakaStreet, caption: 'Every failed delivery makes this trip twice. Confirm before the parcel leaves.' },
    { type: 'h2', text: 'How to reduce cash-on-delivery returns' },
    {
      type: 'list',
      ordered: true,
      items: [
        '**Confirm every first-time customer** by call or message before packing.',
        '**Ask for the delivery charge in advance** through bKash or Nagad for high-value, customised or far-away orders. Explain the reason politely and say how refunds work.',
        '**Keep a return reason for each failed parcel.** After 30 returns you will see a pattern: one product, one area, one courier or one unclear photo.',
        '**Send a message on delivery day** so the customer has the cash ready and picks up the rider’s call.',
        '**Show the real product.** Your own photos and a measurement chart do work that no software can do for you.',
      ],
    },
    { type: 'h2', text: 'Sheet, ready-made software or your own system?' },
    {
      type: 'table',
      head: ['Stage', 'Use', 'Move on when'],
      rows: [
        ['Just you, a few orders a day', 'Google Sheet, saved replies, courier app', 'You forget to update the sheet'],
        ['Two or three staff on the inbox', 'A shared inbox tool with a ready-made order panel', 'Stock and orders stop matching'],
        ['Daily volume, several couriers, real stock', 'An ecommerce site with order, stock and courier in one place', 'You need rules no ready-made tool supports'],
        ['Wholesale plus retail, or several branches', 'Custom business software', 'You are here already; plan it in phases'],
      ],
    },
    {
      type: 'p',
      text: 'Our guide on [when a spreadsheet is no longer enough for inventory](/blog/inventory-software-vs-spreadsheets) covers the stock side in more detail.',
    },
    { type: 'h2', text: 'What can be automated safely?' },
    {
      type: 'compare',
      leftIs: 'human',
      title: 'Let software do the repeating, keep people for the selling',
      left: { title: 'Keep with a person', items: ['Complaints and refunds', 'Bargaining and bulk prices', 'Angry or confused customers', 'Anything the stock list cannot answer'] },
      right: { title: 'Automate', items: ['Price, size and delivery-charge questions', 'Collecting the order details in the right format', 'Creating the order and reducing stock', 'Tracking updates and delivery-day reminders'] },
      note: 'Use the official Messenger and WhatsApp Business platforms. Unofficial bots that log in as your phone can get the number banned.',
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'Want to see what this would look like for your page?',
      text: 'Message us on [WhatsApp](https://wa.me/8801304867542) with how many orders you handle and where they get stuck. If a Google Sheet is enough, we will say so. If you are ready for your own store with orders, stock and courier together, see [AI Commerce Launch](/packages/commerce).',
    },
  ],
  faq: [
    {
      q: 'How do I manage Facebook and WhatsApp orders in one place?',
      a: 'Send every buyer a written order summary, ask them to confirm it, then record the confirmed order in one shared list with an order number, status and tracking number. A Google Sheet is enough at first; later an ecommerce or order management system can collect the orders automatically.',
    },
    {
      q: 'How can I reduce cash on delivery returns in Bangladesh?',
      a: 'Confirm first-time customers before packing, show the full price with delivery charge in writing, take the delivery charge in advance for risky orders, message the customer on delivery day and record the reason for every return so you can fix the pattern behind it.',
    },
    {
      q: 'What share of online shoppers in Bangladesh use cash on delivery?',
      a: '86.8 percent of online shoppers used cash on delivery according to the Bangladesh Bureau of Statistics ICT survey for 2024–25, as reported by BSS in June 2026. Mobile money such as bKash and Nagad was used by 13.9 percent.',
    },
    {
      q: 'Can a chatbot take orders on Messenger or WhatsApp?',
      a: 'Yes. Through the official Messenger and WhatsApp Business platforms, a chatbot can answer price and size questions, collect the order details, create the order and send tracking updates. Complaints, refunds and bargaining should still go to a person.',
    },
  ],
};
