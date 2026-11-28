import type { Context } from '@netlify/functions';
import { allow, askAssistant, FRIENDLY_ERRORS, type Persona, type Turn } from '../lib/assistant';

/**
 * POST /api/chat  { persona: 'dualsync' | 'shop', messages: [{ role, text }] }
 *   -> { reply }
 *
 * Public, so it is protected: same-site requests only, per-IP limits, small
 * bodies, and a daily cap on AI replies (see lib/assistant.ts).
 */
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

const SITE = 'https://dualsyncagency.com';

export default async function handler(req: Request, context: Context) {
  if (req.method !== 'POST') return json({ error: 'Method not allowed.' }, 405);

  const origin = req.headers.get('origin') ?? '';
  const okOrigin =
    origin === SITE ||
    origin === 'https://www.dualsyncagency.com' ||
    /^http:\/\/localhost:\d+$/.test(origin) ||
    // this site's own Netlify deploy previews, so a change can be tested before it goes live
    /^https:\/\/deploy-preview-\d+--dualsyncagency\.netlify\.app$/.test(origin);
  if (!okOrigin) return json({ error: 'Not allowed.' }, 403);

  const text = await req.text().catch(() => '');
  if (!text || text.length > 12_000) return json({ error: 'Invalid request.' }, 400);
  let body: { persona?: string; messages?: { role?: string; text?: string }[] };
  try {
    body = JSON.parse(text);
  } catch {
    return json({ error: 'Invalid request.' }, 400);
  }

  const persona: Persona = body.persona === 'shop' ? 'shop' : 'dualsync';
  const history: Turn[] = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.text === 'string' && m.text.trim())
    .slice(-12)
    .map((m) => ({ role: m.role as 'user' | 'assistant', text: String(m.text) }));
  if (!history.length || history[history.length - 1].role !== 'user') return json({ error: 'Invalid request.' }, 400);

  const ip = context.ip ?? 'unknown';
  if (!(await allow(`chat-ip:${ip}`, 25, 600))) {
    return json({ error: 'You are sending messages very quickly. Please wait a few minutes and try again.' }, 429);
  }

  try {
    const reply = await askAssistant({ persona, channel: 'web', history });
    return json({ reply });
  } catch (err) {
    const code = err instanceof Error ? err.message : 'model';
    if (FRIENDLY_ERRORS[code]) return json({ error: FRIENDLY_ERRORS[code] }, code === 'not-configured' ? 503 : 429);
    console.error('chat failed', err);
    return json({ error: 'Something went wrong. Please message us on WhatsApp +92 310 7951063.' }, 502);
  }
}
