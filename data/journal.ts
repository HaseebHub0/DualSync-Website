/**
 * Journal article metadata (titles, summaries, short answers, dates).
 * Kept separate from the article bodies (journal-bodies.ts) so SEO data and
 * the home page never download the full text of every article.
 *
 * Rule: no invented numbers, clients or results. Client legal names follow
 * SHOW_CLIENT_NAME in siteFlags.ts.
 */

import { CLIENT, SHOW_CLIENT_NAME } from './siteFlags';

export type Post = {
  slug: string;
  title: string;
  /** One-sentence summary: meta description, card text and AI answer snippet. */
  description: string;
  category: string;
  /** Short tag shown on the card. */
  topic: string;
  published: string; // ISO date
  updated: string; // ISO date
  /** Direct answer to the question the title asks (shown first, used for AEO). */
  answer: string;
};

export const POST_AUTHORS = [
  "Muhammad Haseeb",
  "Muhammad Siddique"
];

export const POSTS: Post[] = [
  {
    slug: 'offline-field-sales-apps-comparison',
    title: 'Offline field sales apps for distributors: how to compare',
    description: 'A DualSync guide comparing ready-made field apps, cloud CRM mobile, and custom offline order bookers for low-signal distribution.',
    category: 'Mobile',
    topic: 'Field sales comparison',
    published: '2026-11-30',
    updated: '2026-12-02',
    answer: 'For low-signal distributors, pick a true offline-first app that writes orders locally with duplicate-safe sync. Ready-made tools (such as Skynamo, Pepperi or FieldAssist) suit standard wholesale workflows on a per-seat subscription. Cloud CRM mobile apps (such as Salesforce) rely on steady signal. A custom DualSync order booker fits when you need your own KPO verification desk, trade rules, or ERP ownership — as built for the PaFood sales system. If a ready-made app is enough, DualSync will say so.',
  },
  {
    slug: 'flutter-vs-react-native-field-apps',
    title: 'Flutter vs React Native for field sales apps (and when neither)',
    description: 'A DualSync comparison for offline order bookers: when React Native fits, when Flutter fits, and when a ready-made field app is enough.',
    category: 'Mobile',
    topic: 'RN vs Flutter',
    published: '2026-11-30',
    updated: '2026-11-30',
    answer: 'For offline field sales apps, DualSync prefers React Native when the app should share logic with a Node or web stack, and Flutter when that fits the product and team better. Offline sync and ERP hooks matter more than the framework brand. If a ready-made field app matches your workflow, buy it — DualSync will say so.',
  },
  {
    slug: 'whatsapp-chatbot-lead-generation',
    title: 'How a WhatsApp AI chatbot captures and routes leads',
    description: 'A DualSync how-to: official Cloud API, approved FAQs, lead capture, and human handoff for small shops — without inventing prices.',
    category: 'Automation',
    topic: 'Lead generation',
    published: '2026-11-30',
    updated: '2026-11-30',
    answer: 'Put an assistant on WhatsApp Business using Meta’s official Cloud API. It answers only approved FAQs, asks for name and need, and sends you a summary when the lead is hot. Money and unclear questions go to a person. DualSync builds that stack; Meta’s per-conversation rates are separate from the build fee.',
  },
  {
    slug: 'ai-voice-agent-cost-models',
    title: 'How much does an AI voice agent cost? Five cost models explained',
    description: 'Setup, monthly allowance, overage, CRM integrations and DIY platform fees — what DualSync quotes after a short call, without a fake price list.',
    category: 'Voice AI',
    topic: 'Cost models',
    published: '2026-11-30',
    updated: '2026-11-30',
    answer: 'AI voice agent cost usually combines one-time setup, a monthly fee with a call-minute allowance, overage above that allowance, and optional CRM or calendar integrations. DualSync sends a fixed quote after a short call; Retell and phone accounts stay in your name. We do not publish a single sticker price because volume and integrations decide it.',
  },
  {
    slug: 'whatsapp-business-api-pricing',
    title: 'WhatsApp Business API pricing: Meta’s rates vs the build fee',
    description: 'What Meta charges for Cloud API conversations, what DualSync quotes for templates and webhooks, and how not to mix the two.',
    category: 'Automation',
    topic: 'API pricing',
    published: '2026-11-30',
    updated: '2026-11-30',
    answer: 'Meta charges per conversation category for business-initiated WhatsApp messages; those rates are published by Meta and change over time. DualSync’s fee is a separate fixed quote for Cloud API setup, templates, webhooks and integrations after a short call. Check Meta’s official pricing docs for usage; ask DualSync for the build.',
  },
  {
    slug: 'ai-receptionist-what-to-look-for',
    title: 'Voice agent for small business: what to look for (checklist)',
    description: 'A DualSync checklist — not a fake “best of” ranking — for clinics and enquiry-heavy shops choosing a voice receptionist.',
    category: 'Voice AI',
    topic: 'Buyer checklist',
    published: '2026-11-30',
    updated: '2026-11-30',
    answer: 'Look for first-ring answer, booking from your rules, answers only from approved facts, human handoff with a transcript, CRM or calendar writeback, and accounts in your name. DualSync builds custom receptionists this way on Retell AI; try the labelled demo, then get a fixed quote after a short call. Skip vendors that invent prices on the call.',
  },
  {
    slug: 'no-code-vs-custom-development',
    title: 'No-code vs custom development for SaaS MVPs',
    description: 'When no-code is enough, when DualSync builds custom multi-tenant SaaS, and how cost and ownership differ — without invented list prices.',
    category: 'SaaS',
    topic: 'No-code vs custom',
    published: '2026-11-30',
    updated: '2026-11-30',
    answer: 'No-code is cheaper to start when the workflow is standard and you accept platform limits. Custom DualSync SaaS costs more up front and fits when you need your own data model, tenancy, integrations or to own the code. After week one you get a fixed quote; if no-code is enough, we will say so.',
  },
  {
    slug: 'voice-agent-qualify-book-crm',
    title: 'How AI voice agents qualify leads, book appointments and write back to CRM',
    description: 'The call flow DualSync builds on Retell AI: qualify, book, hand off when needed, and log every detail to systems you own.',
    category: 'Voice AI',
    topic: 'Qualify · book · CRM',
    published: '2026-11-30',
    updated: '2026-11-30',
    answer: 'A DualSync voice agent answers, asks a fixed qualifying checklist, books from live availability when rules allow, transfers unclear or urgent calls to a person, and writes the transcript and outcome to your calendar or CRM through APIs. Retell AI runs the phone conversation; DualSync owns the rules, n8n workflows and integrations. Accounts stay in your name.',
  },
  {
    slug: 'multi-tenant-saas-architecture',
    title: 'Multi-tenant SaaS architecture: tenancy, roles and billing',
    description: 'What DualSync puts in a SaaS MVP from week one: tenant isolation, roles, and billing-ready foundations without inventing a price list.',
    category: 'SaaS',
    topic: 'Architecture',
    published: '2026-11-30',
    updated: '2026-11-30',
    answer: 'A multi-tenant SaaS needs separate data per customer, role-based access, and a clear place for plans or entitlements when you charge. DualSync designs tenancy and roles in the week-one scope, builds with React or similar front ends, Django or Node APIs, PostgreSQL and Docker, and only adds billing when the MVP needs paid seats. You own the code.',
  },
  {
    slug: 'manufacturing-erp-cost-factors',
    title: 'Manufacturing ERP cost in 2026: what actually drives the quote',
    description: 'Cost drivers for a mid-sized manufacturer — users, modules, field apps, migration, FBR, support — without invented DualSync list prices.',
    category: 'ERP',
    topic: 'Cost drivers',
    published: '2026-11-30',
    updated: '2026-11-30',
    answer: 'There is no honest single price for a manufacturing ERP. Quotes turn on users, modules (inventory, production, sales, finance), whether you need an offline field app, data migration, FBR invoicing and yearly support. DualSync gives a fixed quote after a one-week scope; compare any vendor over three years with the calculator on our ERP price guide.',
  },
  {
    slug: 'custom-erp-vs-off-the-shelf',
    title: 'Custom ERP vs off-the-shelf software in Pakistan',
    description: 'When a ready-made ERP is enough, when a custom build is worth it, and what DualSync asks before quoting.',
    category: 'ERP',
    topic: 'Buy vs build',
    published: '2026-11-30',
    updated: '2026-11-30',
    answer: 'Choose a ready-made product when your workflow is standard and your team is small. Choose a custom ERP when you have your own approvals or field booking, need offline apps built in, or want to own the code. If a ready-made product is enough, DualSync will say so.',
  },
  {
    slug: 'ai-agents-for-customer-support',
    title: 'AI agents for customer support: what should stay human',
    description: 'How DualSync designs support agents so they answer FAQs alone and hand over money, refunds and unclear cases with full context.',
    category: 'AI agents',
    topic: 'Support automation',
    published: '2026-11-30',
    updated: '2026-11-30',
    answer: 'Let an agent handle cheap, reversible questions from approved facts. Make it draft and wait for a person on refunds, prices it does not know, and angry customers. When it hands over, include the transcript and the customer details in one place.',
  },
  {
    slug: 'n8n-vs-make-for-smbs',
    title: 'n8n vs Make for small businesses: what DualSync chooses',
    description: 'A practical comparison for SMBs that need WhatsApp and ERP hooks: when DualSync self-hosts n8n, and when a simpler tool is enough.',
    category: 'Automation',
    topic: 'n8n vs Make',
    published: '2026-11-30',
    updated: '2026-11-30',
    answer: 'Use a simpler hosted tool when the workflow is light and you never need custom code. Prefer self-hosted n8n when you need your own server, custom nodes, WhatsApp Cloud API and ERP webhooks, and a human approval step you can read in the run log.',
  },
  {
    "slug": "offline-first-field-app-no-signal",
    "title": SHOW_CLIENT_NAME ? 'How we made PaFood work with no signal' : 'How we made an offline field app work with no signal',
    "description": SHOW_CLIENT_NAME
      ? 'How the PaFood order app keeps visits, orders and payments safe on the phone when the network drops, then delivers each one to the server exactly once.'
      : 'How an offline-first order app keeps visits, orders and payments safe on the phone when the network drops, then delivers each one exactly once.',
    "category": "ERP",
    "topic": "Offline-first sync",
    "published": "2026-11-27",
    "updated": "2026-11-27",
    "answer": "Every record is written to the phone first and sent later. Each one carries an ID created on the handset, and the server has a unique index on that ID, so a retried upload can never create a duplicate. That makes it safe to retry until the record arrives."
  },
  {
    "slug": "ai-agent-human-in-the-loop",
    "title": "The agent that knew when to stop and ask a human",
    "description": "How we design AI agents for back-office work so they act on their own where mistakes are cheap and hand over to a person, with context, where they are not.",
    "category": "AI agents",
    "topic": "Human-in-the-loop",
    "published": "2026-11-27",
    "updated": "2026-11-27",
    "answer": "Decide in advance which actions an agent may take alone, based on how costly and how reversible a mistake would be. Let it act freely on cheap, reversible steps, make it draft and wait for approval on money or customer-facing steps, and when it hands over, give the person everything they need to decide in one screen."
  },
  {
    "slug": "ai-receptionist-retell-n8n",
    "title": "Building a receptionist with Retell AI and n8n",
    "description": "How we built a phone receptionist that answers calls, books appointments and logs every call, using Retell AI for voice and n8n webhooks for the logic.",
    "category": "Voice AI",
    "topic": "Voice + booking",
    "published": "2026-11-27",
    "updated": "2026-11-27",
    "answer": "DualSync builds AI phone receptionists on Retell AI: Retell runs the conversation on the phone line, and when the caller needs something done it calls custom functions. DualSync wires those functions to n8n webhooks that check availability, create the booking and log the call, so the voice layer stays thin and the business logic lives in workflows the client owns. Retell accounts stay in the client’s name."
  },
  {
    "slug": "postgresql-schema-orders-routes-targets",
    "title": "Designing a PostgreSQL schema for orders, routes and targets",
    "description": SHOW_CLIENT_NAME
      ? 'The principles behind the PaFood database: separating plan from reality, keeping history instead of overwriting it, and making retries safe with idempotency keys.'
      : 'The principles behind a field-sales database: separating plan from reality, keeping history instead of overwriting it, and making retries safe with idempotency keys.',
    "category": "Data",
    "topic": "Schema first",
    "published": "2026-11-27",
    "updated": "2026-11-27",
    "answer": "Model the plan and what actually happened as separate tables, keep history instead of overwriting rows, and make every write from the field safe to repeat. For a distribution business that means routes versus route sessions and visits, soft-deleted orders and edit requests, an append-only ledger, and idempotency keys on incoming requests."
  },
  {
    "slug": "weekly-friday-builds",
    "title": "Why we ship a build every Friday",
    "description": "Why every DualSync project produces a working build each week instead of status reports, and what that changes for the client.",
    "category": "Process",
    "topic": "Weekly builds",
    "published": "2026-11-27",
    "updated": "2026-11-27",
    "answer": "A build you can click shows progress more honestly than any report, surfaces misunderstandings while they are cheap to fix, and gives the client a fixed moment each week to steer. So every project gets a working release on a staging link every Friday."
  },
  {
    "slug": "whatsapp-cloud-api-order-updates",
    "title": "WhatsApp order updates on the official Cloud API",
    "description": "How to send order confirmations and shipping updates on WhatsApp the reliable way: the official Cloud API, approved templates, the 24-hour window and delivery webhooks.",
    "category": "Automation",
    "topic": "Messaging",
    "published": "2026-11-27",
    "updated": "2026-11-27",
    "answer": "Use Meta’s official WhatsApp Cloud API, not an unofficial bridge. Messages a business starts must use pre-approved templates, free-form replies are allowed within 24 hours of the customer’s last message, and delivery and read statuses arrive by webhook, so log every message and its status."
  }
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
