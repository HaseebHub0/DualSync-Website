/**
 * Single source of truth for every route's <head>: title, description and
 * JSON-LD. Used at runtime by useSEO and at build time by the prerender
 * script, so what a crawler or AI engine reads matches what a visitor sees.
 *
 * Every fact here is already stated on the site. Do not add claims here that
 * the pages do not make.
 */
import { POSTS, POST_AUTHORS, getPost, type Post } from './journal';
import { OFFERS } from './offers';
import { CLIENT, SHOW_CLIENT_NAME } from './siteFlags';
import { AI_AGENTS_FAQ, MOBILE_FAQ, SAAS_FAQ } from './serviceFaqs';
import { RESTAURANT_FAQ } from './restaurants';

export const SITE = 'https://dualsyncagency.com';
export const OG_IMAGE = `${SITE}/og-image.png`;
const ORG_ID = `${SITE}/#organization`;
const FOUNDER_ID = `${SITE}/#founder`;

/**
 * The one public entity. Declared once per page (site-wide, injected by the
 * prerender script); every other schema block points at it by @id. Only
 * facts the site already states. Unconfirmed facts (founding year, Behance
 * profile) are deliberately left out until the owner confirms them.
 */
const organization = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  '@id': ORG_ID,
  name: 'DualSync',
  alternateName: 'DualSync Agency',
  url: `${SITE}/`,
  email: 'contact@dualsyncagency.com',
  telephone: '+92-310-7951063',
  image: OG_IMAGE,
  logo: { '@type': 'ImageObject', url: `${SITE}/favicon.png`, width: 1024, height: 1024 },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Rawalpindi',
    addressRegion: 'Punjab',
    addressCountry: 'PK',
  },
  areaServed: [
    { '@type': 'Country', name: 'Pakistan' },
    { '@type': 'Place', name: 'Worldwide' },
  ],
  founder: {
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: 'Muhammad Haseeb',
    jobTitle: 'Founder & CEO',
    sameAs: ['https://www.linkedin.com/in/muhammad-haseeb-739884317'],
  },
  employee: [
    {
      '@type': 'Person',
      name: 'Zahid Rahim',
      jobTitle: 'Senior graphic and brand designer',
      sameAs: ['https://www.linkedin.com/in/thezahid/', 'https://www.behance.net/thezahid'],
    },
    {
      '@type': 'Person',
      name: 'Muhammad Siddique',
      jobTitle: 'Backend developer',
      sameAs: ['https://www.linkedin.com/in/muhammad-siddique-88aa98284/'],
    },
  ],
  knowsAbout: [
    'Custom ERP software',
    'Manufacturing and FMCG ERP',
    'Offline-first field sales and order booking apps',
    'AI agents and business process automation',
    'Voice AI agents built to order',
    'WhatsApp Business API automation',
    'n8n workflow automation',
    'Custom SaaS MVP development',
    'Mobile app development (React Native, Flutter)',
    'Restaurant ordering websites and POS',
    'Brand identity and graphic design',
    'Django',
    'React',
    'PostgreSQL',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: 'contact@dualsyncagency.com',
    telephone: '+92-310-7951063',
    availableLanguage: ['English', 'Urdu'],
  },
  slogan: 'Brand to systems under one roof.',
  description:
    'Founder-led studio in Rawalpindi that builds brand identity, websites, apps, POS, ERP, social and AI agents for businesses in Pakistan and worldwide. Clients own the code and data.',
  disambiguatingDescription:
    'DualSync is a founder-led software and brand studio in Rawalpindi, Pakistan that builds custom ERP, field apps, AI agents and identity systems. It is not the DualSync hearing-aid technology associated with MED-EL or Starkey, and it is not DualSync Solutions (dualsyncsolution.com). Zahid Rahim is the senior brand designer, not a cofounder.',
  sameAs: ['https://www.linkedin.com/company/dualsync-agency/', 'https://www.instagram.com/dualsync.agency/'],
};

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  url: `${SITE}/`,
  name: 'DualSync',
  alternateName: 'DualSync Agency',
  description: 'Custom ERP, field sales apps, AI agents and SaaS from a founder-led studio in Rawalpindi, Pakistan.',
  publisher: { '@id': ORG_ID },
  inLanguage: 'en',
};

/** Site-wide JSON-LD, emitted exactly once in every page's <head>. */
export const SITE_SCHEMA = [organization, website];

export type Seo = {
  path: string;
  title: string;
  description: string;
  schema: object[];
  ogType?: 'website' | 'article';
};

const crumbs = (items: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...items].map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: `${SITE}${path}`,
  })),
});

const webPage = (path: string, name: string, description: string, type = 'WebPage') => ({
  '@context': 'https://schema.org',
  '@type': type,
  '@id': `${SITE}${path}#webpage`,
  url: `${SITE}${path}`,
  name,
  description,
  isPartOf: { '@id': `${SITE}/#website` },
  about: { '@id': ORG_ID },
  inLanguage: 'en',
});

/** Questions answered on /process (visible on the page, mirrored here). */
/** Questions answered on /erp-software-pakistan (visible there, mirrored as FAQPage). */
export const PK_FAQ: { q: string; a: string }[] = [
  { q: 'What is a custom ERP system?', a: 'A custom ERP is enterprise software built around how your company already runs — inventory, production, sales and finance in one system you own — instead of forcing you into a vendor’s template. DualSync designs and builds that software; you own the source code and data from day one.' },
  { q: 'Who builds custom ERP software for companies in Pakistan?', a: CLIENT.pkFaqWho },
  { q: 'Have you built an ERP for a Pakistani company before?', a: CLIENT.pkFaqBuilt },
  { q: 'Which is the best ERP software in Pakistan?', a: 'There is no single best. Local accounting/ERP packs and Odoo suit standard workflows; SAP Business One, Dynamics 365 or NetSuite suit larger firms with partner budgets; DualSync custom ERP fits when offline order bookers, a KPO desk or rules you must own are core. If a ready-made product is enough, we will say so.' },
  { q: 'Which ERP is best for small businesses in Pakistan?', a: 'Most small businesses should start with a local subscription ERP or Odoo-class tool for accounting and inventory, not a full custom build. Choose DualSync custom when field sales offline, multi-branch rules or ownership of the code matter more than a low monthly fee.' },
  { q: 'What is the price range for ERP software in Pakistan?', a: 'There is no honest universal range on a brochure. Subscription ERPs charge monthly; platforms add licences and partner fees; custom builds are a one-time project plus support. DualSync does not publish a PKR list price — after week one you get a fixed quote. Use our ERP price guide’s three-year calculator with the quotes you collect.' },
  { q: 'How much does a custom ERP cost in Pakistan?', a: 'There is no list price: the scope decides it. Users, modules, a field app, FBR invoicing, data migration and support all change the total. We give a fixed quote in week one, before any build starts, and our ERP price guide explains what to compare.' },
  { q: 'Why choose custom ERP development in Pakistan over off-the-shelf software like SAP or Odoo?', a: 'Choose SAP or Odoo when a standard template fits. Choose custom DualSync when paper/WhatsApp orders, low-signal routes or your own approval desks are the product — and you want full IP. Custom costs more up front; platforms cost less to start and more to bend.' },
  { q: 'Custom ERP or Odoo / SAP?', a: 'Same rule: Odoo or local SaaS for standard work; SAP, Dynamics or NetSuite with a partner when the process matches; DualSync custom when you need offline field booking, a KPO-style check, or to own the code.' },
  { q: 'Can you build your own ERP system?', a: 'Yes — that is DualSync’s work. A founder-led team in Rawalpindi maps your process in week one, quotes a fixed price, then ships working builds every Friday. You own the finished system. Building alone without a studio is possible but rare for manufacturers who also need a field app.' },
  { q: 'ERP software vs accounting software: which do you need?', a: 'Accounting software tracks money. An ERP also ties inventory, production, sales and often a field app into the same books. If you only need ledgers and invoices, start with accounting software. If order bookers, warehouses and production must share one truth, you need ERP — custom or off-the-shelf.' },
  { q: 'Is cloud ERP better than on-premise ERP?', a: 'Cloud is usually simpler to host and update; on-premise fits firms that must keep the server in-house. DualSync deploys either: cloud ERP you control, or your own server. Ownership of code and data does not depend on where it runs.' },
  { q: 'What should a manufacturing company look for in an ERP?', a: 'Inventory and warehouse by branch, production planning that matches the plant, sales and finance in the same system, a path for FBR digital invoicing if it applies, and — for distributors — true offline field order booking. Ask who owns the code and whether week one ends in a fixed quote.' },
  { q: 'Can the app work where mobile signal is weak?', a: CLIENT.pkFaqOffline },
  { q: 'Do you work with companies outside Rawalpindi and Islamabad?', a: 'Yes. We work remotely with companies across Pakistan — including Lahore, Karachi and Multan — and worldwide.' },
  { q: 'Is it an off-the-shelf ERP?', a: 'No. Each system is designed around how your business already runs, and you own the source code, infrastructure, accounts and data from day one.' },
  { q: 'How do we start?', a: 'Send two questions and your email through the contact page. A founder replies within one business day. In the first week we map how your business runs and give you a written scope and a fixed quote.' },
  { q: 'What is the typical timeline and process for a custom ERP project?', a: 'Week one: written scope and fixed quote. Week two: clickable screens. From week three: a working build every Friday, module by module. We do not promise a calendar end date before the scope is written.' },
  { q: 'How long does a custom ERP take to build?', a: 'After a one-week scope, you get a working build to try every Friday from week three. A full ERP is delivered module by module, so the first modules are in use before the last are finished. We do not promise a date before the scope is written.' },
  { q: 'Why does DualSync use a fixed-price engagement?', a: 'So you know the cost before build starts. After the week-one scope is written, the quote is fixed for that scope. Changes later are scoped as new lines — not open-ended hourly surprise.' },
  { q: 'Should we choose a custom ERP, Odoo or SAP?', a: 'Choose Odoo or a local SaaS if your workflow is standard and your team is small. Choose SAP, Microsoft Dynamics or NetSuite when you have a partner budget and processes that match those platforms. Choose a custom DualSync ERP when you need offline field booking, your own approval desks, or to own the code. If a ready-made product is enough, we will say so.' },
  { q: 'What is the best way to get a custom ERP built for a food manufacturing company?', a: 'For most food manufacturers, do not build finance and inventory from scratch. Start with a configurable ERP (Odoo, or SAP / NetSuite / Dynamics if you have a partner budget) for standard modules, then custom-build only what those products do badly: offline order bookers, a KPO check, and rules you must own. DualSync is that custom half — a manufacturing ERP and the PaFood sales system for an FMCG manufacturer. Fixed quote after a one-week scope; you own the custom code.' },
  { q: 'Should an FMCG manufacturer buy off-the-shelf ERP or build a custom one?', a: 'Buy off-the-shelf for core finance, inventory and supply chain when the workflow is standard (Odoo, SAP, Dynamics or NetSuite). Build custom only for unique pieces: paper and WhatsApp orders, low-signal routes, or a KPO desk. DualSync will say so if a platform is enough; otherwise we build the custom modules and offline field app you own.' },
  { q: 'How do I choose a software studio to build an ERP covering inventory, production and finance?', a: 'Platform vendors sell licences; a studio ships the system. Ask who writes the code, whether you own source and data, whether they have shipped inventory, production and finance together with field apps, and whether week one ends in a written scope and fixed quote. DualSync is founder-led in Rawalpindi by Muhammad Haseeb — not a Dynamics or SAP reseller.' },
  { q: 'Which ERP software has FBR digital invoicing built in?', a: 'It varies by product and partner — ask each vendor for FBR digital invoicing as its own line. DualSync has not built an FBR integration yet; if you need one we scope it with your tax advisor before build. Confirm current rules on the official FBR site.' },
  { q: 'Can the ERP handle FBR invoicing?', a: 'FBR digital invoicing applies to some businesses. We have not built an FBR integration yet, so if you need one we scope it as separate custom work with your tax advisor and quote it as its own line before anything is built. Ask any vendor the same question.' },
  { q: 'Can you migrate data from Tally, QuickBooks or Excel?', a: 'Yes. Migration from Excel and older desktop tools (including Tally- or QuickBooks-style exports) is planned in week one: what moves, what is cleaned, and how totals are checked against your books before go-live.' },
  { q: 'Can you move our existing data into the new system?', a: 'Moving data from Excel sheets and older software is planned in the week-one scope: what moves, what is cleaned, and how the totals are checked against your books before go-live.' },
  { q: 'What training and support do you provide after go-live?', a: 'We train the roles that use the system and stay on for hosting, monitoring and improvements. A founder replies within one business day in Pakistan time. You can leave later with the code and data — there is no lock-in.' },
];

export const FAQ: { q: string; a: string }[] = [
  { q: 'Who will I actually work with?', a: 'Muhammad Haseeb, the founder, with specialists for brand (Zahid Rahim — not a cofounder), 3D, social and backend. There are no account managers: you talk to the people doing the work, from the first call to launch day and after.' },
  { q: 'How soon will I see working software?', a: 'In week one we map how your business runs and give you a written scope and a fixed quote. In week two you get clickable screens and a build plan. From week three you get a working build you can try every Friday.' },
  { q: 'How is the price decided?', a: 'After the first week. Once the scope is written down you get a fixed quote, so you know the cost before the build starts.' },
  { q: 'Who owns the code and the data?', a: 'You do. Source code, infrastructure, accounts and data are yours from day one.' },
  { q: 'What happens after launch?', a: 'We host, monitor and improve the system as your team grows, so it keeps up with the business.' },
  { q: 'How quickly do you reply?', a: 'A founder replies to every message within one business day.' },
  { q: 'Where are you based?', a: 'In Rawalpindi, Pakistan, working with clients worldwide since 2025.' },
];

/** Questions answered on the home page (visible there, mirrored as FAQPage). */
export const HOME_FAQ: { q: string; a: string }[] = [
  {
    q: 'What does DualSync build?',
    a: 'Custom ERP and business systems, AI agents and automation, SaaS, websites and mobile apps, with brand design and social alongside. Founder Muhammad Haseeb leads engineering; Zahid Rahim leads brand and graphics (he is not a cofounder). You own the code and data.',
  },
  {
    q: 'Does DualSync do branding as well as software?',
    a: 'Yes. Brand identity, packaging, menus and print are a first-class service led by Zahid Rahim, alongside ERP, apps, POS and AI. See /services and /restaurants.',
  },
  PK_FAQ[1],
  FAQ[0],
  FAQ[1],
  FAQ[2],
  FAQ[3],
  FAQ[4],
  {
    q: 'Can I message you on WhatsApp?',
    a: 'Yes. Message us on WhatsApp at +92 310 7951063, use the contact form, or email contact@dualsyncagency.com. A founder replies within one business day.',
  },
];

/** FAQs for /order-booker-app (also the FAQPage JSON-LD). Nothing here promises a price or a result. */
export const ORDER_FAQ: { q: string; a: string }[] = [
  { q: 'What is an order booker app?', a: 'An order booker app is a mobile app that FMCG field staff use to take shop orders on their phone instead of on paper. It saves orders offline, sends them to the office when signal returns, and shows routes and targets.' },
  { q: 'What is the best field sales app for distributors who work in low-signal areas?', a: 'Cloud CRM field apps (Salesforce and similar) need a reliable connection. For low-signal routes prefer an offline-first app that writes every visit and order on the phone first and syncs when signal returns, with each record reaching the server exactly once. DualSync builds that for distributors; PaFood for an FMCG manufacturer runs this way. Compare ready-made, cloud CRM and custom in our offline field sales apps guide.' },
  { q: 'How do offline-first order booking apps sync data when the connection returns?', a: 'Each record is saved on the device with an ID created on the handset. When the network returns the app uploads pending work; the server uses a unique index on that ID so a retry cannot create a duplicate. That is how DualSync designs field apps such as PaFood.' },
  { q: 'How can a distribution company stop taking orders over WhatsApp and paper?', a: 'Replace slips and photo-orders with one offline field app, a web admin and an office check before dispatch — not another CRM chat thread. DualSync did that with PaFood for an FMCG manufacturer: order bookers capture on the phone offline, the KPO desk verifies, and the office sees one queue instead of WhatsApp threads.' },
  { q: 'Should a distributor buy an order booking app or build a custom one?', a: 'A ready-made app suits a small distributor with a standard workflow. A custom build makes sense when you have your own approval desk, your own rules, an ERP to connect to, or you want to own the code. That is DualSync’s view, and if a ready-made app is enough for you we will say so.' },
  { q: 'Does an order booker app work without internet?', a: CLIENT.orderFaqOffline },
  { q: 'Can the office check orders before they are dispatched?', a: CLIENT.orderFaqKpo },
  { q: 'Who owns the code and the data?', a: 'You do. The client owns the code and the data.' },
  { q: 'How does a project start and how long does it take?', a: 'In week one we map how your distribution runs and give you a written scope and a fixed quote. Week two is clickable screens and a build plan, and from week three you get a working build to try every Friday. We do not promise a delivery date before the scope is written.' },
  { q: 'How much does it cost?', a: 'A fixed quote after week one, before any build starts. The price depends on the size of your team and what the app must connect to, so we do not publish a price list.' },
];

/** FAQs for /whatsapp-business-api-pakistan. */
export const WA_API_FAQ: { q: string; a: string }[] = [
  { q: 'What is the WhatsApp Business API?', a: 'It is Meta’s official Cloud API for businesses to send and receive WhatsApp messages with approved templates, webhooks and delivery reports. DualSync implements it; we do not use unofficial account bridges.' },
  { q: 'Is DualSync a Meta Business Solution Provider?', a: 'We implement the Cloud API for your business (templates, webhooks, order updates). We do not claim to be a Meta BSP. Accounts and numbers stay in your name where Meta’s process allows.' },
  { q: 'How much does WhatsApp messaging cost?', a: 'Meta charges per conversation category for business-initiated messages. Those rates are published by Meta and change over time — check Meta’s official pricing docs. DualSync’s build fee is a separate fixed quote after a short call.' },
  { q: 'Can you send order and delivery updates?', a: 'Yes. That is a common build: templates for confirmed, dispatched and delivered, triggered from your ERP or n8n, with statuses logged from webhooks.' },
  { q: 'How do we start?', a: 'Message us on WhatsApp at +92 310 7951063 or use the contact form. A founder replies within one business day.' },
];

/** FAQs for /n8n-automation-pakistan. */
export const N8N_FAQ: { q: string; a: string }[] = [
  { q: 'Should I hire an n8n expert or buy templates?', a: 'Templates suit a standard workflow you can run yourself. Hire an expert when you need self-hosted setup, custom nodes, WhatsApp or ERP hooks, or a human-in-the-loop design. If a template is enough, DualSync will say so.' },
  { q: 'Does DualSync work with companies outside Islamabad and Rawalpindi?', a: 'Yes. We work remotely with companies across Pakistan and worldwide. DualSync is based in Rawalpindi.' },
  { q: 'Do you self-host n8n?', a: 'Yes. We commonly self-host n8n on AWS or Hetzner with your credentials, so you own the workflows and the data.' },
  { q: 'How do we start?', a: 'Tell us the one job that wastes the most hours. A founder replies within one business day with whether n8n is the right tool and a path to a fixed quote.' },
];

/** FAQs for /ai-receptionist-pakistan. The dental agent is a demo. */
export const RECEPTIONIST_FAQ: { q: string; a: string }[] = [
  { q: 'Is the dental voice agent on this page a real DualSync client?', a: 'No. The Smile Dental Clinic agent is a live DEMO of a made-up clinic. It is labelled demo in the heading, body and schema. Your voice agent would use your services, hours and rules.' },
  { q: 'What is the best voice agent for a small service business?', a: 'Pick one that answers every call, books from approved hours, only uses facts you approve, and hands unclear calls to a person with a written summary. DualSync builds custom voice agents for clinics and enquiry-heavy businesses; try the labelled demo on this site, then get a fixed quote after a short call.' },
  { q: 'How do AI phone agents qualify callers and book appointments automatically?', a: 'The agent asks what the caller needs, checks rules you set (service, urgency, area), looks up available slots, confirms the booking and writes it back. DualSync wires voice (often Retell AI) to booking and workflow tools such as n8n so the phone layer stays thin and the business logic is readable.' },
  { q: 'Can a voice AI agent write call details back into my CRM or internal system?', a: 'Yes. DualSync agents log a transcript and summary and can create or update records through webhooks or APIs you own — calendar, HubSpot or another CRM, WhatsApp or internal tools. New integrations we have not built before are scoped and quoted separately; you keep the CRM account in your name.' },
  { q: 'How much does it cost to build a custom AI phone answering agent?', a: 'It depends on call volume and what the agent must connect to. After a short call DualSync sends a fixed quote with one-time setup and a monthly fee that includes a call-minute allowance; usage above that is billed at an agreed rate. Provider accounts stay in your name.' },
  { q: 'Should I use HubSpot or a custom DualSync voice agent?', a: 'Use HubSpot when a standard CRM and marketing stack is enough. Choose DualSync when you need a custom voice agent on your number that books from your rules and writes into systems you own via API.' },
  { q: 'Does DualSync use Retell AI?', a: 'Yes. DualSync builds voice agents on Retell AI for the live call, with n8n for booking and logging. Retell runs the voice; DualSync designs the agent, rules and integrations. Accounts stay in your name. Try the labelled demo on this site.' },
  { q: 'Who is a DualSync voice agent for?', a: 'Clinics, dental practices and other enquiry-heavy businesses that miss calls after hours or when the desk is busy.' },
  { q: 'Will callers know it is an AI?', a: 'We recommend telling them, and the agent can say so at the start. Many callers just want the answer or the booking.' },
  { q: 'How do we start?', a: 'Message us on WhatsApp or use the contact form. A founder replies within one business day. You can also try the demo call on this page.' },
];

/** FAQs for /erp-software-price-pakistan. */
export const PRICE_FAQ: { q: string; a: string }[] = [
  { q: 'How much does ERP software cost in Pakistan?', a: 'There is no single price. A subscription ERP is charged monthly, a custom ERP is a one-time build plus yearly support, and an international ERP adds a partner’s setup. Ask each vendor for a written quote and compare the total over three years, including setup, support, FBR integration, data migration and hosting.' },
  { q: 'How much does a custom ERP system for a mid-sized manufacturer typically cost?', a: 'There is no typical list price. For a mid-sized manufacturer the total usually turns on users, modules (inventory, production, sales, finance), whether you need an offline field app, data migration, FBR invoicing and yearly support. DualSync gives a fixed quote after a one-week scope; use the three-year calculator on this page to compare quotes you already have.' },
  { q: 'Is a custom ERP cheaper than a subscription in the long run?', a: 'It depends on how many users and modules you need and how long you keep it. Put each quote into the three-year calculator on this page: setup or build plus 36 months of subscription, against build plus three years of support.' },
  { q: 'Does ERP pricing in Pakistan include FBR digital invoicing?', a: 'Not always. Some vendors include it, others sell it as an add-on or through an integrator, so ask for it as its own line in the quote and ask who maintains it.' },
  { q: 'What does DualSync charge?', a: 'A fixed quote after the first week, before any build starts. The scope decides the price, so we do not publish a price list.' },
];

export const SERVICES: [string, string][] = [
  [
    'Brand identity and graphic design',
    'Identity, packaging, menus and print led by Zahid Rahim — so the brand matches the product you ship.',
  ],
  ['AI agents', 'Agents that handle support, lead routing and back-office work, with a human in the loop where it matters.'],
  ['Voice AI', 'Phone agents that answer every call, qualify, book and write it all back to your systems.'],
  ['Custom SaaS', 'Multi-tenant platforms with billing, roles and dashboards, built to scale from day one.'],
  ['ERP and enterprise systems', 'Inventory, production, sales, finance and POS in one system your whole team actually uses.'],
  ['Web and mobile apps', 'Ordering sites, offline-first field apps and storefronts that sync when the signal comes back.'],
  ['n8n automation', 'Custom nodes, lead routing, invoices and reports, self-hosted on AWS or Hetzner.'],
  ['WhatsApp systems', 'Order and shipping updates, routing, a shared inbox and broadcasts on the official Cloud API.'],
  ['Product design', 'Prototypes, dashboards and mobile-first user journeys in Figma.'],
  ['3D and motion', 'Product renders, character animation and Unreal environments.'],
  ['Social content and ads', 'Calendars, Meta ads and loyalty pushes paired with brand and ordering work.'],
];

const person = (name: string, jobTitle: string, image: string, extra: Record<string, unknown> = {}) => ({
  '@type': 'Person',
  ...extra,
  name,
  jobTitle,
  image: `${SITE}${image}`,
  worksFor: { '@id': ORG_ID },
});

const postSchema = (p: Post) => [
  {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${SITE}/journal/${p.slug}#article`,
    headline: p.title,
    description: p.description,
    abstract: p.answer,
    datePublished: p.published,
    dateModified: p.updated,
    articleSection: p.category,
    keywords: p.topic,
    image: OG_IMAGE,
    inLanguage: 'en',
    mainEntityOfPage: `${SITE}/journal/${p.slug}`,
    author: POST_AUTHORS.map((name) => ({
      '@type': 'Person',
      ...(name === 'Muhammad Haseeb' ? { '@id': FOUNDER_ID } : {}),
      name,
      worksFor: { '@id': ORG_ID },
    })),
    publisher: { '@id': ORG_ID },
  },
  crumbs([['Journal', '/journal'], [p.title, `/journal/${p.slug}`]]),
];

const STATIC: Seo[] = [
  {
    path: '/',
    title: 'DualSync | Custom ERP, AI & Apps Studio | Pakistan',
    description:
      'Founder-led software studio in Rawalpindi building custom ERP, AI automation, SaaS and apps, with brand design alongside. You own the code.',
    schema: [
      webPage(
        '/',
        'DualSync — founder-led software studio',
        'Founder-led software studio in Rawalpindi building custom ERP, AI automation, SaaS and apps, with brand design alongside. You own the code.',
      ),
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQ.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  },
  {
    path: '/services',
    title: 'Services: brand, ERP, apps and AI | DualSync',
    description:
      'Brand identity, websites, apps, POS, ERP, social and AI under one roof. DualSync offer menu — not shipped case studies.',
    schema: [
      webPage(
        '/services',
        'Services',
        'Brand identity, websites, apps, POS, ERP, social and AI under one roof. DualSync offer menu — not shipped case studies.',
      ),
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'DualSync services',
        itemListElement: SERVICES.map(([name, description], i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: { '@type': 'Service', name, description, provider: { '@id': ORG_ID }, areaServed: 'Worldwide' },
        })),
      },
      crumbs([['Services', '/services']]),
    ],
  },
  {
    path: '/projects',
    title: 'Work: ERP, field apps, AI and SaaS in production | DualSync',
    description: 'Shipped systems already in production: ERP, field apps, AI and SaaS. This page is case studies, not the services menu.',
    schema: [webPage('/projects', 'Work', 'Shipped systems already in production: ERP, field apps, AI and SaaS. This page is case studies, not the services menu.', 'CollectionPage'), crumbs([['Work', '/projects']])],
  },
  {
    path: '/pafood-case-study',
    title: CLIENT.caseStudyTitle,
    description: CLIENT.caseStudyMeta,
    schema: [
      {
        ...webPage('/pafood-case-study', CLIENT.caseStudyCrumb, CLIENT.caseStudyMeta),
        about: {
          '@type': 'Organization',
          name: CLIENT.schemaOrgName,
          ...(SHOW_CLIENT_NAME
            ? { address: { '@type': 'PostalAddress', addressLocality: 'Multan', addressCountry: 'PK' } }
            : {}),
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        '@id': `${SITE}/pafood-case-study#article`,
        headline: CLIENT.caseStudyHeadline,
        description: CLIENT.caseStudyDesc,
        articleSection: 'Case study',
        datePublished: '2026-11-27',
        dateModified: '2026-11-30',
        image: [`${SITE}/assets/work/pafood-overview.webp`, `${SITE}/assets/work/pafood-analytics.webp`],
        inLanguage: 'en',
        mainEntityOfPage: `${SITE}/pafood-case-study`,
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        about: {
          '@type': 'Organization',
          name: CLIENT.schemaOrgName,
          ...(SHOW_CLIENT_NAME
            ? { address: { '@type': 'PostalAddress', addressLocality: 'Multan', addressCountry: 'PK' } }
            : {}),
        },
      },
      crumbs([['Work', '/projects'], [CLIENT.caseStudyCrumb, '/pafood-case-study']]),
    ],
  },
  {
    path: '/process',
    title: 'Process: Listen, Architect, Build, Run | DualSync',
    description: 'Listen, Architect, Build, Run. How the work actually happens, and the answers to the questions people ask before starting.',
    schema: [
      webPage('/process', 'Process', 'Listen, Architect, Build, Run. How the work actually happens.'),
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      crumbs([['Process', '/process']]),
    ],
  },
  {
    path: '/about',
    title: 'Team: founder-led, zero handoffs | DualSync',
    description: 'Founder-led studio. Meet Haseeb, brand designer Zahid Rahim, and the DualSync craft team.',
    schema: [
      {
        ...webPage(
          '/about',
          'Team',
          'Founder-led studio. Meet Muhammad Haseeb, senior brand designer Zahid Rahim, and the DualSync team.',
          'AboutPage',
        ),
        mainEntity: {
          '@id': ORG_ID,
          '@type': 'Organization',
          employee: [
            person('Muhammad Haseeb', 'Founder & CEO', '/assets/haseeb-v2-720.webp', {
              '@id': FOUNDER_ID,
              sameAs: ['https://www.linkedin.com/in/muhammad-haseeb-739884317'],
            }),
            person('Zahid Rahim', 'Senior graphic and brand designer', '/assets/zahid-720.webp'),
            person('Muhammad Siddique', 'Backend Developer', '/assets/siddique-720.webp'),
            person('Sajid Rahim', '3D artist and animator', '/assets/sajid-400.webp'),
            person('Kiran Haroon', 'Social media manager', '/assets/kiran-400.webp'),
          ],
        },
      },
      crumbs([['Team', '/about']]),
    ],
  },
  {
    path: '/journal',
    title: 'Journal: engineering notes on AI agents, SaaS and ERP | DualSync',
    description: 'Engineering notes on AI agents, SaaS and enterprise systems, and what broke.',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        '@id': `${SITE}/journal#blog`,
        url: `${SITE}/journal`,
        name: 'DualSync Journal',
        description: 'Engineering notes on AI agents, SaaS and enterprise systems, and what broke.',
        publisher: { '@id': ORG_ID },
        blogPost: POSTS.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE}/journal/${p.slug}`, datePublished: p.published })),
      },
      crumbs([['Journal', '/journal']]),
    ],
  },
  {
    path: '/careers',
    title: 'Careers: we hire rarely | DualSync',
    description: 'We hire rarely. Show us something you built.',
    schema: [webPage('/careers', 'Careers', 'We hire rarely. Show us something you built.'), crumbs([['Careers', '/careers']])],
  },
  {
    path: '/erp-software-pakistan',
    title: 'Custom ERP Software Pakistan | DualSync Rawalpindi',
    description: 'Custom ERP software in Pakistan for manufacturers and distributors: inventory, sales, finance, FBR scoping and offline field apps. You own the code.',
    schema: [
      webPage('/erp-software-pakistan', 'Custom ERP software Pakistan', 'Custom ERP software in Pakistan for manufacturers and distributors: inventory, sales, finance, FBR scoping and offline field apps. You own the code.'),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Custom ERP software development in Pakistan',
        serviceType: 'Custom ERP and business software development',
        description: 'Custom ERP systems for Pakistani manufacturers, distributors and retailers: inventory, warehouse, production, sales, finance and an offline field app for order bookers. Fixed quote after a one-week scope. The client owns the code and data.',
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'Country', name: 'Pakistan' },
        audience: { '@type': 'BusinessAudience', audienceType: 'FMCG, distribution, manufacturing and retail companies' },
        subjectOf: { '@type': 'CreativeWork', name: CLIENT.creativeWorkName, url: 'https://dualsyncagency.com/pafood-case-study' },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: PK_FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      crumbs([['ERP software in Pakistan', '/erp-software-pakistan']]),
    ],
  },
  {
    path:   '/order-booker-app',
    title: 'Order Booker App for FMCG Distributors in Pakistan | DualSync',
    description: 'An offline-first order booker app for FMCG distributors in Pakistan: GPS routes, order checks before dispatch and reports. You own the code.',
    schema: [
      webPage('/order-booker-app', 'Order booker app for FMCG distributors', 'An offline-first order booker app built around how your distribution runs: GPS routes, an order check before dispatch and reports. You own the code.'),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Custom order booker app and order booking software',
        serviceType: 'Field sales and order booking software for FMCG distributors',
        description: 'An offline-first order booker app, web admin and order verification desk, built around how a distributor already works. The client owns the code and data.',
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'Country', name: 'Pakistan' },
        subjectOf: { '@type': 'CreativeWork', name: CLIENT.creativeWorkName, url: 'https://dualsyncagency.com/pafood-case-study' },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: ORDER_FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      crumbs([['Order booker app', '/order-booker-app']]),
    ],
  },
  {
    path: '/erp-software-price-pakistan',
    title: 'ERP Software Price in Pakistan (2026) | DualSync',
    description: 'What affects ERP software prices in Pakistan: subscription vs custom, FBR invoicing, users and modules. A builder’s guide for FMCG distributors.',
    schema: [
      webPage('/erp-software-price-pakistan', 'ERP software price in Pakistan', 'What affects ERP software prices in Pakistan: subscription vs custom, FBR invoicing, users and modules. A builder’s guide for FMCG distributors.'),
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        '@id': `${SITE}/erp-software-price-pakistan#article`,
        headline: 'ERP software price in Pakistan: what an FMCG ERP really costs',
        description: 'What affects ERP software prices in Pakistan: subscription vs custom, FBR invoicing, users and modules. A builder’s guide for FMCG distributors.',
        articleSection: 'Guide',
        datePublished: '2026-11-29',
        dateModified: '2026-11-29',
        inLanguage: 'en',
        mainEntityOfPage: `${SITE}/erp-software-price-pakistan`,
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: PRICE_FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      crumbs([['ERP software price in Pakistan', '/erp-software-price-pakistan']]),
    ],
  },
  {
    path: '/ai-automations',
    title: 'Custom AI Agent Development in Pakistan | DualSync',
    description: 'DualSync builds AI agents and n8n automations for Pakistani businesses: lead triage, WhatsApp updates, voice agents and reports. People in control.',
    schema: [
      webPage('/ai-automations', 'Custom AI agent development', 'DualSync builds AI agents and n8n automations for Pakistani businesses: lead triage, WhatsApp updates, voice agents and reports. People in control.'),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Custom AI agent development',
        serviceType: 'AI agent development and business process automation',
        description: 'AI agents and n8n workflows for lead triage, WhatsApp order updates, voice agents built to order, reporting and data entry, with human approval for anything that goes out.',
        provider: { '@id': ORG_ID },
        areaServed: [{ '@type': 'Country', name: 'Pakistan' }, { '@type': 'Place', name: 'Worldwide' }],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: AI_AGENTS_FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      crumbs([['AI agents and automation', '/ai-automations']]),
    ],
  },
  {
    path: '/mobile-app-development-pakistan',
    title: 'Mobile App Development in Pakistan | DualSync',
    description: 'Offline-first React Native and Flutter apps for field teams in Pakistan. DualSync builds order booker apps and store products. Founder reply in one day.',
    schema: [
      webPage('/mobile-app-development-pakistan', 'Mobile app development in Pakistan', 'Offline-first React Native and Flutter apps for field teams in Pakistan.'),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Mobile app development in Pakistan',
        serviceType: 'Offline-first mobile and field sales app development',
        description: 'React Native and Flutter apps with offline-first sync, ERP connections and Play Store delivery. Fixed quote after week one. Client owns the code.',
        provider: { '@id': ORG_ID },
        areaServed: [{ '@type': 'Country', name: 'Pakistan' }, { '@type': 'Place', name: 'Worldwide' }],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: MOBILE_FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      crumbs([['Mobile app development in Pakistan', '/mobile-app-development-pakistan']]),
    ],
  },
  {
    path: '/saas-mvp-development',
    title: 'SaaS MVP Development Agency | DualSync',
    description: 'Founder-led MVP and multi-tenant SaaS development from Rawalpindi. React, Django or Node, PostgreSQL. You own the code. Founder reply in one day.',
    schema: [
      webPage('/saas-mvp-development', 'SaaS MVP development', 'Founder-led MVP and multi-tenant SaaS development from Rawalpindi.'),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'SaaS MVP development',
        serviceType: 'Custom SaaS and MVP software development',
        description: 'Multi-tenant SaaS platforms and first product versions with roles, core workflows and optional billing. Fixed quote after week one. Client owns the code.',
        provider: { '@id': ORG_ID },
        areaServed: [{ '@type': 'Country', name: 'Pakistan' }, { '@type': 'Place', name: 'Worldwide' }],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: SAAS_FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      crumbs([['SaaS MVP development', '/saas-mvp-development']]),
    ],
  },
  {
    path: '/whatsapp-business-api-pakistan',
    title: 'WhatsApp Business API in Pakistan | DualSync',
    description: 'DualSync implements Meta’s WhatsApp Cloud API in Pakistan: templates, webhooks and order updates. Meta rates apply; fixed quote for the build.',
    schema: [
      webPage('/whatsapp-business-api-pakistan', 'WhatsApp Business API in Pakistan', 'DualSync implements Meta’s WhatsApp Cloud API in Pakistan: templates, webhooks and order updates.'),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'WhatsApp Business API implementation in Pakistan',
        serviceType: 'WhatsApp Cloud API setup, templates and webhooks',
        description: 'Implementation of Meta’s official WhatsApp Cloud API for order updates, templates and webhooks. Meta’s per-message pricing applies separately. Fixed quote for DualSync’s build after a short call.',
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'Country', name: 'Pakistan' },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: WA_API_FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      crumbs([['WhatsApp Business API in Pakistan', '/whatsapp-business-api-pakistan']]),
    ],
  },
  {
    path: '/n8n-automation-pakistan',
    title: 'n8n Automation Agency in Pakistan | DualSync',
    description: 'Hire DualSync for self-hosted n8n in Pakistan: custom nodes, lead routing, WhatsApp and ERP hooks, human in the loop. Founder reply within one business day.',
    schema: [
      webPage('/n8n-automation-pakistan', 'n8n automation agency in Pakistan', 'Hire DualSync for self-hosted n8n in Pakistan: custom nodes, lead routing, WhatsApp and ERP hooks, human in the loop.'),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'n8n automation agency in Pakistan',
        serviceType: 'Self-hosted n8n workflow automation',
        description: 'Self-hosted n8n on AWS or Hetzner, custom nodes, lead routing, WhatsApp and ERP hooks, with human approval for customer-facing steps.',
        provider: { '@id': ORG_ID },
        areaServed: [{ '@type': 'Country', name: 'Pakistan' }, { '@type': 'Place', name: 'Worldwide' }],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: N8N_FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      crumbs([['n8n automation in Pakistan', '/n8n-automation-pakistan']]),
    ],
  },
  {
    path: '/ai-receptionist-pakistan',
    title: 'Voice AI Agent in Pakistan | DualSync',
    description: 'DualSync builds voice agents to order for clinics in Pakistan. Try the labelled dental demo call. Founder reply within one business day.',
    schema: [
      webPage('/ai-receptionist-pakistan', 'Voice AI in Pakistan', 'DualSync builds voice agents to order for clinics in Pakistan. Try the labelled dental demo call.'),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Voice AI agent in Pakistan',
        serviceType: 'Custom voice agent for clinics and enquiry-heavy businesses',
        description: 'Voice agent that answers calls, books appointments and logs summaries. The Smile Dental Clinic agent on this page is a DEMO of a made-up clinic, not client work.',
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'Country', name: 'Pakistan' },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: RECEPTIONIST_FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      crumbs([['Voice AI in Pakistan', '/ai-receptionist-pakistan']]),
    ],
  },
  ...OFFERS.map((o): Seo => {
    const title = `${o.name} | DualSync`;
    const description = o.meta;
    return {
      path: o.path,
      title,
      description,
      schema: [
        webPage(o.path, o.name, description),
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: o.name,
          serviceType: o.eyebrow,
          description: o.lead,
          provider: { '@id': ORG_ID },
          areaServed: { '@type': 'Place', name: 'Worldwide' },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: o.faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        },
        crumbs([[o.name, o.path]]),
      ],
    };
  }),
  {
    path: '/privacy',
    title: 'Privacy Policy | DualSync',
    description: 'What DualSync collects when you use this website, why, who processes it and how to have it deleted. Google Analytics loads only if you accept it.',
    schema: [webPage('/privacy', 'Privacy Policy', 'What DualSync collects when you use this website and how to have it deleted.'), crumbs([['Privacy Policy', '/privacy']])],
  },
  {
    path: '/terms',
    title: 'Terms of Use | DualSync',
    description: 'The terms for using dualsyncagency.com: using the site, our content, links to other sites and liability. Client work is covered by a separate agreement.',
    schema: [webPage('/terms', 'Terms of Use', 'The terms for using dualsyncagency.com.'), crumbs([['Terms of Use', '/terms']])],
  },
  {
    path: '/contact',
    title: 'Contact DualSync: a founder replies within one business day',
    description: 'Two questions and your email. A founder replies within one business day.',
    schema: [webPage('/contact', 'Contact', 'Two questions and your email. A founder replies within one business day.', 'ContactPage'), crumbs([['Contact', '/contact']])],
  },
  {
    path: '/restaurants',
    title: 'Own Your Orders | Restaurant Apps by DualSync',
    description: 'Own your restaurant brand and orders. DualSync builds identity, 3D visuals, ordering site, app and POS, plus social. Rawalpindi team. Free commission check.',
    schema: [
      webPage(
        '/restaurants',
        'Restaurants, cafés and bakeries',
        'Brand identity, 3D food visuals, your own ordering website, app and POS, and social that brings customers back. One DualSync team in Rawalpindi.',
      ),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Restaurant brand, ordering and POS systems',
        serviceType: 'Restaurant branding, ordering website and app, POS and social',
        description:
          'DualSync builds brand identity, 3D food visuals, ordering websites and apps, POS and social for restaurants, cafés, bakeries and food brands in Pakistan. No DualSync per-order commission. Fixed quote after Week 0. Client owns code and data.',
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'Country', name: 'Pakistan' },
        audience: {
          '@type': 'BusinessAudience',
          audienceType: 'Restaurants, cafés, bakeries, cloud kitchens and food retail brands',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: RESTAURANT_FAQ.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
      crumbs([['Restaurants', '/restaurants']]),
    ],
  },
  {
    path: '/leak-check',
    title: 'Sales Leak Check for Distributors | DualSync',
    description: 'Five questions on orders, stock, routes and cash. See where sales may be leaking — then get a free check on WhatsApp.',
    schema: [
      webPage(
        '/leak-check',
        'Sales Leak Check',
        'Five questions on orders, stock, routes and cash. See where sales may be leaking — then get a free check on WhatsApp.',
      ),
      crumbs([['Sales Leak Check', '/leak-check']]),
    ],
  },
];

export const POST_SEO: Seo[] = POSTS.map((p) => ({
  path: `/journal/${p.slug}`,
  title: `${p.title} | DualSync Journal`,
  description: p.description,
  schema: postSchema(p),
  ogType: 'article',
}));

/**
 * Search titles (50-60 chars) and meta descriptions (140-160 chars), tuned per
 * route. On-page headings stay as designed; these only feed <head>.
 */
const META: Record<string, [string, string]> = {
  '/': [
    'DualSync | Custom ERP, AI & Apps Studio | Pakistan',
    'Founder-led software studio in Rawalpindi building custom ERP, AI automation, SaaS and apps, with brand design alongside. You own the code.',
  ],
  '/services': [
    'Services: Brand, ERP, Apps and AI | DualSync',
    'Brand identity, websites, apps, POS, ERP, social and AI under one roof. DualSync offer menu — not shipped case studies.',
  ],
  '/projects': [
    'Work: ERP, Field Apps, AI and SaaS in Production | DualSync',
    'Shipped work, not the services menu: ERP, field order apps, AI and SaaS already running in production.',
  ],
  '/pafood-case-study': [
    CLIENT.caseStudyTitle,
    CLIENT.caseStudyDesc,
  ],
  '/process': [
    'Our Process: Listen, Architect, Build and Run | DualSync',
    'How a DualSync project runs: a written scope and fixed quote in week one, clickable screens in week two, then a working build you can try every Friday.'
  ],
  '/about': [
    'Team: Founder-Led, Zero Handoffs | DualSync, Pakistan',
    'Meet DualSync: founder Muhammad Haseeb, brand designer Zahid Rahim, Sajid Rahim, Kiran Haroon and backend developer Muhammad Siddique. Rawalpindi studio.'
  ],
  '/journal': [
    'Journal: Engineering Notes on AI, SaaS and ERP | DualSync',
    'Engineering notes from DualSync on AI agents, Voice AI, SaaS architecture, offline-first apps and ERP systems, written by the people who built them.'
  ],
  '/careers': [
    'Careers at DualSync: Join a Small Remote Software Studio',
    'DualSync hires rarely. We look for people who finish things, write clearly and own the outcome. Show us something you built and the founder will reply.'
  ],
  '/contact': [
    'Contact DualSync: a founder replies within one business day',
    'Tell us what is breaking: two questions and your email. A founder replies within one business day. Based in Rawalpindi, Pakistan, working worldwide.'
  ],
  '/restaurants': [
    'Own Your Orders | Restaurant Apps by DualSync',
    'Own your restaurant brand and orders. DualSync builds identity, 3D, ordering site, app and POS, plus social. Rawalpindi. Free commission check.',
  ],
  '/leak-check': [
    'Sales Leak Check for Distributors | DualSync',
    'Five questions on orders, stock, routes and cash. See where sales may be leaking — then get a free check on WhatsApp.',
  ],
  '/erp-software-pakistan': [
    'Custom ERP Software Pakistan | DualSync Rawalpindi',
    'Custom ERP software in Pakistan for manufacturers and distributors: inventory, sales, finance, FBR scoping and offline field apps. You own the code.',
  ],
  '/order-booker-app': [
    'Order Booker App for FMCG Distributors in Pakistan | DualSync',
    'An offline-first order booker app for FMCG distributors in Pakistan: GPS routes, order checks before dispatch and reports. You own the code.',
  ],
  '/ai-voice-agent': [
    'AI Voice Receptionist in Pakistan | DualSync',
    'An AI phone receptionist that answers every call, books appointments and sends you a summary. Try the live demo call. Quote after a short call.',
  ],
  '/whatsapp-automation': [
    'WhatsApp Business API & Chat Assistant, Pakistan | DualSync',
    'An AI assistant for your WhatsApp and website that answers questions and passes you the leads. Official Cloud API. Quote after a short call.',
  ],
  '/ai-automations': [
    'Custom AI Agent Development in Pakistan | DualSync',
    'DualSync builds AI agents and n8n automations for Pakistani businesses: lead triage, WhatsApp updates, voice agents and reports. People in control.',
  ],
  '/mobile-app-development-pakistan': [
    'Mobile App Development in Pakistan | DualSync',
    'Offline-first React Native and Flutter apps for field teams in Pakistan. DualSync builds order booker apps and store products. Founder reply in one day.',
  ],
  '/saas-mvp-development': [
    'SaaS MVP Development Agency | DualSync',
    'Founder-led MVP and multi-tenant SaaS development from Rawalpindi. React, Django or Node, PostgreSQL. You own the code. Founder reply in one day.',
  ],
  '/erp-software-price-pakistan': [
    'ERP Software Price in Pakistan (2026) | DualSync',
    'What affects ERP software prices in Pakistan: subscription vs custom, FBR invoicing, users and modules. A builder’s guide for FMCG distributors.',
  ],
  '/whatsapp-business-api-pakistan': [
    'WhatsApp Business API in Pakistan | DualSync',
    'DualSync implements Meta’s WhatsApp Cloud API in Pakistan: templates, webhooks and order updates. Meta rates apply; fixed quote for the build.',
  ],
  '/n8n-automation-pakistan': [
    'n8n Automation Agency in Pakistan | DualSync',
    'Hire DualSync for self-hosted n8n in Pakistan: custom nodes, lead routing, WhatsApp and ERP hooks, with a human in the loop.',
  ],
  '/ai-receptionist-pakistan': [
    'Voice AI Agent in Pakistan | DualSync',
    'DualSync builds voice agents to order for clinics in Pakistan. Try the labelled dental demo call. Founder reply within one business day.',
  ],
  '/privacy': [
    'Privacy Policy: What We Collect and Why | DualSync',
    'What DualSync collects when you use this website, why, who processes it and how to have it deleted. Google Analytics loads only if you accept it.'
  ],
  '/terms': [
    'Terms of Use for dualsyncagency.com | DualSync Studio',
    'The terms for using dualsyncagency.com: using the site, our content, links to other sites and liability. Client work is covered by a separate agreement.'
  ],
  '/journal/ai-agent-human-in-the-loop': [
    'When an AI Agent Should Stop and Ask a Human | DualSync',
    'How we design AI agents for back-office work so they act on their own where mistakes are cheap and hand over to a person, with context, where they are not.'
  ],
  '/journal/ai-receptionist-retell-n8n': [
    'Building an AI Receptionist with Retell AI and n8n',
    'How we built a phone receptionist that answers calls, books appointments and logs every call, using Retell AI for the voice and n8n webhooks for the logic.'
  ],
  '/journal/offline-first-field-app-no-signal': [
    CLIENT.journalOfflineTitle,
    'How an offline-first order app keeps visits, orders and payments safe on the phone when the network drops, then delivers each one exactly once.',
  ],
  '/journal/postgresql-schema-orders-routes-targets': [
    'PostgreSQL Schema for Orders, Routes and Targets | DualSync',
    'How we model orders, routes and targets in PostgreSQL for a distributor: plan versus reality, history instead of overwrites, and idempotency keys.'
  ],
  '/journal/weekly-friday-builds': [
    'Why We Ship a Working Build Every Friday | DualSync',
    'Why every DualSync project ships a working build every Friday instead of status reports, and what that weekly rhythm changes for the client and the team.'
  ],
  '/journal/whatsapp-cloud-api-order-updates': [
    'WhatsApp Order Updates on the Official Cloud API | DualSync',
    'Send order and delivery updates on WhatsApp the reliable way: Meta’s official Cloud API, approved templates, the 24-hour window and delivery webhooks.'
  ],
  '/journal/custom-erp-vs-off-the-shelf': [
    'Custom ERP vs Off-the-Shelf Software in Pakistan | DualSync',
    'When a ready-made ERP is enough, when a custom build is worth it, and what DualSync asks before quoting.',
  ],
  '/journal/voice-agent-qualify-book-crm': [
    'How AI Voice Agents Qualify, Book and Write to CRM | DualSync',
    'The call flow DualSync builds on Retell AI: qualify, book, hand off when needed, and log every detail to systems you own.',
  ],
  '/journal/offline-field-sales-apps-comparison': [
    'Offline Field Sales Apps: How to Compare | DualSync',
    'Ready-made apps vs cloud CRM vs custom offline order bookers for low-signal distribution — DualSync’s comparison guide.',
  ],
  '/journal/flutter-vs-react-native-field-apps': [
    'Flutter vs React Native for Field Sales Apps | DualSync',
    'When DualSync picks React Native or Flutter for offline order bookers — and when a ready-made field app is enough.',
  ],
  '/journal/whatsapp-chatbot-lead-generation': [
    'WhatsApp AI Chatbot Lead Generation How-To | DualSync',
    'Official Cloud API, approved FAQs, lead capture and human handoff for small shops. Meta rates stay separate from the build fee.',
  ],
  '/journal/ai-voice-agent-cost-models': [
    'AI Voice Agent Cost Models Explained | DualSync',
    'Setup, monthly allowance, overage, integrations and DIY platform fees — what goes into a DualSync quote after a short call.',
  ],
  '/journal/whatsapp-business-api-pricing': [
    'WhatsApp Business API Pricing: Meta vs Build Fee | DualSync',
    'Meta’s Cloud API conversation rates versus DualSync’s fixed quote for templates, webhooks and integrations.',
  ],
  '/journal/ai-receptionist-what-to-look-for': [
    'AI Receptionist Checklist for Small Business | DualSync',
    'What to look for in a voice receptionist — booking rules, handoff, CRM writeback, accounts in your name — not a fake best-of list.',
  ],
  '/journal/no-code-vs-custom-development': [
    'No-Code vs Custom Development for SaaS MVPs | DualSync',
    'When no-code is enough, when DualSync builds custom multi-tenant SaaS, and how ownership differs.',
  ],
  '/journal/multi-tenant-saas-architecture': [
    'Multi-Tenant SaaS: Tenancy, Roles and Billing | DualSync',
    'What DualSync puts in a SaaS MVP from week one: tenant isolation, roles, and billing-ready foundations. You own the code.',
  ],
  '/journal/manufacturing-erp-cost-factors': [
    'Manufacturing ERP Cost Drivers (2026) | DualSync',
    'What drives a manufacturing ERP quote — users, modules, field apps, migration, FBR, support — without invented list prices.',
  ],
  '/journal/ai-agents-for-customer-support': [
    'AI Agents for Customer Support: What Stays Human | DualSync',
    'How DualSync designs support agents so they answer FAQs alone and hand over money, refunds and unclear cases with full context.',
  ],
  '/journal/n8n-vs-make-for-smbs': [
    'n8n vs Make for Small Businesses | DualSync',
    'A practical comparison for SMBs that need WhatsApp and ERP hooks: when DualSync self-hosts n8n, and when a simpler tool is enough.',
  ],
};

export const ALL_SEO: Seo[] = [...STATIC, ...POST_SEO].map((s) =>
  META[s.path] ? { ...s, title: META[s.path][0], description: META[s.path][1] } : s,
);

export function seoFor(path: string): Seo {
  const hit = ALL_SEO.find((s) => s.path === path);
  if (hit) return hit;
  const slug = path.startsWith('/journal/') ? path.slice('/journal/'.length) : '';
  const post = slug ? getPost(slug) : undefined;
  if (post) return POST_SEO.find((s) => s.path === `/journal/${post.slug}`)!;
  return { path, title: 'Page not found | DualSync', description: 'This page does not exist.', schema: [] };
}

/** Props for useSEO on a given route. */
export function seoProps(path: string) {
  const s = seoFor(path);
  return { title: s.title, description: s.description, canonical: s.path, schema: s.schema, ogType: s.ogType ?? 'website' };
}
