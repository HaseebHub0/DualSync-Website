import type { Context } from '@netlify/functions';
import { getStore } from '@netlify/blobs';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { allow, askAssistant, type Turn } from '../lib/assistant';

/**
 * WhatsApp Business Cloud API webhook: /api/whatsapp
 *
 *   GET   Meta's one-time verification (hub.challenge)
 *   POST  incoming messages -> AI reply (same brain as the website chat)
 *
 * Env (Netlify -> Site settings -> Environment):
 *   WHATSAPP_VERIFY_TOKEN     any long random string; the same one goes into Meta's webhook setup
 *   WHATSAPP_APP_SECRET       Meta app secret, used to check every request really came from Meta
 *   WHATSAPP_TOKEN            permanent access token (System User) with whatsapp_business_messaging
 *   WHATSAPP_PHONE_NUMBER_ID  the number's ID from the WhatsApp > API Setup page
 *   WHATSAPP_AI_ENABLED       set to "false" to switch the AI replies off without removing the webhook
 *   plus GEMINI_API_KEY (see lib/assistant.ts)
 *
 * Safety: requests without a valid Meta signature are rejected, each message
 * is handled once (Meta retries), each sender is limited per hour, and the AI
 * only handles text. It never sends anything except a reply to someone who
 * wrote to the number first.
 */
const GRAPH = 'https://graph.facebook.com/v21.0';

const text = (body: string, status = 200) => new Response(body, { status, headers: { 'content-type': 'text/plain', 'cache-control': 'no-store' } });

function validSignature(raw: string, header: string | null, secret: string) {
  if (!header?.startsWith('sha256=')) return false;
  const expected = createHmac('sha256', secret).update(raw).digest();
  const got = Buffer.from(header.slice(7), 'hex');
  return got.length === expected.length && timingSafeEqual(got, expected);
}

async function sendText(phoneId: string, to: string, body: string) {
  const res = await fetch(`${GRAPH}/${phoneId}/messages`, {
    method: 'POST',
    headers: { authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`, 'content-type': 'application/json' },
    body: JSON.stringify({ messaging_product: 'whatsapp', to, type: 'text', text: { preview_url: false, body: body.slice(0, 3500) } }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) console.error('WhatsApp send failed', res.status, (await res.text().catch(() => '')).slice(0, 300));
}

type Incoming = { from: string; id: string; type: string; text?: { body?: string } };

export default async function handler(req: Request, _context: Context) {
  const url = new URL(req.url);

  if (req.method === 'GET') {
    const verify = process.env.WHATSAPP_VERIFY_TOKEN;
    if (verify && url.searchParams.get('hub.mode') === 'subscribe' && url.searchParams.get('hub.verify_token') === verify) {
      return text(url.searchParams.get('hub.challenge') ?? '');
    }
    return text('Forbidden', 403);
  }
  if (req.method !== 'POST') return text('Method not allowed', 405);

  const secret = process.env.WHATSAPP_APP_SECRET;
  if (!secret || !process.env.WHATSAPP_TOKEN || !process.env.WHATSAPP_PHONE_NUMBER_ID) return text('Not configured', 503);

  const raw = await req.text().catch(() => '');
  if (!raw || raw.length > 200_000) return text('Bad request', 400);
  if (!validSignature(raw, req.headers.get('x-hub-signature-256'), secret)) return text('Invalid signature', 401);

  // Acknowledge but do nothing when the AI is switched off.
  if (process.env.WHATSAPP_AI_ENABLED === 'false') return text('ok');

  let payload: { entry?: { changes?: { field?: string; value?: { metadata?: { phone_number_id?: string }; messages?: Incoming[] } }[] }[] };
  try {
    payload = JSON.parse(raw);
  } catch {
    return text('Bad request', 400);
  }

  const wantedPhoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const seen = getStore({ name: 'wa-seen', consistency: 'strong' });
  const chats = getStore({ name: 'wa-chats', consistency: 'strong' });

  for (const entry of payload.entry ?? []) {
    for (const change of entry.changes ?? []) {
      const value = change.value;
      if (change.field !== 'messages' || !value?.messages?.length) continue;
      const phoneId = value.metadata?.phone_number_id;
      if (phoneId !== wantedPhoneId) continue;

      for (const m of value.messages) {
        // Meta retries on slow replies: handle each message id once.
        if (await seen.get(m.id)) continue;
        await seen.set(m.id, String(Date.now()));

        const from = String(m.from ?? '').replace(/\D/g, '');
        if (!from) continue;

        if (m.type !== 'text' || !m.text?.body) {
          await sendText(phoneId, from, 'I can read text messages only. Please type your question, or a founder will reply here soon.');
          continue;
        }
        if (!(await allow(`wa:${from}`, 30, 3600))) continue; // quiet beyond 30 messages an hour

        const key = `chat/${from}`;
        const prior = ((await chats.get(key, { type: 'json' })) as { at: number; turns: Turn[] } | null) ?? null;
        const turns: Turn[] = prior && Date.now() - prior.at < 24 * 3600_000 ? prior.turns : [];
        turns.push({ role: 'user', text: m.text.body });

        let reply: string;
        try {
          reply = await askAssistant({ persona: 'dualsync', channel: 'whatsapp', history: turns, from: `+${from}` });
        } catch (err) {
          console.error('WhatsApp assistant failed', err);
          reply = 'Thanks for your message! A founder will reply here soon.';
        }
        turns.push({ role: 'assistant', text: reply });
        await chats.setJSON(key, { at: Date.now(), turns: turns.slice(-12) });
        await sendText(phoneId, from, reply);
      }
    }
  }
  return text('ok');
}
