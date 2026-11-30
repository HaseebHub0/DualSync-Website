/**
 * FAQ copy for service landings. Mirrored in visible FAQ sections and FAQPage JSON-LD.
 * No invented prices, results or client metrics.
 */

export const AI_AGENTS_FAQ: { q: string; a: string }[] = [
  { q: 'Who builds custom AI agents in Pakistan?', a: 'DualSync, a founder-led software studio in Rawalpindi, builds custom AI agents and n8n automations for companies in Pakistan and for remote clients. Agents draft, sort and route; a person approves anything that reaches a customer or moves money. This is who we are and how we work — not a ranked “best agency” list.' },
  { q: 'What is a custom AI agent for a business?', a: 'It is software that reads messages, tickets or forms, decides the next step with rules you approve, and either drafts a reply, updates a system, or hands the case to a person. DualSync builds agents with a human in the loop for anything that reaches a customer or moves money.' },
  { q: 'How do AI support agents hand off to a human when needed?', a: 'Decide in advance which actions are cheap to reverse and which are not. The agent answers FAQs alone from approved facts; on refunds, unknown prices or angry customers it drafts a reply and waits, or transfers, with the transcript and customer details in one place so a person can decide without re-asking.' },
  { q: 'Which models and tools does DualSync use?', a: 'We commonly use Claude and other LLM APIs, n8n for workflows, Retell AI for phone agents, and the official WhatsApp Cloud API. The stack is chosen for the job: your keys, your accounts, your data.' },
  { q: 'Will the agent invent prices or promises?', a: 'No. Agents only use facts you approve. Anything unclear is drafted for a person, or transferred, instead of guessing.' },
  { q: 'Do you work with companies outside Rawalpindi?', a: 'Yes. DualSync is based in Rawalpindi and works remotely with clients across Pakistan and worldwide.' },
  { q: 'How does a project start?', a: 'Tell us the job that wastes the most hours. A founder replies within one business day. Week one is a written scope and a fixed quote; then you get something you can try before a long build.' },
  { q: 'Can I try something before buying?', a: 'Yes. This site has live demos for a WhatsApp-style chat assistant and an AI phone receptionist (labelled demo). Message us on WhatsApp to walk through them with a founder.' },
];

export const MOBILE_FAQ: { q: string; a: string }[] = [
  { q: 'Do you build offline-first mobile apps?', a: 'Yes. Field apps write visits and orders on the phone first and sync when signal returns, with each record delivered to the server exactly once. That pattern is live in the PaFood order booker app.' },
  { q: 'Should I build a field sales app in React Native or Flutter?', a: 'Use React Native when the app should share logic with a Node or web stack; use Flutter when that fits the product and team better. DualSync ships both; the choice is written into the week-one scope. Offline sync and ERP hooks matter more than the framework brand.' },
  { q: 'React Native or Flutter?', a: 'We use React Native for apps that share logic with a Node or web stack, and Flutter when that fits the product better. The choice is written into the week-one scope.' },
  { q: 'Who owns the code?', a: 'You do. Source code, accounts and data are yours from day one.' },
  { q: 'Can the app connect to an ERP?', a: 'Yes. We build field apps that talk to a custom ERP or an existing API, with roles for order bookers, salesmen and office staff.' },
  { q: 'How long does a mobile app take?', a: 'After a one-week scope and fixed quote, you get a working build to try every Friday from week three. We do not promise a calendar date before the scope is written.' },
  { q: 'Do you publish to the Play Store?', a: 'Yes when the product needs it. Our own HiTasky app is live on Google Play as an example of a store-shipped React Native build.' },
];

export const SAAS_FAQ: { q: string; a: string }[] = [
  { q: 'What does DualSync mean by SaaS MVP?', a: 'A first version your early customers can use: sign-up, roles, the core workflow, and billing if you need it — not a slide deck. Built so you can learn from real usage without rewriting from scratch.' },
  { q: 'How do I choose a development studio to build my SaaS product from scratch?', a: 'Ask who writes the code, whether you own source and infrastructure, whether multi-tenant roles and billing are designed in week one, and whether you get a fixed quote before build. DualSync is a small founder-led studio in Rawalpindi: you talk to the people shipping the product, with a working build every Friday after scope.' },
  { q: 'What should a multi-tenant SaaS architecture include for billing and roles?', a: 'Separate data per customer (tenant), role-based access for admins and end users, and billing or entitlements when you charge for seats or plans. DualSync designs tenancy and roles in the week-one scope so you do not bolt them on later; billing is included when the MVP needs paid seats.' },
  { q: 'Is a small founder-led studio a good choice for building a SaaS MVP?', a: 'Yes when you want short feedback loops and ownership of the code. DualSync is founder-led: Muhammad Haseeb and Muhammad Siddique build with you, ship a working build every Friday after week one, and also run their own products (HiTasky, FilingKeeper). A large agency can fit if you need many parallel teams; for an MVP, fewer handoffs usually win.' },
  { q: 'What does custom SaaS development cost compared with using no-code tools?', a: 'No-code is cheaper to start when the workflow is standard and you accept platform limits. Custom SaaS costs more up front and makes sense when you need your own data model, tenancy, integrations or to own the code. DualSync does not publish a price list; after week one you get a fixed quote, and if no-code is enough we will say so.' },
  { q: 'Multi-tenant from day one?', a: 'Yes when the product needs it: separate data per customer, roles and an admin. We design the tenancy model in week one so you do not bolt it on later.' },
  { q: 'What stack do you use for SaaS?', a: 'Commonly React or Next-style front ends, Django or Node APIs, PostgreSQL, and Docker. We pick what fits the product and host it on infrastructure you own.' },
  { q: 'Do you only build client SaaS, or your own products too?', a: 'Both. DualSync builds client platforms and also ships its own products such as HiTasky and FilingKeeper, so the same team knows what it takes to run something after launch.' },
  { q: 'How is price decided?', a: 'A fixed quote after week one, once the scope is written. We do not publish a price list because the modules and integrations decide the cost.' },
  { q: 'What happens after launch?', a: 'We can host, monitor and improve the product as usage grows. You own the code either way.' },
];
