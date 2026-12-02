# Owner review — premium UX / SEO / GEO pass (branch `feat/premium-ux-seo-geo`)

Items below need a decision from the owner. Nothing here was guessed or
published; where facts conflict, the site keeps what it already said and the
conflicting value was **not** added.

## 1. Conflicting company facts (please confirm one value each)

| Fact | Where it says one thing | Where it says another | What the site does now |
|---|---|---|---|
| Founding year | `REDESIGN_BRIEF.md`: "Founded 2022" | Live copy, FAQ, `llms-full.txt`: "since 2025" / "Founded: 2025"; old `index.html` schema had `foundingDate: 2025` | `foundingDate` **removed** from the Organization schema until confirmed. Visible "since 2025" copy left unchanged. |
| Length of the anchor-client partnership | Brief: "4-year technical partnership" | Case study + ERP page: "2025 — ongoing", h2 "Two years with …" | Unchanged. Note: in Dec 2026 "two years" from 2025 is a stretch — confirm the start month. |
| Founders | Brief: "Two founders. Zero handoffs." | `data/team.ts` + schema: one founder (Muhammad Haseeb); Muhammad Siddique is "Backend developer"; `llms-full.txt` notes his LinkedIn may say Co-Founder | Single founder kept. Please confirm Siddique's public title. |
| Haseeb's title | Old schema: "Founder" | `data/team.ts`: "Founder & CEO" | Schema now uses "Founder & CEO" (from `team.ts`) with one `@id` (`/#founder`) shared by Organization, About page and journal authors. |
| Behance | Old `index.html` schema listed `behance.net/muhammadhaseeb162` on the **company** | Checklist: "Behance is a personal profile, confirm or remove" | Removed from the company `sameAs`. Instagram + LinkedIn company kept (confirmed 2026-11-29). |
| Siddique LinkedIn | Old `index.html` schema | — | Kept as his `sameAs` (it was already published). Confirm it is his. |

## 2. Crawler policy (`public/robots.txt`)

The working tree already contained an uncommitted robots.txt that allows **all**
AI crawlers, including training-only ones, plus `Content-Signal: ai-train=yes`.
It is included in this branch unchanged. Please confirm this is intended:

- **Search / answer retrieval** (affects whether you can be cited): `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`, `Googlebot`. Keep allowed.
- **Training only** (no effect on search ranking or citations): `GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`, `Bytespider`, `meta-externalagent`, `cohere-ai`. Allowing them is a business choice, not an SEO requirement.
- `Content-Signal` is a proposed (non-standard) directive; harmless where unsupported.

## 3. Keyword research

No SEO data source was connected (the Ahrefs/Similarweb connectors need
authorisation via `/mcp`), so **no search-volume or difficulty figures were
claimed or used**. Pages keep one primary intent each:

| Page | Primary intent |
|---|---|
| `/erp-software-pakistan` | custom ERP software Pakistan |
| `/erp-software-price-pakistan` | ERP software price Pakistan |
| `/order-booker-app` | order booker / order booking app (FMCG distributors) |
| `/ai-automations` | AI agent development / business process automation |
| `/ai-voice-agent`, `/ai-receptionist-pakistan` | voice AI agent development (global / Pakistan) |
| `/whatsapp-business-api-pakistan` | WhatsApp Business API integration |
| `/n8n-automation-pakistan` | n8n automation services |
| `/saas-mvp-development` | custom SaaS / MVP development |
| `/mobile-app-development-pakistan` | mobile app development |

Gap worth validating with real data before building: an English-language,
non-Pakistan page for "manufacturing / FMCG ERP software" (US/UK/UAE intent).
Not created here to avoid a thin or duplicate page.

## 4. Other owner actions (unchanged from `AGENCY_SITE_CHECKLIST.md`)

- 2FA on Hostinger, Netlify, GitHub and the registrar; `ADMIN_TOTP_SECRET`.
- Submit `sitemap.xml` in Search Console; run the Rich Results Test on the deploy preview.
- Confirm client consent for the ERP / PaFood screenshots.
