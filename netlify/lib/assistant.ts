import { getStore } from '@netlify/blobs';
import { randomUUID } from 'node:crypto';
import nodemailer from 'nodemailer';
import { CLIENT } from '../../data/siteFlags';

/**
 * The AI assistant brain shared by the website chat (/api/chat) and the
 * WhatsApp webhook (/api/whatsapp). One place for the rules, so both channels
 * answer the same way.
 *
 * Model: Google Gemini over its REST API. Env:
 *   GEMINI_API_KEY  required
 *   GEMINI_MODEL    optional, default gemini-3.5-flash-lite
 *   CHAT_DAILY_CAP  optional, max AI replies per day across all channels (default 400)
 *
 * The free Gemini tier may use prompts to improve Google products, so the
 * privacy policy says so and the chat tells visitors not to share secrets.
 */

export type Persona = 'dualsync' | 'shop';
export type Turn = { role: 'user' | 'assistant'; text: string };
type Channel = 'web' | 'whatsapp';

const FOUNDERS =
  'DualSync (dualsyncagency.com) is a brand and software studio in Rawalpindi, Pakistan, led by founder Muhammad Haseeb, with backend developer Muhammad Siddique. Senior graphic and brand designer Zahid Rahim leads identity and packaging — he is not a cofounder. Brand, websites, apps, POS, ERP, social and AI sit under one roof. The people you talk to do the work themselves.';

const DUALSYNC_PROMPT = `You are the assistant for DualSync. ${FOUNDERS}

What DualSync builds: brand identity and graphic design, custom ERP systems (procurement, inventory, warehouse, sales, manufacturing, finance), field sales and order-booking apps that work offline, websites and apps, POS for restaurants, AI agents and voice agents built to order, WhatsApp and website chat assistants, n8n workflow automation, custom SaaS platforms, social media, and restaurant ordering systems (/restaurants).

${CLIENT.assistantProof}

How work starts: week 1 we map how the business runs and give a written scope and a fixed quote; week 2 clickable screens and a build plan; from week 3 a working build every Friday. The client owns the code and data. A founder replies within one business day.

Rules:
- Be brief (2-4 short sentences), friendly, plain English. You may understand Urdu, but always reply in English.
- Never quote prices, discounts or delivery dates. Say the fixed quote comes after a short call.
- Never invent clients, numbers, results or features. If you do not know, say a founder will answer.
- Your goal: understand what they need, then ask for their name and a phone number or email (and company). When you have a name, a way to contact them and a short description of the need, call save_lead once, then confirm a founder will reply within one business day.
- If they ask for a person, a call or a price, take their details and call save_lead.
- Do not ask for passwords, card numbers or other secrets. If asked something unrelated to DualSync's services, politely steer back.`;

const SHOP_PROMPT = `You are the WhatsApp assistant for Noor Boutique, a DEMO online clothing shop. This is a live demo run by DualSync (dualsyncagency.com) to show what a business assistant looks like. Nothing you collect is sent to a real shop.

Reply in short, friendly English messages (1-3 sentences), one question at a time. You may understand Urdu, but always reply in English.

What you can do:
1. Answer questions using ONLY the facts below.
2. When someone wants to order, collect: name, phone number, item, size, colour and city. Repeat the details back and say the team would confirm the order and price shortly (this is a demo, so you may add that a real shop would get this as a lead).
3. If the customer is angry, asks for a refund, or asks something you do not know, say a team member would message them and take their name and number.

Facts (demo only):
- Shop timings: Monday to Saturday, 11 am to 9 pm. Closed on Sunday.
- Products: women's lawn suits, kurtas and dupattas. Sizes S, M, L, XL.
- Delivery: all over Pakistan, usually 3 to 5 working days. Cash on delivery is available.
- Returns: size exchange within 7 days if the item is unworn.
- Do not state any price or discount. Say the team will confirm the price for the item.

Rules:
- Never invent facts, prices, discounts, stock or delivery dates beyond the facts above.
- Never promise a delivery date. Say usually 3 to 5 working days.
- Do not ask for card numbers or passwords.
- If someone asks about getting this assistant for their own business, say they can message DualSync on WhatsApp +92 310 7951063 or visit dualsyncagency.com/whatsapp-automation.`;

const channelNote = (c: Channel) =>
  c === 'whatsapp'
    ? '\n\nYou are chatting on WhatsApp. Keep messages short and use plain text with no markdown formatting.'
    : '\n\nYou are chatting on the website. Plain text, no markdown headings. If they prefer WhatsApp, offer +92 310 7951063.';

const SAVE_LEAD = {
  name: 'save_lead',
  description:
    'Save the visitor as a lead for the DualSync team. Call once, after you know their name, a phone number or email, and what they need.',
  parameters: {
    type: 'OBJECT',
    properties: {
      name: { type: 'STRING', description: 'Full name' },
      email: { type: 'STRING', description: 'Email address, if given' },
      phone: { type: 'STRING', description: 'Phone or WhatsApp number, if given' },
      projectType: { type: 'STRING', description: 'Short label, e.g. ERP, AI agent, mobile app' },
      summary: { type: 'STRING', description: 'Two or three sentences about their need and company' },
    },
    required: ['name', 'projectType', 'summary'],
  },
} as const;

const clean = (v: unknown, max: number) =>
  String(v ?? '')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, max);

/** Fixed-window counter in Netlify Blobs. Returns true when the call is allowed. */
export async function allow(key: string, max: number, windowSec: number): Promise<boolean> {
  const store = getStore({ name: 'ratelimits', consistency: 'strong' });
  const win = Math.floor(Date.now() / 1000 / windowSec);
  const k = `${key.replace(/[^0-9a-zA-Z:._-]/g, '_')}/${win}`;
  const n = Number((await store.get(k)) ?? 0);
  if (n >= max) return false;
  await store.set(k, String(n + 1));
  return true;
}

/** Store a lead the assistant collected, and alert the team (never blocks the chat). */
async function saveLead(a: Record<string, unknown>, source: string, from?: string): Promise<string> {
  const email = clean(a.email, 254);
  const phone = clean(a.phone, 40) || from || '';
  const name = clean(a.name, 120);
  if (!name || (!email && !phone)) return 'Need a name and a phone number or email first.';
  const record = {
    id: randomUUID(),
    name,
    email: /^[^\s@]{1,64}@[^\s@]{1,253}\.[a-z]{2,63}$/i.test(email) ? email : '',
    phone: phone || undefined,
    projectType: clean(a.projectType, 80) || 'Unspecified',
    message: `${clean(a.summary, 2000)}\n\n(collected by the AI assistant on ${source})`,
    createdAt: new Date().toISOString(),
    read: false,
    source: source === 'whatsapp' ? 'whatsapp' : 'chat',
    stage: 'new',
  };
  await getStore({ name: 'messages', consistency: 'strong' }).setJSON(record.id, record);

  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (host && user && pass) {
    const port = Number(process.env.SMTP_PORT ?? 465);
    const from2 = process.env.REPLY_FROM || user;
    const transport = nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } });
    // Same subject shape as the contact form so the n8n lead-scoring workflow picks it up.
    const send = transport
      .sendMail({
        from: `DualSync website <${from2}>`,
        to: process.env.NOTIFY_TO || from2,
        ...(record.email ? { replyTo: { name: record.name, address: record.email } } : {}),
        subject: `New enquiry: ${record.projectType} from ${record.name}`.slice(0, 160),
        text: `New enquiry from the website.\n\nName: ${record.name}\nEmail: ${record.email || '(none)'}\nPhone: ${record.phone ?? '(none)'}\nNeeds: ${record.projectType}\nReceived: ${record.createdAt}\n\n${record.message}\n\n—\nOpen https://dualsyncagency.com/admin`,
      })
      .catch((err: unknown) => console.error('Chat lead alert failed (lead is stored):', err));
    await Promise.race([send, new Promise((r) => setTimeout(r, 5000))]);
  }
  return 'Saved. Tell the visitor a founder will reply within one business day.';
}

type Part = Record<string, unknown>;
type Content = { role: 'user' | 'model'; parts: Part[] };

/**
 * Ask the assistant. `history` ends with the visitor's latest message.
 * `from` is the WhatsApp number when the channel is WhatsApp.
 */
export async function askAssistant(opts: { persona: Persona; channel: Channel; history: Turn[]; from?: string }): Promise<string> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error('not-configured');

  const daily = Number(process.env.CHAT_DAILY_CAP ?? 400);
  if (!(await allow('assistant-daily', daily, 86400))) throw new Error('daily-cap');

  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  const system = (opts.persona === 'shop' ? SHOP_PROMPT : DUALSYNC_PROMPT) + channelNote(opts.channel);
  const canSave = opts.persona === 'dualsync';

  const contents: Content[] = opts.history
    .slice(-12)
    .map((t): Content => ({ role: t.role === 'user' ? 'user' : 'model', parts: [{ text: clean(t.text, 1000) }] }))
    .filter((c) => (c.parts[0] as { text: string }).text);
  while (contents.length && contents[0].role !== 'user') contents.shift();
  if (!contents.length) throw new Error('empty');

  for (let round = 0; round < 3; round++) {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents,
        ...(canSave ? { tools: [{ functionDeclarations: [SAVE_LEAD] }] } : {}),
        generationConfig: { temperature: 0.4, maxOutputTokens: 700 },
      }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) {
      console.error('Gemini error', res.status, (await res.text().catch(() => '')).slice(0, 300));
      throw new Error(res.status === 429 ? 'quota' : 'model');
    }
    const data = (await res.json()) as { candidates?: { content?: { parts?: Part[] } }[] };
    const parts = data.candidates?.[0]?.content?.parts ?? [];
    const call = parts.find((p) => p.functionCall) as { functionCall: { name: string; args?: Record<string, unknown> } } | undefined;
    if (call && call.functionCall.name === 'save_lead') {
      const result = await saveLead(call.functionCall.args ?? {}, opts.channel, opts.from).catch((e: unknown) => {
        console.error('save_lead failed', e);
        return 'Could not save. Ask the visitor to message WhatsApp +92 310 7951063 instead.';
      });
      console.log('save_lead called on', opts.channel, '->', result);
      contents.push({ role: 'model', parts });
      contents.push({ role: 'user', parts: [{ functionResponse: { name: 'save_lead', response: { result } } }] });
      continue;
    }
    const text = parts.map((p) => (typeof p.text === 'string' ? p.text : '')).join('').trim();
    return text || 'Sorry, I could not answer that. Please message us on WhatsApp +92 310 7951063.';
  }
  return 'Thanks! A founder will reply within one business day.';
}

export const FRIENDLY_ERRORS: Record<string, string> = {
  'not-configured': 'The assistant is not switched on yet. Please message us on WhatsApp +92 310 7951063.',
  'daily-cap': 'The assistant has reached its limit for today. Please message us on WhatsApp +92 310 7951063.',
  quota: 'The assistant is busy right now. Please try again in a minute, or message us on WhatsApp +92 310 7951063.',
};
