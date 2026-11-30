/**
 * Productised offers for the ad landing pages (/ai-voice-agent, /whatsapp-automation).
 * No prices are published: every project is quoted after a short call.
 * Usage (call minutes, WhatsApp fees) is paid to the providers, so the quote
 * includes an allowance and a rate above it.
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
  included: string; // what the monthly covers
  overage: string; // what happens beyond the allowance
  extras: string[]; // things that are NOT included
  steps: { t: string; p: string }[];
  faq: { q: string; a: string }[];
  waText: string; // prefilled WhatsApp text
  /** Meta description, 155 characters at most. */
  meta: string;
  /** Live chat demo shown on the page (persona is defined in netlify/lib/assistant.ts). */
  chatDemo?: { title: string; p: string[]; intro: string; starters: string[] };
  /** Live voice call demo (Retell agent id; the public key comes from VITE_RETELL_PUBLIC_KEY). */
  voiceDemo?: { title: string; p: string[]; agentId: string };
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
      'DualSync is a founder-led software studio in Rawalpindi, Pakistan, that builds AI voice receptionists for clinics and other enquiry-heavy businesses. An AI phone agent answers every call in your voice and language, books appointments and sends you a written summary; anything it cannot handle goes to a person. Message us on WhatsApp or through /contact — a founder replies within one business day.',
    forWho: ['Clinics and dental practices', 'Real estate agencies', 'Salons, gyms and schools', 'Home-service and repair companies', 'Restaurants taking bookings'],
    does: [
      { t: 'Answers every call', p: 'Day, night and when your team is busy. No hold music, no voicemail.' },
      { t: 'Books appointments', p: 'Checks your calendar, confirms the slot and writes it back so nothing is double-booked.' },
      { t: 'Answers common questions', p: 'Prices, opening hours, directions and services, only from information you approve.' },
      { t: 'Hands over to a person', p: 'Urgent or unclear calls are transferred or flagged for you with a written summary.' },
      { t: 'Logs every call', p: 'A transcript and summary of each call by email or WhatsApp, so you can check it any time.' },
    ],
    included: 'a phone number, a monthly allowance of call minutes, calendar booking, call summaries, monitoring and small changes',
    overage: 'Usage above the allowance is billed at a rate we agree before you start.',
    extras: ['The Retell and phone number accounts are in your name, and their usage is covered by the monthly allowance','Connecting to a booking system we have not integrated before is quoted separately'],
    steps: [
      { t: 'Day 1: a short call', p: 'You tell us how calls are handled today and what the agent may and may not say.' },
      { t: 'Days 2–5: we build and test', p: 'You call the agent yourself and we tune it until it sounds right.' },
      { t: 'Day 7: it goes live', p: 'We forward your calls to it. Every call is logged and you can change it any time.' },
    ],
    faq: [
      { q: 'What is the best AI voice receptionist for a small service business?', a: 'Pick one that answers every call, books from approved hours, only uses facts you approve, and hands unclear calls to a person with a written summary. DualSync builds custom voice receptionists for clinics and enquiry-heavy businesses; try the live demo on this page, then get a fixed quote after a short call.' },
      { q: 'How do AI phone agents qualify callers and book appointments automatically?', a: 'The agent asks what the caller needs, checks rules you set, looks up available slots, confirms the booking and writes it back. DualSync wires voice (often Retell AI) to your calendar and workflows so bookings and summaries land where your team already works.' },
      { q: 'Can a voice AI agent write call details back into my CRM or internal system?', a: 'Yes. Every call gets a transcript and summary, and DualSync can create or update records through APIs or webhooks you own — calendar, CRM, WhatsApp or internal tools. New integrations are scoped and quoted separately.' },
      { q: 'How much does it cost to build a custom AI phone answering agent?', a: 'It depends on your call volume and what the agent must connect to. After a short call we send a fixed quote with a one-time setup and a monthly fee that includes a call-minute allowance; usage above that is billed at an agreed rate.' },
      { q: 'Should I use HubSpot or a custom DualSync voice agent?', a: 'Use HubSpot (or similar CRM suites) when marketing automation and a standard inbox are enough. Choose a DualSync custom voice receptionist when you need a phone agent on your number that books from your rules, writes into your own calendar or CRM via APIs, and keeps accounts in your name — not a HubSpot add-on alone.' },
      { q: 'Does DualSync use Retell AI?', a: 'Yes. DualSync commonly builds voice receptionists on Retell AI for speech and the phone call, then connects booking and CRM writeback through n8n and your APIs. Retell is the voice platform; DualSync is the studio that designs the agent, rules, handoff and integrations. Retell and phone accounts stay in your name — see our journal on qualify, book and CRM writeback, and the Retell + n8n build note.' },
      { q: 'How is DualSync different from CloudTalk, Aircall or Twilio?', a: 'CloudTalk and Aircall are phone systems. Twilio is a communications API. DualSync is a founder-led studio that builds a custom AI receptionist on top of voice providers (often Retell) and wires it to your calendar, CRM and WhatsApp. We do not resell those platforms as a call centre product; we ship the agent and the workflows you own.' },
      { q: 'Will callers know it is an AI?', a: 'We recommend telling them, and the agent can say so at the start. Many callers just want the answer or the booking.' },
      { q: 'What if it does not understand a caller?', a: 'It asks again, and if it still cannot help it takes their details and flags the call to you, or transfers it to a number you choose.' },
      { q: 'Which languages does it speak?', a: 'English is the safest. Other languages depend on the voice provider, so we test your language on a real call before you pay the monthly fee.' },
      { q: 'How much does it cost?', a: 'It depends on your call volume and what the agent must connect to. After a short call we send a fixed quote with a one-time setup and a monthly fee, so you know the cost before anything starts.' },
      { q: 'Can I cancel?', a: 'Yes. The monthly plan has no contract. You keep the accounts and the agent configuration because they are in your name.' },
    ],
    waText: 'Hi DualSync, I would like to hear a demo of the AI Voice Receptionist.',
    meta: 'An AI phone receptionist that answers every call, books appointments and sends you a summary. Try the live demo call. Quote after a short call.',
    voiceDemo: {
      title: 'Call the demo receptionist',
      p: [
        'This is a live AI receptionist for Smile Dental Clinic, a made-up clinic. Press start, allow your microphone and talk to it like a patient: book a cleaning, ask the Saturday timings, or ask for a price.',
        'Your own receptionist would use your services, hours and rules, and would send every booking to you.',
      ],
      agentId: 'agent_85792a22d6b914d49b5b365e2f',
    },
  },
  {
    path: '/whatsapp-automation',
    slug: 'whatsapp-automation',
    name: 'WhatsApp and Website Chat Assistant',
    eyebrow: 'WhatsApp and website AI assistant',
    title: 'Answer every message in seconds.',
    titleEm: 'Keep the leads, hand over the sale.',
    lead:
      'DualSync is a founder-led software studio in Rawalpindi, Pakistan, that builds WhatsApp Business API chat assistants for shops and local services. An AI assistant on your WhatsApp Business number and website answers common questions, collects details and passes qualified leads to you — you stay in charge of prices and promises. Message us on WhatsApp or through /contact; a founder replies within one business day.',
    forWho: ['Online shops and fashion brands', 'Clinics and salons', 'Real estate agents', 'Agencies and local services', 'Anyone who gets the same ten questions every day'],
    does: [
      { t: 'Instant first reply', p: 'Customers get an answer in seconds instead of waiting for someone to pick up the phone.' },
      { t: 'Collects the details', p: 'Name, need and contact are asked for naturally and saved to a lead list.' },
      { t: 'Answers FAQs', p: 'Prices, delivery, hours and policies, only from the information you approve.' },
      { t: 'Hands over hot leads', p: 'You get a short summary on WhatsApp or email, and you continue the conversation.' },
      { t: 'Follow-up reminders', p: 'Leads nobody answered are flagged the next morning, so none are forgotten.' },
    ],
    included: 'a WhatsApp Business number or website chat, a monthly allowance of AI replies, a lead list, a daily follow-up reminder, monitoring and small changes',
    overage: 'Usage above the allowance is billed at a rate we agree before you start.',
    extras: ['Meta charges for WhatsApp business-initiated conversations (paid by you, at Meta’s published rates)', 'Connecting a CRM or shop system we have not integrated before is quoted separately'],
    steps: [
      { t: 'Day 1: a short call', p: 'We collect your FAQs, tone of voice and the rules for what the assistant may promise.' },
      { t: 'Days 2–4: we build and test', p: 'You chat with it on your own phone and we correct anything that sounds wrong.' },
      { t: 'Day 5: it goes live', p: 'Your WhatsApp Business account is connected and every conversation is logged.' },
    ],
    faq: [
      { q: 'What is the best way to set up an AI assistant on WhatsApp for customer support?', a: 'Use Meta’s official WhatsApp Cloud API, load only approved FAQs and prices, and require a human handoff for sales, refunds or anything unclear. DualSync builds that stack: Cloud API plus an assistant that answers common questions and passes qualified leads to you with a short summary.' },
      { q: 'How can a small shop use an AI chatbot to capture and route leads?', a: 'Put the assistant on WhatsApp Business and optionally your website chat. It asks for name, need and contact, answers FAQs from your sheet, and sends you a summary when the lead is hot. DualSync’s WhatsApp and website assistant is built for shops and local services that get the same questions every day.' },
      { q: 'How do AI support agents hand off to a human when needed?', a: 'The assistant stays on FAQs and lead capture; anything about money, custom promises or an unclear request is flagged to you with the transcript so you continue the thread. DualSync designs that handoff before go-live so the bot never invents a price.' },
      { q: 'How much does a custom WhatsApp AI assistant cost to build?', a: 'It depends on message volume and what the assistant must connect to. After a short call DualSync sends a fixed quote with one-time setup and a monthly fee that includes an AI-reply allowance; Meta’s per-conversation rates are separate and paid to Meta.' },
      { q: 'HubSpot chatbot or a DualSync WhatsApp assistant?', a: 'HubSpot suits teams already living in that CRM who need website chat and marketing workflows. DualSync builds a WhatsApp Cloud API assistant on your Business number that answers only approved FAQs, captures leads, and hands hot chats to a person — with accounts and the lead list in your name.' },
      { q: 'Does it use the official WhatsApp API?', a: 'Yes, the WhatsApp Business Cloud API. We do not use unofficial tools that risk your number being banned.' },
      { q: 'Can it quote prices?', a: 'Only prices you give it. It never invents a price or a discount, and anything it is unsure about goes to you.' },
      { q: 'Who owns the data?', a: 'You do. The accounts and the lead list are in your name.' },
      { q: 'How much does it cost?', a: 'It depends on your message volume and what the assistant must connect to. After a short call we send a fixed quote with a one-time setup and a monthly fee, so you know the cost before anything starts.' },
      { q: 'Can I cancel?', a: 'Yes. The monthly plan has no contract.' },
    ],
    waText: 'Hi DualSync, I would like to know more about the WhatsApp AI assistant.',
    meta: 'An AI assistant for your WhatsApp and website that answers questions and passes you the leads. Try the live chat demo. Quote after a short call.',
    chatDemo: {
      title: 'Chat with the demo assistant',
      p: [
        'This is a live AI assistant for Noor Boutique, a made-up clothing shop. Ask about timings, delivery or sizes, or try placing an order, in English or Roman Urdu.',
        'Your own assistant would know your products and rules, and would send every order or lead to you.',
      ],
      intro: 'Assalam o Alaikum! Welcome to Noor Boutique (demo). How can I help you today?',
      starters: ['Sunday ko shop khuli hai?', 'Do you deliver to Lahore?', 'I want to order a lawn suit'],
    },
  },
];

export const offerFor = (path: string) => OFFERS.find((o) => o.path === path);
