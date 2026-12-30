import { photos } from '../photos';
import type { Post } from '../types';

// Prices read from each vendor's own pricing page on 2026-12-29 (heyrosie.com, goodcall.com, smith.ai, ruby.com). Recheck every quarter.
export const post: Post = {
  slug: 'ai-receptionist-cost',
  title: 'Same 150 calls, $79 or $1,770: what an AI receptionist really costs in 2026',
  metaTitle: 'AI Receptionist Cost: $79 or $1,770 a Month?',
  excerpt:
    'We priced the same 150 calls a month with Rosie, Goodcall, Smith.ai and Ruby. See the real AI receptionist cost, the extra fees and which plan fits you.',
  category: 'Guides',
  tags: ['Voice AI', 'Small business', 'Pricing'],
  keywords: [
    'AI receptionist cost',
    'AI receptionist pricing',
    'how much does an AI receptionist cost',
    'AI answering service cost',
    'Smith.ai pricing',
    'Rosie AI pricing',
    'Goodcall pricing',
    'virtual receptionist cost',
  ],
  date: '2026-12-29',
  cover: photos.thumbReceptionistCost,
  takeaways: [
    'Ready-made AI receptionists start at about $49 to $79 a month. A live human service starts at about $250.',
    'For the same 150 three-minute calls, published prices ran from $79 to $1,770 a month.',
    'Vendors bill in three ways: per minute, per call or per unique caller. Long calls and repeat callers change which one is cheapest.',
    'Check the overage price and which features sit on the higher plan before you compare the headline number.',
  ],
  services: ['voice', 'ai-agents'],
  body: [
    {
      type: 'p',
      text: '**An AI receptionist costs a US small business about $49 to $300 a month in 2026 for a ready-made app, based on the published plans of Rosie, Goodcall and Smith.ai.** Heavier call volumes and done-for-you plans go to $500 and up. A live human answering service such as Ruby starts at about $250 a month for only 50 minutes.',
    },
    {
      type: 'p',
      text: 'Those numbers are hard to compare, because each company counts something different. So we took one ordinary month of calls and priced it with all four. We do not sell any of these products and none of the links below pay us.',
    },
    { type: 'h2', text: 'The same 150 calls, priced four ways' },
    {
      type: 'p',
      text: 'Our example business gets 150 calls a month that need answering, at three minutes each. That is 450 minutes, or about five calls a day.',
    },
    {
      type: 'bars',
      title: 'Monthly price for 150 three-minute calls',
      prefix: '$',
      items: [
        { label: 'Goodcall Starter (AI)', value: 79, hot: true },
        { label: 'Rosie Scale (AI)', value: 149, hot: true },
        { label: 'Smith.ai Pro (AI)', value: 270, hot: true },
        { label: 'Ruby, 500 minutes (people)', value: 1770 },
      ],
      note: 'The smallest published plan that covers the example, month to month, before tax. Prices read on December 29, 2026. Goodcall assumes no more than 100 different callers.',
    },
    {
      type: 'p',
      text: 'The human service costs far more because a trained person is on the line. For upset callers, or when one lost client is worth thousands, that can be money well spent.',
    },
    { type: 'photo', photo: photos.supportAgent, caption: 'With a live service, you pay for a person’s time by the minute.' },
    { type: 'h2', text: 'AI receptionist pricing, plan by plan' },
    {
      type: 'table',
      head: ['Service', 'Small plan', 'Middle plan', 'Large plan'],
      rows: [
        ['[Rosie](https://heyrosie.com/pricing)', '$49 for 250 minutes', '$149 for 1,000 minutes', '$299 for 2,000 minutes'],
        ['[Goodcall](https://www.goodcall.com/pricing)', '$79 for 100 callers', '$129 for 500 callers', '$299 for 2,000 callers'],
        ['[Smith.ai](https://smith.ai/pricing/ai-receptionist)', '$50 for 25 calls', '$270 for 150 calls', '$500 for 300 calls'],
        ['[Ruby](https://www.ruby.com/pricing/) (people)', '$255 for 50 minutes', '$740 for 200 minutes', '$1,770 for 500 minutes'],
      ],
      caption: 'Published monthly prices on December 29, 2026. Smith.ai and Ruby also sell sizes in between, such as 75 calls for $150. Goodcall counts different people, however often each one calls. Vendors change prices often, so open the links before you decide.',
    },
    { type: 'h2', text: 'Which one is cheapest for your call volume?' },
    {
      type: 'table',
      head: ['Calls a month (3 minutes each)', 'Rosie', 'Goodcall', 'Smith.ai'],
      rows: [
        ['60', '$49', '$79', '$150'],
        ['150', '$149', '$79', '$270'],
        ['500', '$299', '$129', '$800'],
      ],
      caption: 'Our calculation from the published plans. Goodcall assumes about 1.5 calls per customer, the ratio on its own pricing page. If every caller is new, it costs more.',
    },
    {
      type: 'p',
      text: 'The cheapest name on this table is not automatically the best one. Smith.ai includes a route to a human when the AI gets stuck. Rosie books directly into your calendar only from the $149 plan. **Compare the plan that does the job you need, not the entry price.**',
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'Find your number in five minutes',
      text: 'Open last month’s phone bill or call log. Write down three things: calls you missed, average minutes per call, and how many different people called. Those three numbers decide your plan.',
    },
    { type: 'photo', photo: photos.budgetCalculator, caption: 'Use your own call log. Your busiest month matters more than your average one.' },
    { type: 'h2', text: 'Five costs that are easy to miss' },
    {
      type: 'steps',
      items: [
        { title: 'Overage', text: 'Smith.ai charges $3.00 for each extra call on its $50 plan. Goodcall charges 79¢ for each extra customer on its $79 plan. If a vendor does not publish the figure, ask.' },
        { title: 'The feature you need is one plan up', text: 'Booking, call transfer and extra message types are often missing from the entry plan.' },
        { title: 'Your busy season', text: 'An HVAC company in July or a tax office in March can double its calls. Price the peak month too.' },
        { title: 'Setup time', text: 'Someone must write down your hours, prices, service area and rules. Expect a few hours of your own time, even with a “five-minute setup”.' },
        { title: 'Wrong answers', text: 'A cheap AI that books the wrong day costs you a customer. Test it with 20 real questions before it takes a live call.' },
      ],
    },
    { type: 'h2', text: 'Ready-made app or custom build?' },
    {
      type: 'compare',
      title: 'Which one fits your business?',
      left: { title: 'A custom build is wasted money if', items: ['Callers mostly ask hours, prices and location', 'You need messages taken and simple bookings', 'You get fewer than about 100 calls a month', 'You have not tried a ready-made app yet'] },
      right: { title: 'A custom build makes sense if', items: ['Your calls follow rules an app cannot hold', 'Several locations or teams share one line', 'You need full control of voice, data and wording', 'You tried an app and can name what it could not do'] },
    },
    {
      type: 'p',
      text: 'We build custom [AI voice agents](/services/voice), so we would gain by telling you to skip the apps. For most small businesses with simple calls, start with the app. If you outgrow it, you will know exactly what to ask for. Our guide to [AI agent development cost](/blog/ai-agent-development-cost) explains what a custom build involves.',
    },
    { type: 'h2', text: 'Is it worth paying for at all?' },
    {
      type: 'p',
      text: 'Divide the monthly price by the profit you make on an average job. If a job earns you $150 and the plan costs $149, one saved job a month covers it. If you miss three calls a month and all of them are sales pitches, keep your money. The [missed-call formula](/blog/missed-calls-cost-small-business) gives you the full calculation.',
    },
    {
      type: 'p',
      text: 'Before you switch anything on, read [the five calls an AI receptionist should never take alone](/blog/ai-receptionist-small-business) and [the call recording rules for your state](/blog/ai-receptionist-call-recording-laws). If you want a second opinion on your own numbers, our [48-hour audit](/packages/audit) is free.',
    },
  ],
  faq: [
    {
      q: 'How much does an AI receptionist cost per month?',
      a: 'In December 2026, published plans for ready-made AI receptionists start at $49 a month with Rosie, $50 with Smith.ai and $79 with Goodcall. Busier small businesses usually pay $129 to $300 a month, and done-for-you plans start at about $500.',
    },
    {
      q: 'Is an AI receptionist cheaper than a human answering service?',
      a: 'Usually, yes. For an example month of 150 three-minute calls, published prices were $79 to $270 for three AI services and $1,770 for Ruby’s live receptionists. People are still better with upset callers and unusual situations.',
    },
    {
      q: 'What is the difference between per-minute and per-call pricing?',
      a: 'Per-minute pricing charges for talk time, so short calls are cheap and long calls are expensive. Per-call pricing charges the same for any length. Some services bill per unique caller instead, which helps when the same customers call often.',
    },
    {
      q: 'Is there a free AI receptionist?',
      a: 'Free trials and demos are common, but a free plan for a live business line is rare. Rosie offers a seven-day trial, and Goodcall lets you build and test a demo agent before you pay for a phone number.',
    },
  ],
};
