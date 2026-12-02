/**
 * Explanatory workflows shown by <WorkflowViz>. Every stage describes what a
 * DualSync system actually does (see the PaFood case study, /ai-automations
 * and the voice demo). The `packet` lines are illustrative sample data, and
 * each workflow says so on screen. No metrics, no invented clients.
 */
export type WorkflowTone = 'field' | 'offline' | 'sync' | 'ai' | 'human' | 'system';

export type WorkflowStage = {
  /** Short stage label shown on the rail. */
  k: string;
  /** One-line title shown in the detail card. */
  t: string;
  /** Plain-English explanation of what happens at this stage. */
  p: string;
  /** What the record looks like as it leaves this stage (illustrative). */
  packet: string;
  tone: WorkflowTone;
  /** Optional group label (used by the engineering process to map to Listen / Architect / Build / Run). */
  group?: string;
};

export type Workflow = {
  id: string;
  label: string;
  title: string;
  lead: string;
  stages: WorkflowStage[];
  note: string;
};

export const FMCG_FLOW: Workflow = {
  id: 'fmcg',
  label: 'FMCG order flow',
  title: 'How one shop order travels, signal or no signal',
  lead: 'The phone is the first place an order lives. The network is only how it travels.',
  stages: [
    { k: 'Booker app', t: 'The day starts on the phone', p: 'The order booker opens the app and sees today’s route, the shops to visit and the day’s target.', packet: 'route · today’s shops · target', tone: 'field' },
    { k: 'Order capture', t: 'Order booked at the shop', p: 'The booker checks in near the shop using GPS and enters the order on the phone instead of a paper slip or a WhatsApp photo.', packet: 'order · shop #214 · 6 lines', tone: 'field' },
    { k: 'Offline storage', t: 'Saved on the device first', p: 'The order is written to the phone before any network call, with an ID created on the handset. A dead zone, crash or flat battery cannot lose it.', packet: 'saved locally · not yet synced', tone: 'offline' },
    { k: 'Signal returns', t: 'Connectivity comes back', p: 'When the phone reconnects, the app picks up every pending visit, order and payment and starts sending them.', packet: 'queue · pending uploads', tone: 'sync' },
    { k: 'Data sync', t: 'Delivered exactly once', p: 'The server accepts each record by its handset ID exactly once, so a retry can never create a duplicate order.', packet: 'synced · duplicate-safe', tone: 'sync' },
    { k: 'KPO check', t: 'The office verifies it', p: 'A verification desk (KPO) reviews every order. A wrong shop, missing item or unusual discount is caught here, not at the customer’s door.', packet: 'verified by KPO desk', tone: 'human' },
    { k: 'Warehouse', t: 'Stock and inventory', p: 'Approved orders move to the warehouse side. With an ERP link, stock is checked against inventory for the branch.', packet: 'approved · stock checked', tone: 'system' },
    { k: 'Dispatch', t: 'Ready to deliver', p: 'The order joins the dispatch queue, and head office sees it in the same admin as routes, targets and team performance.', packet: 'in dispatch queue', tone: 'system' },
  ],
  note: 'Stages 1–6 mirror the PaFood sales system in production. The warehouse step depends on the ERP it connects to. Sample data is illustrative.',
};

export const AI_FLOW: Workflow = {
  id: 'ai',
  label: 'AI lead automation',
  title: 'From a new enquiry to a follow-up, without copy-paste',
  lead: 'AI does the reading and drafting. Rules and people make the decisions.',
  stages: [
    { k: 'Lead capture', t: 'A new enquiry arrives', p: 'A form, chat or WhatsApp message triggers the workflow the moment it lands. Nothing waits in an inbox.', packet: 'enquiry · web form', tone: 'system' },
    { k: 'AI classify', t: 'AI reads and classifies it', p: 'The model reads the message, pulls out what the person needs and scores it against rules you set.', packet: 'type: ERP · score 0–100', tone: 'ai' },
    { k: 'Approval', t: 'A person decides', p: 'High-value or unclear leads go to a human with a drafted reply. Nothing customer-facing is sent without the rules you approve.', packet: 'draft reply · awaiting approval', tone: 'human' },
    { k: 'CRM update', t: 'Saved to your pipeline', p: 'The lead, score, summary and draft are written to your CRM or pipeline through an API you own.', packet: 'pipeline · lead saved', tone: 'system' },
    { k: 'Follow-up', t: 'Follow-ups never slip', p: 'A scheduled check finds due and overdue follow-ups and sends one short morning digest.', packet: 'digest · 9:00 Mon–Sat', tone: 'sync' },
  ],
  note: 'Based on the n8n workflows DualSync runs for its own lead pipeline. Sample data is illustrative.',
};

export const VOICE_FLOW: Workflow = {
  id: 'voice',
  label: 'Voice AI call',
  title: 'What happens when the phone rings',
  lead: 'The voice layer stays thin. Your booking rules stay readable.',
  stages: [
    { k: 'Incoming call', t: 'Every call is answered', p: 'The agent picks up on your number — after hours or when the desk is busy — and can say it is an AI.', packet: 'call · after hours', tone: 'system' },
    { k: 'Conversation', t: 'A natural conversation', p: 'It answers from facts you approve: services, hours, prices you publish. Anything else goes to a person.', packet: 'caller: needs a check-up', tone: 'ai' },
    { k: 'Extraction', t: 'Details are extracted', p: 'Name, reason for the call, urgency and preferred time are pulled out as structured fields, not a messy transcript.', packet: 'name · reason · preferred slot', tone: 'ai' },
    { k: 'Booking', t: 'Booked from approved hours', p: 'The agent checks available slots and confirms a booking that fits your rules, or hands off with a written summary.', packet: 'booked · confirmed to caller', tone: 'human' },
    { k: 'CRM update', t: 'Written back to your systems', p: 'Transcript, summary and booking are logged to your calendar, CRM or internal tools through webhooks you own.', packet: 'CRM · summary + transcript', tone: 'sync' },
  ],
  note: 'Mirrors the labelled demo agent on this site (Retell AI for the call, n8n for booking and logging). Sample data is illustrative.',
};

export const ENGINEERING_FLOW: Workflow = {
  id: 'engineering',
  label: 'How we build',
  title: 'Six steps, four phases, one team',
  lead: 'Every project moves through the same six steps. You see working software from week three.',
  stages: [
    { k: 'Discovery', t: 'Map how the business really runs', p: 'A call with the founder and a week mapping the real process, including the messy parts. Sometimes the answer is that you do not need software.', packet: 'written scope · fixed quote', tone: 'human', group: 'Listen' },
    { k: 'Architecture', t: 'Design before code', p: 'Data model, screens and integrations are agreed before any code is written, with a fixed timeline and price.', packet: 'architecture doc · clickable screens', tone: 'system', group: 'Architect' },
    { k: 'Development', t: 'A working build every Friday', p: 'Weekly builds on a live staging link you can click, test and show your team — progress, not status reports.', packet: 'staging build · every Friday', tone: 'field', group: 'Build' },
    { k: 'Testing', t: 'Tested on real workflows', p: 'Each build is checked against your real cases — offline, retries, roles and edge cases — before it goes near production.', packet: 'checked against your cases', tone: 'human', group: 'Build' },
    { k: 'Deployment', t: 'Go-live on your infrastructure', p: 'Released to cloud or your own server, with accounts, source and data in your name from day one.', packet: 'live · your accounts', tone: 'sync', group: 'Run' },
    { k: 'Monitoring', t: 'We stay on', p: 'Monitoring, patches and improvements as your team grows. You can leave any time with everything.', packet: 'monitored · no lock-in', tone: 'system', group: 'Run' },
  ],
  note: 'Listen → Architect → Build → Run, broken into the six steps each phase actually contains.',
};

export const BUSINESS_FLOWS: Workflow[] = [FMCG_FLOW, AI_FLOW, VOICE_FLOW];
