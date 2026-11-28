/**
 * Productised offers for the ad landing pages (/ai-voice-agent, /whatsapp-automation).
 * ALL PRICES LIVE HERE. Change a number and every page, the schema and the
 * llms.txt text follow after the next build. Prices are in USD.
 *
 * Usage pass-through: call minutes (voice) and WhatsApp conversation fees are
 * paid to the providers (Retell, Meta). The included allowance is in the plan;
 * anything above it is billed at the rate shown, so a busy month never turns
 * into a loss for either side.
 */
export type Offer = {
  path: string;
  slug: string;
  name: string;
  eyebrow: string;
  title: string; // h1 (plain text part)
  titleEm: string; // emphasised ending
  lead: string;
  forWho: string[];
  does: { t: string; p: string }[];
  setup: number; // one-time, USD
  monthly: number; // per month, USD
  included: string; // what the monthly covers
  overage: string; // what happens beyond the allowance
  extras: string[]; // things that are NOT included
  steps: { t: string; p: string }[];
  faq: { q: string; a: string }[];
  waText: string; // prefilled WhatsApp text
};

export const WA_NUMBER = '923107951063';

export const OFFERS: Offer[] = [
  {
    path: '/ai-voice-agent',
    slug: 'ai-voice-agent',
    name: 'AI Voice Receptionist',
    eyebrow: 'AI voice agent for service businesses',
    title: 'Never miss a call again.',
    titleEm: 'An AI answers, books and logs it.',
    lead:
      'An AI phone agent answers every call in your voice and language, answers common questions, books the appointment in your calendar and sends you a written summary. Anything it cannot handle goes to a person.',
    forWho: ['Clinics and dental practices', 'Real estate agencies', 'Salons, gyms and schools', 'Home-service and repair companies', 'Restaurants taking bookings'],
    does: [
      { t: 'Answers every call', p: 'Day, night and when your team is busy. No hold music, no voicemail.' },
      { t: 'Books appointments', p: 'Checks your calendar, confirms the slot and writes it back so nothing is double-booked.' },
      { t: 'Answers common questions', p: 'Prices, opening hours, directions and services, only from information you approve.' },
      { t: 'Hands over to a person', p: 'Urgent or unclear calls are transferred or flagged for you with a written summary.' },
      { t: 'Logs every call', p: 'A transcript and summary of each call by email or WhatsApp, so you can check it any time.' },
    ],
    setup: 490,
    monthly: 149,
    included: 'one phone number, up to 300 call minutes a month, calendar booking, call summaries, monitoring and small changes',
    overage: 'Extra minutes are billed at $0.35 per minute.',
    extras: ['The Retell and phone number accounts are in your name, and their charges are covered by the included minutes', 'Connecting to a booking system we have not integrated before is quoted separately'],
    steps: [
      { t: 'Day 1: a short call', p: 'You tell us how calls are handled today and what the agent may and may not say.' },
      { t: 'Days 2–5: we build and test', p: 'You call the agent yourself and we tune it until it sounds right.' },
      { t: 'Day 7: it goes live', p: 'We forward your calls to it. Every call is logged and you can change it any time.' },
    ],
    faq: [
      { q: 'Will callers know it is an AI?', a: 'We recommend telling them, and the agent can say so at the start. Many callers just want the answer or the booking.' },
      { q: 'What if it does not understand a caller?', a: 'It asks again, and if it still cannot help it takes their details and flags the call to you, or transfers it to a number you choose.' },
      { q: 'Which languages does it speak?', a: 'English is the safest. Other languages depend on the voice provider, so we test your language on a real call before you pay the monthly fee.' },
      { q: 'Can I cancel?', a: 'Yes. The monthly plan has no contract. You keep the accounts and the agent configuration because they are in your name.' },
    ],
    waText: 'Hi DualSync, I would like to hear a demo of the AI Voice Receptionist.',
  },
  {
    path: '/whatsapp-automation',
    slug: 'whatsapp-automation',
    name: 'WhatsApp and Website Chat Assistant',
    eyebrow: 'WhatsApp and website AI assistant',
    title: 'Answer every message in seconds.',
    titleEm: 'Keep the leads, hand over the sale.',
    lead:
      'An AI assistant on your WhatsApp Business number and website that answers common questions, collects the customer’s details and passes a qualified lead to you with a short summary. You stay in charge of prices and promises.',
    forWho: ['Online shops and fashion brands', 'Clinics and salons', 'Real estate agents', 'Agencies and local services', 'Anyone who gets the same ten questions every day'],
    does: [
      { t: 'Instant first reply', p: 'Customers get an answer in seconds instead of waiting for someone to pick up the phone.' },
      { t: 'Collects the details', p: 'Name, need and contact are asked for naturally and saved to a lead list.' },
      { t: 'Answers FAQs', p: 'Prices, delivery, hours and policies, only from the information you approve.' },
      { t: 'Hands over hot leads', p: 'You get a short summary on WhatsApp or email, and you continue the conversation.' },
      { t: 'Follow-up reminders', p: 'Leads nobody answered are flagged the next morning, so none are forgotten.' },
    ],
    setup: 390,
    monthly: 79,
    included: 'one WhatsApp Business number or website chat, up to 1,000 AI replies a month, lead list, daily follow-up reminder, monitoring and small changes',
    overage: 'Extra replies are billed at $0.02 each.',
    extras: ['Meta charges for WhatsApp business-initiated conversations (paid by you, at Meta’s published rates)', 'Connecting a CRM or shop system we have not integrated before is quoted separately'],
    steps: [
      { t: 'Day 1: a short call', p: 'We collect your FAQs, tone of voice and the rules for what the assistant may promise.' },
      { t: 'Days 2–4: we build and test', p: 'You chat with it on your own phone and we correct anything that sounds wrong.' },
      { t: 'Day 5: it goes live', p: 'Your WhatsApp Business account is connected and every conversation is logged.' },
    ],
    faq: [
      { q: 'Does it use the official WhatsApp API?', a: 'Yes, the WhatsApp Business Cloud API. We do not use unofficial tools that risk your number being banned.' },
      { q: 'Can it quote prices?', a: 'Only prices you give it. It never invents a price or a discount, and anything it is unsure about goes to you.' },
      { q: 'Who owns the data?', a: 'You do. The accounts and the lead list are in your name.' },
      { q: 'Can I cancel?', a: 'Yes. The monthly plan has no contract.' },
    ],
    waText: 'Hi DualSync, I would like to know more about the WhatsApp AI assistant.',
  },
];

export const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
export const offerFor = (path: string) => OFFERS.find((o) => o.path === path);
