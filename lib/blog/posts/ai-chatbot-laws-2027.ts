import { photos } from '../photos';
import type { Post } from '../types';

// Checked 2026-12-31 against the laws themselves: Colorado HB26-1263 (session law ch. 208) and SB26-189, Washington
// ESHB 2225 (session law), California AB 1609 (ch. 733), EU AI Act article 50. Several blogs wrongly say Colorado's
// chatbot act covers customer support bots; section 6-1-1701 (3.5)(b)(II) excludes them.
export const post: Post = {
  slug: 'ai-chatbot-laws-2027',
  title: 'New AI chatbot laws start today. Is the bot on your website breaking one?',
  metaTitle: 'AI Chatbot Laws 2027: Is Yours Legal?',
  excerpt:
    'New US chatbot rules start on January 1, 2027. Most customer service bots are not the target. See who is covered and copy one line that keeps you safe.',
  category: 'Guides',
  tags: ['Compliance', 'Chatbots', 'Small business'],
  keywords: [
    'AI chatbot laws 2027',
    'chatbot disclosure law',
    'do you have to disclose a chatbot',
    'California AB 1609',
    'Colorado chatbot law HB26-1263',
    'Washington HB 2225 chatbot',
    'new AI laws January 1 2027',
    'customer service chatbot law',
  ],
  date: '2027-01-01',
  cover: photos.thumbChatbotLaws,
  takeaways: [
    'Most of the state chatbot rules that start today are written for companion bots, the kind people talk to like a friend.',
    'Colorado and Washington both leave ordinary customer service bots out, with conditions.',
    'California’s new customer service rule applies to companies with more than $500 million in yearly revenue.',
    'Tell people it is a bot anyway. It takes one line, and it covers you as the rules spread.',
  ],
  services: ['chatbots', 'ai-agents'],
  body: [
    {
      type: 'p',
      text: '**Probably not. The US chatbot laws that start on January 1, 2027 mostly target companion bots and very large companies, not the support bot on a small business website.** But a bot that pretends to be a person is now a real legal risk in more places, and fixing it takes one line.',
    },
    {
      type: 'p',
      text: 'You will see scary headlines this week. We read the laws themselves, because some of the summaries going around get one important detail wrong.',
    },
    { type: 'photo', photo: photos.ownerReading, caption: 'The question to ask first: does my bot answer questions, or does it act like a friend?' },
    { type: 'h2', text: 'What changed on January 1, 2027' },
    {
      type: 'table',
      head: ['Rule', 'Who it covers', 'What it asks for'],
      rows: [
        [
          '[Colorado HB26-1263](https://leg.colorado.gov/bills/hb26-1263)',
          'Public AI services that mainly simulate human conversation. Customer support, shopping and ordering bots are left out',
          'Tell users it is AI, plan for self-harm messages, protect minors',
        ],
        [
          '[Washington HB 2225](https://lawfilesext.leg.wa.gov/biennium/2025-26/Pdf/Bills/Session%20Laws/House/2225-S.SL.pdf)',
          'Companion chatbots. Customer service bots are left out if they do not build an emotional, ongoing relationship',
          'Tell users it is AI, and have a plan for self-harm messages',
        ],
        [
          '[California AB 1609](https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1609)',
          'Companies with more than $500 million in yearly US revenue that serve customers in California',
          'Never present a bot as human, and give people a way to reach a person',
        ],
        [
          '[Colorado SB26-189](https://leg.colorado.gov/bills/sb26-189)',
          'Businesses using automated tools in decisions about jobs, loans, housing, insurance, education or health care',
          'Give notice, explain a bad outcome within 30 days, and offer human review',
        ],
      ],
      caption: 'Checked on December 31, 2026. General information, not legal advice.',
    },
    {
      type: 'p',
      text: 'Connecticut, Oregon and Rhode Island are also reported to be starting companion chatbot rules today. If your product is a companion, a coach or a character people chat with every day, read each state’s law with a lawyer.',
    },
    { type: 'h2', text: 'The detail many summaries get wrong' },
    {
      type: 'p',
      text: 'Some articles say every business with a chatbot in Colorado must now add notices. The [text of the act](https://leg.colorado.gov/laws/session-laws/HB26-1263/208/download) says otherwise. It leaves out software mainly built for “customer support, or customer service”, along with shopping, ordering, payments, delivery and returns.',
    },
    {
      type: 'p',
      text: 'So a bot that tells people your opening hours is not what the act is about. A bot that remembers someone’s bad day and asks about it tomorrow might be.',
    },
    {
      type: 'flow',
      title: 'Which rules should you look at?',
      nodes: [
        { title: 'What does the bot do?', text: 'Answers business questions, or keeps someone company?' },
        { title: 'Does it decide anything?', text: 'Jobs, loans, housing, insurance, education, health care' },
        { title: 'How big is the company?', text: 'Over or under $500 million a year', hot: true },
      ],
      outcomes: [
        { when: 'Support bot, small company', then: 'Add a clear “I’m a bot” line and a way to reach a person' },
        { when: 'Companion bot', then: 'Read the state companion laws with a lawyer' },
        { when: 'Helps decide about people', then: 'Read Colorado SB26-189 before you use it there', hot: true },
      ],
      note: 'A starting point, not legal advice.',
    },
    { type: 'h2', text: 'What large companies in California must do now' },
    {
      type: 'p',
      text: 'AB 1609 is the rule customers will notice. During business hours, a covered company has to let people ask for a human agent. It must then make a good faith effort to connect them **within 15 minutes**, or give them an appointment within one business day. Fines go up to $5,000 for a first violation and $10,000 for each one after.',
    },
    {
      type: 'p',
      text: 'You are probably far below $500 million. Your customers do not care. After a few months of getting a person on request from big brands, they will expect the same from you.',
    },
    { type: 'photo', photo: photos.supportAgent, caption: 'California’s rule for large companies: a customer who asks for a person has to be able to reach one.' },
    { type: 'h2', text: 'The one line to add to your chatbot today' },
    {
      type: 'quote',
      text: 'Hi, I’m the AI assistant at [business]. I can help with bookings, prices and opening hours. Type “person” at any time to reach our team.',
    },
    { type: 'p', text: 'It does three jobs. It says the bot is AI, it says what the bot can do, and it shows the way out. For a phone assistant, say the same thing in the first sentence.' },
    { type: 'h2', text: 'A 15-minute check of your own bot' },
    {
      type: 'steps',
      items: [
        { title: 'Ask it, “Are you a real person?”', text: 'It must say no, every time. Try it in three different ways.' },
        { title: 'Look at its name and photo', text: 'A human name with a stock photo of a smiling agent sends the wrong message. Change one or both.' },
        { title: 'Ask for a human', text: 'Count the messages until you get one, or at least a time when someone will reply.' },
        { title: 'Ask something it should refuse', text: 'Medical, legal or money advice. It should pass the question to your team.' },
        { title: 'Write down what you found', text: 'Keep the date and screenshots. If anyone ever asks, you can show you checked.' },
      ],
    },
    { type: 'h2', text: 'If you have customers in Europe' },
    {
      type: 'p',
      text: 'The EU got there first. [Article 50 of the AI Act](https://artificialintelligenceact.eu/article/50/) requires AI systems that talk to people to make that clear, unless it is already obvious. That rule has applied since August 2, 2026, and it has no company size limit like California’s.',
    },
    {
      type: 'p',
      text: 'If your bot fails the 15-minute check, start with [how to stop unapproved answers](/blog/chatbot-giving-unapproved-answers). If you would like a second pair of eyes, our [free 2027 audit](/offers) covers your chatbot too.',
    },
  ],
  faq: [
    {
      q: 'Do I have to tell customers they are talking to a chatbot?',
      a: 'In the EU, yes, unless it is obvious. In the US it depends on the state, the kind of bot and the size of the company. California’s rule for customer service bots covers companies with more than $500 million in yearly revenue from January 1, 2027. Telling people is simple and safe everywhere.',
    },
    {
      q: 'Does the Colorado chatbot law apply to customer service bots?',
      a: 'The act, HB26-1263, leaves out software mainly designed for customer support, customer service, shopping, ordering, payments, delivery and returns. A bot that goes beyond that and acts like a companion could still be covered. Ask a lawyer if you are not sure.',
    },
    {
      q: 'What is California AB 1609?',
      a: 'It is a law on customer service chatbots that starts on January 1, 2027. Companies with more than $500 million in yearly US revenue may not present a bot as human, and must let customers in California ask for a human agent during business hours.',
    },
    {
      q: 'Can my chatbot have a human name?',
      a: 'A name alone is usually fine if the bot clearly says it is AI. The risk comes from a human name, a human photo and no disclosure, because a reasonable customer could think they are talking to a person.',
    },
  ],
};
