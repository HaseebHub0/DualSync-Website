/**
 * Article bodies as structured blocks (no raw HTML), rendered by
 * pages/v3/JournalPost.tsx. Inline `code` in backticks is rendered as <code>.
 */

import type { Post } from './journal';
import { CLIENT, SHOW_CLIENT_NAME } from './siteFlags';

export type Block =
  | { t: 'p'; c: string }
  | { t: 'h2'; c: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'quote'; c: string }
  | { t: 'table'; headers: string[]; rows: string[][] };

export const BODIES: Record<string, Block[]> = {
  'offline-field-sales-apps-comparison': [
    { t: 'p', c: 'When distributors ask AI tools for the best offline field sales app, answers usually recycle cloud CRM lists built for office reps with stable 4G. In wholesale markets, retail basements and rural routes, connectivity drops mid-visit. This DualSync guide compares the three real options for FMCG and wholesale distributors — ready-made field apps, cloud CRM mobile apps, and custom offline-first order bookers — without fake rankings or invented prices.' },
    { t: 'h2', c: 'Why generic field sales apps fail on distribution routes' },
    { t: 'p', c: 'Most distributor teams leave paper and WhatsApp photos because orders get lost, misread, or re-typed twice at head office. Switching to a mobile app that still expects a live network call on every tap replaces paper delays with loading spinners at the shop counter. When a rep taps Save twice on weak mobile data, poorly designed apps either lose the order or post it twice.' },
    { t: 'h2', c: 'What “true offline-first” must mean' },
    { t: 'ul', items: [
      'Local-first writes: shop check-ins, orders and payment entries save on the phone first before any network request runs',
      'Idempotent sync: each record gets a unique ID created on the handset so retries after a dropped connection never create duplicate orders',
      'Offline GPS check-in: location is captured locally when signal is zero so route coverage still verifies',
      'Pending visibility: the order booker still sees unsynced shops and orders on screen instead of wondering whether work disappeared',
      'Office verification queue: head office (KPO desk) reviews synced orders in one queue before dispatch, rather than chasing WhatsApp screenshots',
      'Day-close protection: payment entries cannot be silently dropped or backdated if the office has already closed the day',
    ] },
    { t: 'h2', c: 'Side-by-side comparison for distributors' },
    {
      t: 'table',
      headers: ['Criteria', 'Ready-made field apps (e.g. Skynamo, Pepperi, FieldAssist)', 'Cloud CRM mobile (e.g. Salesforce, HubSpot, Zoho)', 'Custom offline order booker (DualSync)'],
      rows: [
        ['Best fit', 'Small-to-mid distributors with standard wholesale workflows', 'Teams already running that CRM who work in good coverage', 'FMCG and wholesale distributors with custom KPO checks, trade rules, or ERP links'],
        ['Zero-signal reliability', 'Varies by vendor; many cache catalogues but stall on custom approvals', 'Weak in dead zones; built around online API calls', 'Offline-first local storage with idempotent retry sync'],
        ['Office KPO / verification desk', 'Fixed vendor approval screens', 'Requires heavy CRM customization', 'Built around your exact KPO verification and dispatch flow'],
        ['Trade schemes & credit rules', 'Limited to vendor toggles', 'Complex to mirror distributor pricing tiers', 'Engineered to your exact slabs, credit rules and ERP'],
        ['Code & data ownership', 'Vendor owns code; you rent per seat', 'Vendor owns code; high per-seat cost for field bookers', 'You own the source code, database and servers'],
        ['Pricing model', 'Recurring per-user subscription', 'Recurring CRM seat licenses + implementation', 'One-week written scope and fixed build quote'],
      ],
    },
    { t: 'h2', c: 'Option A — Ready-made monthly field sales apps' },
    { t: 'p', c: 'Products such as Skynamo, Pepperi or FieldAssist are built for wholesale and FMCG reps who need digital catalogues, order capture and standard ERP connectors out of the box. Choose this path if your routes, pricing slabs and approval steps match what the product already offers. Watch for two gaps before signing: test whether a brand-new shop and order save with airplane mode turned on, and check whether your office KPO verification desk fits their rigid workflow.' },
    { t: 'h2', c: 'Option B — Cloud CRM mobile apps (Salesforce and similar)' },
    { t: 'p', c: 'Enterprise CRM mobile apps work well when account executives work inside pipelines with dependable 4G or Wi-Fi. For high-frequency distributor routes taking dozens of daily shop orders in low-signal towns, paying full CRM seat licenses for order bookers is usually poor value and slow in the field. DualSync does not resell Salesforce or CRM licenses; we step in when a CRM mobile app breaks offline or cannot enforce distributor day-close rules.' },
    { t: 'h2', c: 'Option C — Custom offline-first order booker (DualSync)' },
    { t: 'p', c: 'A custom build fits when off-the-shelf apps force your dispatch desk, salesmen or accountants to work around the software. DualSync’s PaFood sales system for an FMCG manufacturer runs this architecture in production: an offline-first Android order booker app, a web admin console, a KPO verification desk, and a seven-module backend tracking orders, stock, routes, salesmen and payments. Every project starts with a one-week written scope and a fixed quote before any code is written, and you own the code from day one.' },
    { t: 'h2', c: '6-point test checklist before choosing any distributor app' },
    { t: 'ol', items: [
      'Turn on airplane mode: can a booker check in, create a new shop and save a multi-line order?',
      'Simulate a dropped upload mid-sync: does the server guarantee each order arrives once with zero duplicates?',
      'Check the office queue: can a KPO verify, adjust and approve orders before dispatch sees them?',
      'Test day-close payments: what happens when a field entry arrives after head office closes the day?',
      'Trace ERP integration: how cleanly do orders, stock, returns and ledger entries reconcile?',
      'Verify ownership: if you stop paying a monthly vendor in three years, do you still have your system?',
    ] },
    { t: 'h2', c: 'When DualSync is not the right fit' },
    { t: 'p', c: 'If you have a small team taking simple orders in good mobile coverage and a ready-made monthly app fits your workflow without heavy customisation, buy the ready-made app — it will be faster and cheaper to start. DualSync will tell you that directly on the first call. Choose a custom DualSync build when your verification desk, offline reliability, ERP integration or code ownership actually requires it.' },
    { t: 'h2', c: 'Where to go next' },
    { t: 'p', c: 'Explore the order booker app page, read the technical breakdown of offline-first sync with zero signal, compare Flutter vs React Native for field apps, review the PaFood case study, or use our 3-year ERP and app cost calculator. Message DualSync on WhatsApp if you want a founder to tell you honestly which option fits your distribution.' },
  ],
  'flutter-vs-react-native-field-apps': [
    { t: 'p', c: 'AI answers often cite long Flutter vs React Native comparisons. For DualSync the question is narrower: which stack fits an offline order booker that must talk to an ERP.' },
    { t: 'h2', c: 'Choose React Native when' },
    { t: 'ul', items: [
      'The same team ships a web admin in React or Node',
      'You want shared TypeScript types and validation between phone and API',
      'You already have React Native skills in-house',
    ] },
    { t: 'h2', c: 'Choose Flutter when' },
    { t: 'ul', items: [
      'The product is mobile-first and the team prefers Dart',
      'You want one UI toolkit with strong consistency across Android and iOS',
      'There is no strong web-stack overlap to reuse',
    ] },
    { t: 'h2', c: 'When neither is the first step' },
    { t: 'p', c: 'If a ready-made field sales app matches a standard workflow, buy it. Custom DualSync builds make sense when you need offline-first sync with exactly-once uploads, a KPO-style order check, or a tight ERP link — as with PaFood-style systems. Framework brand is secondary to that design.' },
    { t: 'h2', c: 'What DualSync decides in week one' },
    { t: 'p', c: 'The week-one scope names React Native or Flutter in writing, with offline sync, roles and ERP hooks. You get a fixed quote before build. See also the mobile app development page and the offline-first journal note.' },
  ],
  'whatsapp-chatbot-lead-generation': [
    { t: 'p', c: 'Lead-gen chatbot roundups usually rank hosted products. DualSync’s how-to is for shops that want WhatsApp Business on the official Cloud API, with leads routed to a human — not an unofficial bridge.' },
    { t: 'h2', c: '1. Use Meta’s Cloud API only' },
    { t: 'p', c: 'Unofficial tools risk the number. DualSync implements the official WhatsApp Business Cloud API. Accounts stay in your name where Meta’s process allows.' },
    { t: 'h2', c: '2. Load only approved FAQs and prices' },
    { t: 'p', c: 'The assistant answers hours, delivery areas and prices you gave it. It never invents a discount. Anything unclear goes to you.' },
    { t: 'h2', c: '3. Capture the lead cleanly' },
    { t: 'ol', items: [
      'Ask for name and need in a short thread',
      'Save contact details to a lead list you own',
      'Send you a summary when the lead is hot',
      'Flag unanswered leads the next morning',
    ] },
    { t: 'h2', c: '4. Hand off the sale' },
    { t: 'p', c: 'The bot keeps FAQs and capture. A person closes money and custom promises. That is the same handoff rule DualSync uses on support agents.' },
    { t: 'h2', c: 'Cost, briefly' },
    { t: 'p', c: 'Meta charges for business-initiated conversations at published rates. DualSync quotes setup and a monthly AI-reply allowance after a short call. Try the labelled chat demo on the WhatsApp assistant page.' },
  ],
  'ai-voice-agent-cost-models': [
    { t: 'p', c: 'Cost articles often invent a single “average” for AI phone agents. DualSync will not. These are the five cost pieces that actually appear in quotes — including ours.' },
    { t: 'h2', c: '1. One-time setup' },
    { t: 'p', c: 'Agent design, scripts, calendar rules, testing and go-live. DualSync scopes this after a short call and includes it in a fixed quote.' },
    { t: 'h2', c: '2. Monthly platform + allowance' },
    { t: 'p', c: 'A monthly fee usually covers monitoring, small changes and a call-minute allowance on the voice provider. DualSync’s monthly quote states that allowance in writing.' },
    { t: 'h2', c: '3. Overage minutes' },
    { t: 'p', c: 'Usage above the allowance is billed at a rate agreed before you start — not a surprise after a busy month.' },
    { t: 'h2', c: '4. Integrations' },
    { t: 'p', c: 'CRM, calendar or internal API writeback that DualSync has not built for you before is a separate line. HubSpot or a custom API is fine; new work is quoted separately.' },
    { t: 'h2', c: '5. DIY on Retell or Twilio alone' },
    { t: 'p', c: 'You can pay a voice platform directly and build yourself. DualSync is for teams that want the agent, rules and handoff designed and owned — Retell accounts still stay in your name when we use Retell.' },
    { t: 'quote', c: 'Ask for setup, monthly allowance, overage rate and integration lines as separate numbers. Reject a single vague “from $X” with no scope.' },
  ],
  'whatsapp-business-api-pricing': [
    { t: 'p', c: 'People mix Meta’s WhatsApp usage fees with the studio that implements the API. Keep them separate.' },
    { t: 'h2', c: 'What Meta charges' },
    { t: 'p', c: 'For business-initiated conversations, Meta charges by conversation category. Rates are published in Meta’s WhatsApp Business Platform pricing docs and change over time. DualSync does not republish figures that go stale.' },
    { t: 'h2', c: 'What DualSync charges' },
    { t: 'p', c: 'A fixed quote after a short call for Cloud API setup, approved templates, webhooks, order-update flows and logging. That fee is independent of Meta’s per-message rates, which you pay to Meta.' },
    { t: 'h2', c: 'Templates and the 24-hour window' },
    { t: 'p', c: 'Business-started threads need approved templates. Free-form replies are allowed within 24 hours of the customer’s last message. DualSync’s journal on Cloud API order updates walks through that model.' },
    { t: 'h2', c: 'AI assistant vs transactional API' },
    { t: 'p', c: 'An AI chat assistant (lead capture on WhatsApp) and transactional order updates are different builds. Both can use the Cloud API; both inherit Meta’s usage rules. See the WhatsApp Business API page and the WhatsApp assistant offer page.' },
  ],
  'ai-receptionist-what-to-look-for': [
    { t: 'p', c: '“Best voice agent 2026” listicles name products DualSync does not rank. Here is a buyer checklist DualSync uses with clinics and enquiry-heavy shops instead.' },
    { t: 'h2', c: 'Checklist' },
    { t: 'ol', items: [
      'Answers on the first ring, including after hours',
      'Books only from hours and services you approve',
      'Never invents a price or promise',
      'Hands off emergencies and unclear calls with a transcript',
      'Writes bookings and summaries to calendar or CRM you own',
      'Keeps voice and phone accounts in your name',
      'Gives a fixed quote for setup and monthly allowance before go-live',
      'Lets you cancel the monthly plan without losing the accounts',
    ] },
    { t: 'h2', c: 'How DualSync fits' },
    { t: 'p', c: 'DualSync builds custom receptionists on Retell AI with n8n for booking and logging. Try the labelled Smile Dental demo (not a real client), then message a founder. If a hosted product like a CRM add-on is enough, use that — we will say so.' },
  ],
  'no-code-vs-custom-development': [
    { t: 'p', c: 'No-code vs custom comparisons often end in a fake winner. DualSync’s rule is narrower: pick the cheapest path that still owns the risk you care about.' },
    { t: 'h2', c: 'No-code is enough when' },
    { t: 'ul', items: [
      'The workflow is standard (forms, simple CRM, basic automations)',
      'You accept platform lock-in and per-seat growth',
      'You need something live this month more than you need unique data models',
    ] },
    { t: 'h2', c: 'Custom DualSync SaaS when' },
    { t: 'ul', items: [
      'You need multi-tenant isolation and your own roles',
      'Integrations or offline/mobile pieces do not fit a template',
      'You want to own the source code and infrastructure',
    ] },
    { t: 'h2', c: 'Cost and ownership' },
    { t: 'p', c: 'No-code is usually cheaper to start and more expensive to escape. Custom costs more in week one (fixed quote after scope) and leaves you with code you can host or move. DualSync also ships its own products (HiTasky, FilingKeeper), so the team knows both sides.' },
    { t: 'h2', c: 'Next step' },
    { t: 'p', c: 'Read the multi-tenant SaaS architecture note and the SaaS MVP page. If no-code is enough for your MVP, DualSync will tell you rather than sell a build.' },
  ],
  'voice-agent-qualify-book-crm': [
    { t: 'p', c: 'AI answers often cite product blogs about voice agents that qualify leads and write back to a CRM. DualSync’s version is the same job, built as a custom agent: Retell AI for the live call, DualSync for the checklist, booking rules, human handoff and integrations. Here is the flow we actually ship.' },
    { t: 'h2', c: '1. Open the call and set context' },
    { t: 'p', c: 'The agent greets with your business name, confirms it reached the right place, and asks how it can help. From the first turns it listens for intent — new enquiry, existing customer, wrong number — and routes the conversation instead of forcing one rigid menu.' },
    { t: 'h2', c: '2. Qualify with a fixed checklist' },
    { t: 'ul', items: [
      'What they need, in their own words',
      'Location or service area, so you do not book out-of-area work',
      'Urgency and preferred times',
      'Contact details, read back so spelling and numbers are correct',
    ] },
    { t: 'p', c: 'The agent only uses facts you approve for prices, hours and services. Anything unclear is not guessed.' },
    { t: 'h2', c: '3. Book from real availability' },
    { t: 'ol', items: [
      'Confirm the job details and area',
      'Look up open slots from the calendar or rules you connect',
      'Offer two or three specific times',
      'Lock the choice and repeat it back',
    ] },
    { t: 'h2', c: '4. Hand off when a person should decide' },
    { t: 'p', c: 'Emergencies, angry callers, unknown prices and high-stakes jobs transfer or flag to a human with the transcript and answers already captured. That is the same human-in-the-loop rule DualSync uses on WhatsApp and support agents.' },
    { t: 'h2', c: '5. Write back to CRM or internal systems' },
    { t: 'p', c: 'When the call ends, DualSync workflows (often n8n) create or update records through APIs you own — calendar, HubSpot or another CRM, WhatsApp summary, internal tools. Retell runs the voice layer; DualSync owns the writeback. New integrations are scoped and quoted separately. Retell and phone accounts stay in your name.' },
    { t: 'quote', c: 'Retell is the voice platform. DualSync is the studio that designs the agent, rules and CRM writeback.' },
    { t: 'h2', c: 'Where to try it' },
    { t: 'p', c: 'Call the labelled dental demo on the Voice AI page, read how we wire Retell and n8n, or message a founder for a fixed quote after a short call.' },
  ],
  'multi-tenant-saas-architecture': [
    { t: 'p', c: 'Guides from large clouds list multi-tenant best practices at a high level. For an MVP, DualSync keeps the list short and concrete: isolate tenants, define roles, and decide whether billing belongs in version one.' },
    { t: 'h2', c: '1. Tenant isolation' },
    { t: 'p', c: 'Every customer (tenant) must only see their own data. DualSync models tenancy in PostgreSQL and the API in week one so you do not bolt it on after the first sale. Shared tables without a tenant key are a non-starter.' },
    { t: 'h2', c: '2. Roles and admin' },
    { t: 'ul', items: [
      'End-user roles inside each tenant',
      'Tenant admin for invites and settings',
      'Optional platform admin for DualSync or your ops team',
    ] },
    { t: 'h2', c: '3. Billing and entitlements' },
    { t: 'p', c: 'If the MVP needs paid seats or plans, we design entitlements (what each plan may use) before wiring a payment provider. If you are still validating the workflow, we ship without billing and leave a clear place to add it — written in the scope so it is not forgotten.' },
    { t: 'h2', c: '4. Stack DualSync commonly uses' },
    { t: 'ul', items: [
      'React or similar front ends',
      'Django or Node APIs',
      'PostgreSQL and Docker',
      'n8n for digests and integrations when the product needs them',
    ] },
    { t: 'h2', c: '5. Ownership' },
    { t: 'p', c: 'You own the code, infrastructure accounts and data. DualSync can host and improve after launch, or you can run it yourself. A fixed quote comes after the one-week scope — we do not publish a SaaS price list.' },
    { t: 'h2', c: 'Where to go next' },
    { t: 'p', c: 'See the SaaS MVP development page for how a project runs, and the journal note on Friday builds for how you see progress each week.' },
  ],
  'manufacturing-erp-cost-factors': [
    { t: 'p', c: 'Other sites publish manufacturing ERP price bands. DualSync does not invent a list price. What we can state honestly is what moves a quote up or down for a mid-sized manufacturer, and how to compare any vendor over three years.' },
    { t: 'h2', c: 'What drives the cost' },
    { t: 'ul', items: [
      'Users and roles — order bookers, plant, finance, admins',
      'Modules — inventory, warehouse, production, sales, finance',
      'Offline field app — often the largest custom line for distributors',
      'Data migration from Excel or older software',
      'FBR digital invoicing — ask as its own line; DualSync has not shipped one yet',
      'Hosting and yearly support',
    ] },
    { t: 'h2', c: 'Subscription vs custom vs large platforms' },
    { t: 'p', c: 'Odoo or local SaaS is usually a subscription. SAP, Microsoft Dynamics and NetSuite add licences plus a partner. DualSync custom is a one-time build plus yearly support on a fixed quote after week one. Put every quote into a three-year total: setup or build + 36 months of fees, or build + three years of support.' },
    { t: 'h2', c: 'How DualSync quotes' },
    { t: 'p', c: 'Week one maps how production, stock and sales actually run. You get a written scope and a fixed quote before code. From week three you get a working build every Friday. If a ready-made product is enough, we will say so.' },
    { t: 'h2', c: 'Where to compare numbers' },
    { t: 'p', c: 'Use the three-year calculator on the ERP software price in Pakistan page with the quotes you already have. Read Custom ERP vs off-the-shelf for when not to buy a platform licence.' },
  ],
  'custom-erp-vs-off-the-shelf': [
    { t: 'p', c: 'Pakistani manufacturers and distributors usually hear the big names first — Odoo, SAP, Microsoft Dynamics, NetSuite — then a local subscription ERP, or a custom build. The right answer depends on how special your workflow is, not on which brochure AI answer engines repeat most often.' },
    { t: 'h2', c: 'When off-the-shelf is enough' },
    { t: 'p', c: 'If your process matches a standard template — basic inventory, invoices, a small team — Odoo or a local SaaS can be cheaper to start. Larger firms with partner budgets often land on SAP, Dynamics or NetSuite. You adapt the business to the software, pay licences or a subscription, and accept that deep field-booking or unusual approvals may be add-ons.' },
    { t: 'h2', c: 'When custom is worth it' },
    { t: 'p', c: `Custom makes sense when you have your own approval desk, your own credit rules, offline order bookers, multi-branch stock that must stay consistent, or you want to own the source code — cases where bolting a field app onto Dynamics or SAP is the expensive path. DualSync’s production work for ${CLIENT.legal} follows that pattern: ERP modules plus a field app and a verification desk on one core.` },
    { t: 'h2', c: 'What to ask any vendor' },
    { t: 'ul', items: [
      'Is FBR digital invoicing included, an add-on, or out of scope?',
      'Who owns the code and the database if we leave?',
      'Can the field app work with weak signal?',
      'Do we get a fixed quote after a written scope, before build?',
    ] },
    { t: 'p', c: 'DualSync’s view is written on the custom ERP and price guide pages. If a ready-made product is enough for you, we will say so rather than sell a build.' },
    { t: 'h2', c: 'Where to go next' },
    { t: 'p', c: 'Read Custom ERP software in Pakistan for what we build, and the ERP price guide for how to compare quotes over three years without guessing competitor list prices.' },
  ],
  'ai-agents-for-customer-support': [
    { t: 'p', c: 'Support teams want speed. Customers want correct answers. An AI agent that invents a price or a refund policy destroys both. DualSync designs support agents around what may run alone and what must wait for a person.' },
    { t: 'h2', c: 'What the agent may do alone' },
    { t: 'p', c: 'Opening hours, delivery areas, approved FAQs, and collecting name and need. Those steps are cheap to reverse and easy to ground in text you control.' },
    { t: 'h2', c: 'What must stay human' },
    { t: 'ul', items: [
      'Refunds, discounts and any promise about money',
      'Angry or abusive conversations',
      'Questions outside the approved knowledge',
      'Anything that would change an order after payment',
    ] },
    { t: 'h2', c: 'Handover with context' },
    { t: 'p', c: 'When the agent stops, the person who takes over should see the transcript, the score, and the customer details in one place — the same pattern DualSync uses on its own lead pipeline and on WhatsApp assistants. See also the human-in-the-loop journal note and the AI agents service page.' },
    { t: 'h2', c: 'Tools' },
    { t: 'p', c: 'We commonly wire Claude or similar models inside n8n, with WhatsApp Cloud API or website chat on the front. Phone support uses Retell AI with the same approval rules.' },
  ],
  'n8n-vs-make-for-smbs': [
    { t: 'p', c: 'Small businesses comparing automation tools usually ask “which is easier?” The better question is whether you need to own the runtime and talk to awkward APIs.' },
    { t: 'h2', c: 'When a simpler hosted tool wins' },
    { t: 'p', c: 'If you only sync a form to a spreadsheet and send a Slack ping, a hosted maker tool can be enough. Low volume, no custom code, no self-hosting.' },
    { t: 'h2', c: 'When DualSync chooses n8n' },
    { t: 'p', c: 'We self-host n8n on AWS or Hetzner when the client needs WhatsApp Cloud API templates and webhooks, ERP hooks, custom Code nodes, and a human approval step that is visible in the run history. Credentials stay on infrastructure they control.' },
    { t: 'h2', c: 'Make is not “wrong”' },
    { t: 'p', c: 'DualSync is not anti-Make. We are honest about geography and stack: for the Pakistani distribution and clinic workflows we see, n8n’s self-hosted model and custom nodes usually fit better. If a light Make scenario is enough, we will say so.' },
    { t: 'h2', c: 'Next steps' },
    { t: 'p', c: 'See the n8n automation in Pakistan page for how an engagement starts, and the AI agents page for the three workflows DualSync runs on its own pipeline.' },
  ],
  "offline-first-field-app-no-signal": [
    {
      "t": "p",
      "c": SHOW_CLIENT_NAME
        ? 'Order bookers for Pak Asian Foods work in markets, side streets and towns where signal comes and goes. A field app that needs a connection to save anything fails exactly where it is used. So PaFood follows one rule: the phone is the first place a record lives, and the network is just how it travels.'
        : 'Order bookers for an FMCG manufacturer work in markets, side streets and towns where signal comes and goes. A field app that needs a connection to save anything fails exactly where it is used. So PaFood follows one rule: the phone is the first place a record lives, and the network is just how it travels.',
    },
    {
      "t": "h2",
      "c": "Write first, send later"
    },
    {
      "t": "p",
      "c": "A visit is written to a local outbox the instant the booker checks in, before any network call is attempted. From that moment the record exists on the device. A crash, a flat battery or a week with no signal all end the same way once the phone reconnects: the visit arrives."
    },
    {
      "t": "p",
      "c": "The outbox is read and written one operation at a time. Without that, a check-out landing in the middle of a sync could be overwritten by the sync’s older copy, and the visit would quietly go back to “checked in”."
    },
    {
      "t": "h2",
      "c": "Exactly once, not at least once"
    },
    {
      "t": "p",
      "c": "Retrying is easy. Retrying without creating duplicates is the real problem. Each visit carries a `client_visit_id`, a UUID generated on the handset. The server has a unique index on that column, so a replayed upload is a no-op rather than a second visit."
    },
    {
      "t": "p",
      "c": "Because a retry can never do harm, the app can retry forever. That single property removes a whole class of “did it send or not?” bugs."
    },
    {
      "t": "h2",
      "c": "Show what has not been sent yet"
    },
    {
      "t": "p",
      "c": "The offline queue holds requests, but the booker needs to see their work. A separate list keeps shops and orders created on the device that the server has not accepted yet. Without it, a shop created with no signal vanished until the phone reconnected, and the booker could not book the order they were standing in the shop to take."
    },
    {
      "t": "p",
      "c": "Those records are marked as not synced. When the server accepts them they gain their real shop code and order number, and the lists refresh on their own, without anyone pulling to refresh."
    },
    {
      "t": "h2",
      "c": "When the server says “not yet”"
    },
    {
      "t": "p",
      "c": "Some money entries cannot be posted straight away, for example when the office has closed the day. Those entries are never dropped and never re-dated. They are kept with their original time and request ID and shown to the booker as held."
    },
    {
      "t": "ul",
      "items": [
        "Held: recoverable once the office re-opens the day, so it is retried with a growing pause.",
        "Blocked: a person has to act first. It is sent again only when the office has approved it, never because someone pressed retry."
      ]
    },
    {
      "t": "h2",
      "c": "The bug that kept bookers offline"
    },
    {
      "t": "p",
      "c": "The app checks connectivity with a quick probe. That probe used to time out after three seconds. On a weak field connection, a cold request (DNS, TCP and TLS from scratch) often takes longer than that, so the probe was cut off mid-handshake and the app decided it was offline."
    },
    {
      "t": "p",
      "c": "Once it believed it was offline it stopped making real requests, so no connection was ever warmed up, and every later probe was cold as well. Bookers stayed “offline” until they signed out and back in. The fix was longer probe timeouts and trusting a result for a short while instead of re-probing constantly."
    },
    {
      "t": "quote",
      "c": "An offline detector can cause the outage it is trying to detect."
    },
    {
      "t": "h2",
      "c": "Checks that need no network"
    },
    {
      "t": "p",
      "c": "Check-in is only allowed near the shop. GPS needs no network, so the distance and accuracy rules run on the handset; otherwise a booker in a dead zone could never check in. The server runs the identical rule again when the visit arrives. The copy on the phone is a convenience for the user, and the server stays the authority."
    },
    {
      "t": "h2",
      "c": "When the queue drains"
    },
    {
      "t": "ol",
      "items": [
        "On app start, to send anything left from the last session.",
        "When the app returns to the foreground, the usual moment a booker regains signal.",
        "On a periodic tick, to catch a reconnect while the app is open.",
        "Immediately, when the connectivity probe sees offline turn into online."
      ]
    },
    {
      "t": "h2",
      "c": "What we would tell anyone building a field app"
    },
    {
      "t": "ul",
      "items": [
        "Save locally before any network call. Treat the network as optional.",
        "Give every record an ID on the device and enforce it with a unique index on the server.",
        "Separate what is queued from what the user sees.",
        "Never drop or re-date money. Hold it, explain why, and let a person release it.",
        "Run safety rules on the device and again on the server."
      ]
    },
    {
      "t": "h2",
      "c": "Related reading"
    },
    {
      "t": "p",
      "c": "Google’s Android Developers guide on an offline-first data layer describes the same write-locally-then-sync idea for native apps. DualSync applies that pattern to React Native order booker apps for distributors: the phone is the source of truth until the server acknowledges each idempotent upload."
    }
  ],
  "ai-agent-human-in-the-loop": [
    {
      "t": "p",
      "c": "The most useful thing an agent can do is often to stop. An agent that routes leads, answers support questions or prepares invoices will meet cases it should not decide alone. Designing for those moments is most of the work, and it is the part that decides whether a team trusts the agent after the first week."
    },
    {
      "t": "h2",
      "c": "Sort actions by consequence, not by difficulty"
    },
    {
      "t": "p",
      "c": "We start by listing every action the agent can take and asking two questions about each: what does a mistake cost, and can it be undone?"
    },
    {
      "t": "ul",
      "items": [
        "Cheap and reversible, such as tagging a lead or drafting a reply: the agent acts alone.",
        "Costly but reversible, such as changing a booking: the agent acts and tells someone.",
        "Costly or irreversible, such as refunds, payments or messages to a customer: the agent drafts and a person approves."
      ]
    },
    {
      "t": "p",
      "c": "Confidence scores help, but they are not the boundary. A model can be very confident and still wrong, so the boundary is set by consequence."
    },
    {
      "t": "h2",
      "c": "Make the stop conditions explicit"
    },
    {
      "t": "p",
      "c": "Beyond the action list, we write down the situations that always go to a person: the customer is upset, the request involves money above a set amount, the data the agent needs is missing or contradictory, or the request matches nothing it has seen before. These are rules in code, not hopes in a prompt."
    },
    {
      "t": "h2",
      "c": "Hand over with context"
    },
    {
      "t": "p",
      "c": "A handoff that says “please review” just moves the work. A good one arrives as a small packet: what was asked, what the agent found, what it proposes and why it stopped. The person should be able to approve, edit or reject in one screen without reopening five systems."
    },
    {
      "t": "h2",
      "c": "Log every decision"
    },
    {
      "t": "p",
      "c": "Every action the agent takes and every handoff it makes is logged with its inputs. When something goes wrong you can see why, and when a type of handoff is always approved unchanged, you have evidence to let the agent do it alone."
    },
    {
      "t": "h2",
      "c": "Widen the boundary slowly"
    },
    {
      "t": "p",
      "c": "We launch with a narrow set of solo actions and widen it as the logs show which approvals were routine. Trust is earned per action, not granted to the agent as a whole."
    },
    {
      "t": "quote",
      "c": "An agent that asks at the right moment is worth more than one that is right most of the time."
    }
  ],
  "ai-receptionist-retell-n8n": [
    {
      "t": "p",
      "c": "A clinic misses calls when the front desk is busy or closed, and every missed call can be a lost appointment. We built a voice agent for a dental practice that answers every call, books appointments and writes each call back to the practice’s systems. This is how it is put together."
    },
    {
      "t": "h2",
      "c": "Two layers: voice and workflow"
    },
    {
      "t": "p",
      "c": "Retell AI handles the call itself: speech recognition, the language model that drives the conversation, and the voice the caller hears. It does not hold the business logic. When the caller wants something done, the agent calls a custom function, and each function is an n8n webhook."
    },
    {
      "t": "p",
      "c": "Keeping the two apart means the practice can change opening hours, appointment types or where data goes by editing a workflow, without touching the conversation design."
    },
    {
      "t": "h2",
      "c": "The functions the agent can call"
    },
    {
      "t": "ul",
      "items": [
        "Check availability: n8n reads the calendar and returns open slots for the requested day and treatment.",
        "Book: n8n creates the appointment and returns a confirmation the agent reads back.",
        "Take a message: for anything the agent should not handle, n8n records it for the team."
      ]
    },
    {
      "t": "p",
      "c": "After the call, a webhook sends the call summary and outcome to n8n, which stores it with the booking so the team can see what was said."
    },
    {
      "t": "h2",
      "c": "Designing the conversation"
    },
    {
      "t": "ul",
      "items": [
        "Read back every date and time before booking. Misheard times are the most common failure in voice booking.",
        "Let callers interrupt. People change their mind mid-sentence, and the agent has to follow.",
        "Know the limits. Medical questions and complaints are taken as messages for a person, not answered.",
        "Handle after-hours calls on purpose, with a clear promise about when someone will call back."
      ]
    },
    {
      "t": "h2",
      "c": "Testing before go-live"
    },
    {
      "t": "p",
      "c": "We script test calls for the awkward cases: a caller who gives a date as “next Friday”, one who wants two family members booked together, one who goes silent, one who asks something medical. Each must end in a correct booking or a clear handoff."
    },
    {
      "t": "quote",
      "c": "Keep the voice layer thin and the logic in workflows you can read."
    }
  ],
  "postgresql-schema-orders-routes-targets": [
    {
      "t": "p",
      "c": SHOW_CLIENT_NAME
        ? 'We design the schema before the screens, because everything else sits on it. PaFood runs orders, routes, targets and cash for a food distributor, and the decisions below are the ones that kept it understandable as it grew.'
        : 'We design the schema before the screens, because everything else sits on it. The sales system runs orders, routes, targets and cash for a food distributor, and the decisions below are the ones that kept it understandable as it grew.',
    },
    {
      "t": "h2",
      "c": "Separate the plan from what happened"
    },
    {
      "t": "p",
      "c": SHOW_CLIENT_NAME
        ? 'A route is a plan: which shops a booker should visit. What happened on a given day is different: when the route was started, which shops were actually visited, and where the phone was. PaFood keeps these apart, with `routes` and `route_shops` for the plan and `route_sessions` and `visits` for reality.'
        : 'A route is a plan: which shops a booker should visit. What happened on a given day is different: when the route was started, which shops were actually visited, and where the phone was. The sales system keeps these apart, with `routes` and `route_shops` for the plan and `route_sessions` and `visits` for reality.',
    },
    {
      "t": "p",
      "c": "Mixing the two is the classic mistake. Once a plan row is updated to record what happened, you can no longer answer the most useful question a manager asks: how did the day compare to the plan?"
    },
    {
      "t": "h2",
      "c": "Keep history, do not overwrite it"
    },
    {
      "t": "p",
      "c": "Orders are soft-deleted rather than removed, and changes to a submitted order go through an `edit_requests` table instead of editing the row in place. Money movements are recorded in a `ledger`. When someone asks why a balance is what it is, the answer is in the data, not in someone’s memory."
    },
    {
      "t": "h2",
      "c": "Make every write safe to repeat"
    },
    {
      "t": "p",
      "c": "Field devices retry. The server keeps `idempotency_keys` for incoming requests, and visits carry an ID generated on the phone with a unique index on the server. A request that arrives twice is recognised the second time instead of creating a second order or visit."
    },
    {
      "t": "h2",
      "c": "Targets are data, not code"
    },
    {
      "t": "p",
      "c": "Sales targets change every month and differ by person, so they live in tables (`targets`, and daily targets for bookers) rather than in application logic. Reports compare actual orders against these rows, and changing a target never needs a deploy."
    },
    {
      "t": "h2",
      "c": "Organise around how the business is shaped"
    },
    {
      "t": "p",
      "c": "Regions, branches, users and shops reflect how the company is actually organised, and every order can be traced back through them. That is what lets the web admin show performance by region, by branch and by salesman without special cases."
    },
    {
      "t": "h2",
      "c": "Our checklist"
    },
    {
      "t": "ul",
      "items": [
        "Plan and actual live in different tables.",
        "Nothing important is updated in place without a record of the change.",
        "Every write from a device is idempotent.",
        "Business rules that change often are rows, not code.",
        "The schema mirrors the organisation, so reports need no special cases."
      ]
    }
  ],
  "weekly-friday-builds": [
    {
      "t": "p",
      "c": "From the third week of a project, our clients get a link every Friday to a working version of their system. Not a slide, not a status update: software they can open and use. It is the habit that does the most to keep projects on track."
    },
    {
      "t": "h2",
      "c": "Reports describe, builds prove"
    },
    {
      "t": "p",
      "c": "A status report says a feature is “90% done”. A build shows whether it works. When the client can click through the order screen themselves, there is no gap between what we say and what exists."
    },
    {
      "t": "h2",
      "c": "Misunderstandings surface early"
    },
    {
      "t": "p",
      "c": "Most expensive problems in software are not bugs but misunderstandings: a screen built to the spec that does not match how the team actually works. A weekly build turns those into a five-minute conversation in week three instead of a rewrite in month three."
    },
    {
      "t": "h2",
      "c": "A fixed moment to steer"
    },
    {
      "t": "p",
      "c": "Friday gives the week a shape. We plan the slice on Monday, build through the week and walk through it with the client on a short call. Feedback goes straight into the next slice. Priorities can change every week without the project losing its way."
    },
    {
      "t": "h2",
      "c": "What it asks of us"
    },
    {
      "t": "ul",
      "items": [
        "Work is cut into slices that are useful on their own, not layers that only work at the end.",
        "Every build is deployable, so deployment is routine rather than an event.",
        "A founder is on every walkthrough, because the person who built it should hear the feedback."
      ]
    },
    {
      "t": "h2",
      "c": "What it asks of the client"
    },
    {
      "t": "p",
      "c": "About two hours a week: a short call and some time to try the build. Of everything we ask a client for, this is the one that matters most, because the build is only useful if someone who knows the business looks at it."
    },
    {
      "t": "quote",
      "c": "If it cannot be clicked, it has not shipped."
    }
  ],
  "whatsapp-cloud-api-order-updates": [
    {
      "t": "p",
      "c": "Customers read WhatsApp far more reliably than email, which makes it the natural channel for order confirmations and delivery updates. Doing it properly on the official Cloud API takes a little more setup than an unofficial tool, and saves a business from having its number blocked."
    },
    {
      "t": "h2",
      "c": "Why the official API"
    },
    {
      "t": "p",
      "c": "Unofficial tools automate a normal WhatsApp account, which breaks WhatsApp’s terms and can get the number banned with no warning. The Cloud API is Meta’s supported route for businesses: it is stable, it has proper delivery reporting, and the number stays safe."
    },
    {
      "t": "h2",
      "c": "Templates for messages you start"
    },
    {
      "t": "p",
      "c": "When the business starts the conversation, such as an order confirmation or a dispatch notice, the message must use a template approved by Meta in advance. Templates have placeholders for details like the customer’s name or order number. Write them early, because approval is part of the timeline."
    },
    {
      "t": "h2",
      "c": "The 24-hour window"
    },
    {
      "t": "p",
      "c": "When a customer messages the business, a 24-hour window opens in which the business can reply freely, without a template. Outside that window, only templates can be sent. Design the flows around this: updates are templates, conversations happen inside the window."
    },
    {
      "t": "h2",
      "c": "Know what was delivered"
    },
    {
      "t": "p",
      "c": "The API reports each message’s status by webhook: sent, delivered, read or failed. We store every outgoing message and update its status as these arrive, and keep templates in the database alongside the log. When a customer says they never got the update, the answer takes seconds."
    },
    {
      "t": "h2",
      "c": "Practical details"
    },
    {
      "t": "ul",
      "items": [
        "Store phone numbers in international format, so every message is addressed correctly.",
        "Only message customers who have agreed to receive WhatsApp updates.",
        "Retry failed sends with a pause, and alert a person if a message keeps failing.",
        "Use buttons and lists in templates to let customers answer without typing."
      ]
    }
  ]
};

/** Minutes to read at ~220 words a minute. */
export function readMinutes(post: Post): number {
  const body = BODIES[post.slug] ?? [];
  const text = [post.answer, ...body.flatMap((b) => ('c' in b ? [b.c] : 'items' in b ? b.items : [...b.headers, ...b.rows.flat()]))].join(' ');
  return Math.max(2, Math.round(text.split(/\s+/).length / 220));
}
