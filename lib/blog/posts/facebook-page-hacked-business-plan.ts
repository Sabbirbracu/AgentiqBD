import { photos } from '../photos';
import type { Post } from '../types';

export const post: Post = {
  slug: 'facebook-page-hacked-business-plan',
  title: 'Your Facebook page could vanish tonight. Could you still sell tomorrow?',
  metaTitle: 'Your Facebook Page Could Vanish Tonight. Are You Ready?',
  excerpt:
    'Years of followers, reviews and customer chats can disappear with one stolen login. A 30-minute protection checklist for Bangladeshi sellers, and what to do if it already happened.',
  category: 'Guides',
  tags: ['Bangladesh', 'Facebook', 'Ecommerce'],
  keywords: ['Facebook page hacked Bangladesh', 'Facebook page hacked what to do', 'recover hacked Facebook business page', 'protect Facebook page', 'f-commerce website Bangladesh'],
  date: '2026-12-05',
  cover: photos.facebookLogin,
  takeaways: [
    'You do not own your Facebook page. You own your customer list, your domain and your website.',
    'Two-factor login for every admin and a second trusted admin take minutes to set up, so do them first.',
    'If you are already hacked, use facebook.com/hacked and Meta’s own forms. Nobody in your inbox can “recover it for a fee”.',
    'Export your customers’ names, numbers and orders every week.',
  ],
  services: ['custom-software', 'workflow-automation'],
  body: [
    {
      type: 'p',
      text: '**If your page disappeared at midnight, what would you have left in the morning?** For many online sellers in Bangladesh the honest answer is: some stock, and a phone full of unread messages from worried customers. The followers, the reviews, the order chats and the ads history all live inside an account that somebody else controls.',
    },
    {
      type: 'p',
      text: 'It often starts with something small. A “copyright violation” message with a link. A former employee who is still an admin. One password used for everything. This is not a reason to leave Facebook, which is where your customers are: ads there can [reach about 64.1 million users in Bangladesh](https://datareportal.com/reports/digital-2027-bangladesh). It is a reason not to keep your whole business there.',
    },
    { type: 'h2', text: 'What you own, and what you only borrow' },
    {
      type: 'compare',
      title: 'If the page goes, what stays?',
      left: { title: 'Gone with the page', items: ['Followers and reach', 'Reviews and comments', 'Order details kept only in Messenger', 'Ad audiences and history'] },
      right: { title: 'Still yours', items: ['Customer list with phone numbers', 'Your own domain and website', 'Order and stock records', 'Original product photos'] },
    },
    { type: 'h2', text: 'The 30-minute protection plan' },
    {
      type: 'timeline',
      title: 'Do this today, in this order',
      unit: 'minutes',
      total: 30,
      ticks: [0, 5, 10, 15, 20, 25, 30],
      rows: [
        { label: 'Two-factor for all admins', start: 0, end: 8, hot: true },
        { label: 'Remove old admins', start: 8, end: 12 },
        { label: 'Add one trusted admin', start: 12, end: 15 },
        { label: 'Save proof of ownership', start: 15, end: 20 },
        { label: 'Export customer numbers', start: 20, end: 30, hot: true },
      ],
      note: 'Times are a guide. If you have many staff on the page, the first step takes longer, and matters more.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '**Turn on two-factor login for every person with access.** One weak admin is enough to lose everything. An authenticator app is safer than SMS.',
        '**Remove people who left.** Check the page access list and the people and partners in Meta Business Suite. They are separate places.',
        '**Add a second admin you truly trust**, so one locked account does not lock out the business.',
        '**Save proof:** page link and ID, ad account ID, payment receipts, trade licence and old screenshots, somewhere outside Facebook.',
        '**Export customers.** Name, phone, area and last order in a sheet you control. Then do it every week.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'The message that steals pages',
      text: '“Your page will be deleted in 24 hours, verify here.” Do not click it. Open Facebook yourself and look at your notifications and Page status there. If nothing shows, delete the message.',
    },
    { type: 'h2', text: 'Already hacked? Do this now' },
    {
      type: 'flow',
      title: 'The first hour',
      nodes: [
        { title: 'Report', text: 'Use Meta’s hacked-account page on a device you normally use.', hot: true },
        { title: 'Stop the money', text: 'Call your bank or card provider and block the card linked to ads.' },
        { title: 'Secure email', text: 'Change the password of the email behind your account and log out other devices.' },
        { title: 'Warn buyers', text: 'Tell customers by SMS or WhatsApp not to pay anyone who messages from the page.' },
      ],
      outcomes: [
        { when: 'You get back in', then: 'Remove unknown admins in the page and in Business Suite, then turn on two-factor.' },
        { when: 'You cannot get in', then: 'Use Meta’s hacked-page form and business support with your proof of ownership.', hot: true },
      ],
    },
    {
      type: 'p',
      text: 'The official address is [facebook.com/hacked](https://www.facebook.com/hacked). Type it yourself. Ignore anyone who offers to recover it for a fee, including “Meta staff” who message you first. People who have just lost a page are exactly who the next scammer looks for.',
    },
    { type: 'h2', text: 'The long-term answer: a home you own' },
    {
      type: 'p',
      text: 'Keep the page for being discovered, and give your business one address nobody can take away: your own domain with a simple store. Customers still find you on Facebook. They order on your site, and the order, the phone number and the stock are saved in your system. If the page goes down, you message your list and keep selling.',
    },
    {
      type: 'p',
      text: 'Our [AI Commerce Launch](/packages/commerce) package builds that from $800, in 2 to 6 weeks. If you are too small for a website today, do the 30-minute plan and keep the sheet; that is the part that matters most. Not sure which you need? Ask us on [WhatsApp](https://wa.me/8801304867542).',
    },
  ],
  faq: [
    {
      q: 'What should I do if my Facebook business page is hacked?',
      a: 'Go to facebook.com/hacked from a device you normally use, block the card linked to your ads, secure the email behind your account and warn customers through another channel. If you cannot log in, use Meta’s hacked-page form and business support with proof that you own the page.',
    },
    {
      q: 'How do I protect my Facebook page from hackers?',
      a: 'Turn on two-factor login for every admin, remove old staff and unknown partners, add one trusted backup admin, never enter your password through a link in a message, and keep proof of ownership outside Facebook.',
    },
    {
      q: 'Do I need a website if I already sell on Facebook?',
      a: 'Not on day one. Once you have regular orders, your own domain and store protect you if the page is lost, keep customer and stock records in your control and make repeat orders easier. Keep using Facebook to be found.',
    },
  ],
};
