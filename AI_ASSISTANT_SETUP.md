# AI assistant setup (website chat and WhatsApp)

One brain (`netlify/lib/assistant.ts`) answers on two channels:

| Channel | Endpoint | Needs |
|---|---|---|
| Website chat (widget "Ask our AI" and the demo on /whatsapp-automation) | `POST /api/chat` | `GEMINI_API_KEY` |
| WhatsApp number | `/api/whatsapp` (Meta webhook) | Gemini key + the WhatsApp variables below |

The assistant answers only from the facts in its prompt, never quotes a price, and when a visitor gives a name and a phone or email it saves a lead (shows up in /admin, emails contact@, and the n8n lead-scoring workflow picks it up).

## 1. Website chat (about 5 minutes)

1. Get a free key at https://aistudio.google.com/apikey (the same key n8n uses is fine, but a separate key is cleaner).
2. Netlify -> Site settings -> Environment variables -> add:
   - `GEMINI_API_KEY` = the key
   - optional `GEMINI_MODEL` (default `gemini-2.5-flash-lite`)
   - optional `CHAT_DAILY_CAP` (default 400 AI replies a day across the site; protects the free quota)
3. Redeploy. Open the site, click the green chat button, "Ask our AI".

Free-tier note: Google may use free-tier prompts to improve its products (the privacy policy says so). Daily limits are small; if chats start failing, the assistant says to use WhatsApp instead.

## 2. WhatsApp number (the honest version)

The AI needs the **WhatsApp Business Platform (Cloud API)**. Facts that decide how you set it up:

- A number that is in the normal **WhatsApp Business app** cannot just be switched to the API by yourself. Meta's "coexistence" (app and API on one number) is offered through approved Tech Providers / BSPs (for example 360dialog, Twilio, Wati), not through a plain developer account. Check current Meta documentation before choosing.
- A number that is **new and not on WhatsApp** works with a plain Meta developer account. You then use that number for the AI, and keep your current Business app number for your own chats.
- While testing, Meta gives a free **test number** that can message up to 5 verified phone numbers.

Recommended: use a new SIM/number for the AI line, and put that number on the website. Steps:

1. https://developers.facebook.com -> create an app (type: Business) -> add the **WhatsApp** product. Sign in with the Facebook account that owns your Meta Business.
2. WhatsApp -> API Setup: note the **Phone number ID**. Add and verify your number, or use the test number first.
3. Create a **System User** token (Business settings -> Users -> System users) with `whatsapp_business_messaging` and `whatsapp_business_management`, so the token does not expire.
4. Netlify environment variables:
   - `WHATSAPP_PHONE_NUMBER_ID`
   - `WHATSAPP_TOKEN` (the system user token)
   - `WHATSAPP_APP_SECRET` (App settings -> Basic -> App secret)
   - `WHATSAPP_VERIFY_TOKEN` (any long random string you make up)
5. WhatsApp -> Configuration -> Webhook: callback URL `https://dualsyncagency.com/api/whatsapp`, verify token = your `WHATSAPP_VERIFY_TOKEN`, then subscribe to the **messages** field.
6. Send a message to the number from a verified phone. The AI should reply within a few seconds.

Switch the AI off any time: set `WHATSAPP_AI_ENABLED` = `false` (the webhook keeps acknowledging but sends nothing).

## Rules the code enforces

- Every webhook request must carry a valid Meta signature, or it is rejected.
- Each message id is handled once (Meta retries).
- 30 messages an hour per sender, and the daily AI cap above.
- The AI only replies to people who wrote first. It does not send marketing messages.
- Only text messages get an AI reply; anything else gets a short "please type" note.

## Not done yet

- No "pause the AI when a founder replies" switch per chat. If you reply by hand on the same number, the AI may also answer, so turn it off (`WHATSAPP_AI_ENABLED=false`) while you handle a hot lead, or use a separate AI number.
- Live voice demo on the website (Retell web call) is a separate step and needs `RETELL_API_KEY`.
