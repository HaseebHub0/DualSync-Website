// Writes a static HTML file per public route into dist/, after `vite build`
// (client) and `vite build --ssr entry-server.tsx --outDir dist-ssr`.
//
//   /                 -> dist/index.html
//   /services         -> dist/services.html          (Netlify serves /services from it)
//   /journal/<slug>   -> dist/journal/<slug>.html
//
// Each file gets that route's <title>, description, canonical, Open Graph and
// JSON-LD, plus the rendered page inside #root.
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const root = process.cwd();
const dist = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');

// React warns that useLayoutEffect does nothing on the server; that is
// expected here (all motion runs in the browser), so keep the build log clean.
const origError = console.error;
console.error = (msg, ...rest) => {
  if (typeof msg === 'string' && msg.includes('useLayoutEffect does nothing on the server')) return;
  origError(msg, ...rest);
};

const {
  render, ALL_SEO, SITE, OG_IMAGE, FAQ, PK_FAQ, ORDER_FAQ, PRICE_FAQ, RECEPTIONIST_FAQ,
  POSTS, SERVICES, AI_AGENTS_FAQ, MOBILE_FAQ, SAAS_FAQ, OFFERS, CLIENT, SHOW_CLIENT_NAME,
} = await import(pathToFileURL(ssrEntry).href);

const voiceOfferFaq = OFFERS.find((o) => o.slug === 'ai-voice-agent')?.faq ?? RECEPTIONIST_FAQ;
const waOfferFaq = OFFERS.find((o) => o.slug === 'whatsapp-automation')?.faq ?? [];
const faqBlock = (items) => items.map(({ q, a }) => `### ${q}\n${a}`).join('\n\n');
let template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

// Remove stale twitter:site if a build ever reintroduces it (X handle 404s).
template = template.replace(/\s*<meta[^>]+(?:name|property)="twitter:site"[^>]*>/gi, '');

// When the client-name flag is on, restore the legal name in the org JSON-LD shell.
if (SHOW_CLIENT_NAME) {
  template = template
    .replace(/"name": "Sales system case study: from paper and WhatsApp orders to one system"/, '"name": "PaFood case study: from paper and WhatsApp orders to one system"')
    .replace(/"name": "an FMCG manufacturer in Multan"/, '"name": "Pak Asian Foods"');
}

// Preload the font files used above the fold (hashed names change per build), so
// text renders in the final font straight away and LCP is not held back.
const appDir = path.join(dist, '_app');
const preloadFonts = fs
  .readdirSync(appDir)
  // Every face used above the fold, so a late swap cannot shift the hero (CLS).
  .filter((f) => /^(inter-tight-latin-(400|500|600)-normal|instrument-serif-latin-400-italic|jetbrains-mono-latin-400-normal)-.*\.woff2$/.test(f))
  .map((f) => `    <link rel="preload" href="/_app/${f}" as="font" type="font/woff2" crossorigin />`);
if (preloadFonts.length) template = template.replace('</head>', `${preloadFonts.join('\n')}\n</head>`);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function setMeta(html, attr, key, value) {
  const re = new RegExp(`<meta\\s+${attr}="${key}"[^>]*>`, 'i');
  const tag = `<meta ${attr}="${key}" content="${esc(value)}" />`;
  return re.test(html) ? html.replace(re, tag) : html.replace('</head>', `    ${tag}\n</head>`);
}

let count = 0;
for (const seo of ALL_SEO) {
  const url = `${SITE}${seo.path === '/' ? '/' : seo.path}`;
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(seo.title)}</title>`);
  html = setMeta(html, 'name', 'description', seo.description);
  html = setMeta(html, 'property', 'og:title', seo.title);
  html = setMeta(html, 'property', 'og:description', seo.description);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'property', 'og:type', seo.ogType ?? 'website');
  html = setMeta(html, 'property', 'og:image', OG_IMAGE);
  html = setMeta(html, 'property', 'twitter:title', seo.title);
  html = setMeta(html, 'property', 'twitter:description', seo.description);
  html = setMeta(html, 'property', 'twitter:url', url);
  html = setMeta(html, 'property', 'twitter:image', OG_IMAGE);

  const canonical = `<link rel="canonical" href="${url}" />`;
  html = /<link\s+rel="canonical"[^>]*>/i.test(html)
    ? html.replace(/<link\s+rel="canonical"[^>]*>/i, canonical)
    : html.replace('</head>', `    ${canonical}\n</head>`);

  if (seo.schema?.length) {
    const json = JSON.stringify(seo.schema).replace(/</g, '\\u003c');
    html = html.replace('</head>', `    <script type="application/ld+json" id="page-schema-ld">${json}</script>\n</head>`);
  }

  const body = render(seo.path);
  if (!body || body.length < 200) throw new Error(`Empty render for ${seo.path}`);
  html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);

  const file = seo.path === '/' ? 'index.html' : `${seo.path.slice(1)}.html`;
  const out = path.join(dist, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  count++;
}

// ── admin.html: empty shell for the client-only inbox (served at /admin) ─────
// The client hydrates prerendered pages, so /admin must not reuse index.html
// (that holds the home page markup) or hydration would not match.
{
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>Inbox | DualSync</title>');
  html = setMeta(html, 'name', 'robots', 'noindex, nofollow');
  fs.writeFileSync(path.join(dist, 'admin.html'), html);
}

// ── 404.html: Netlify serves it with a real 404 status for unknown URLs ─────
{
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>Page not found | DualSync</title>');
  html = setMeta(html, 'name', 'description', 'This page does not exist.');
  html = setMeta(html, 'name', 'robots', 'noindex, nofollow');
  html = html.replace('<div id="root"></div>', `<div id="root">${render('/this-page-does-not-exist')}</div>`);
  fs.writeFileSync(path.join(dist, '404.html'), html);
}

// ── Trailing-slash variants 301 to the canonical URL ─────────────────────────
fs.writeFileSync(
  path.join(dist, '_redirects'),
  ALL_SEO.filter((s) => s.path !== '/').map((s) => `${s.path}/  ${s.path}  301`).join('\n') + '\n',
);

// ── sitemap.xml (generated from the same route list) ─────────────────────────
const today = new Date().toISOString().slice(0, 10);
const prio = (p) => (p === '/' ? '1.0' : p.startsWith('/journal/') ? '0.6' : ['/services', '/projects'].includes(p) ? '0.9' : '0.7');
const lastmodFor = (p) => (p.startsWith('/journal/') ? POSTS.find((x) => `/journal/${x.slug}` === p)?.updated ?? today : today);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ALL_SEO.map((s) => `  <url>
    <loc>${SITE}${s.path}</loc>
    <lastmod>${lastmodFor(s.path)}</lastmod>
    <priority>${prio(s.path)}</priority>
  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);

// ── llms.txt / llms-full.txt (https://llmstxt.org) ───────────────────────────
const page = (p) => ALL_SEO.find((s) => s.path === p);
const keyPages = [
  '/',
  '/services',
  '/erp-software-pakistan',
  '/order-booker-app',
  '/erp-software-price-pakistan',
  '/whatsapp-business-api-pakistan',
  '/n8n-automation-pakistan',
  '/ai-receptionist-pakistan',
  '/ai-automations',
  '/mobile-app-development-pakistan',
  '/saas-mvp-development',
  '/ai-voice-agent',
  '/whatsapp-automation',
  '/projects',
  '/pafood-case-study',
  '/process',
  '/about',
  '/journal',
  '/contact',
];
const keyPageLines = keyPages
  .map((p) => {
    const s = page(p);
    if (!s) return null;
    return `- [${s.title}](${SITE}${p === '/' ? '/' : p}): ${s.description}`;
  })
  .filter(Boolean)
  .join('\n');

const llmsIntro = `# DualSync

> DualSync is a founder-led AI and SaaS engineering studio based in Rawalpindi, Pakistan, working with clients worldwide since 2025. Muhammad Haseeb (founder) and Muhammad Siddique (backend developer) design, build and run AI agents, Voice AI, custom SaaS platforms, ERP systems and offline-first mobile apps. Clients talk directly to the people writing the code, and a founder replies to every message within one business day.

Contact: contact@dualsyncagency.com · WhatsApp +92 310 7951063 · Rawalpindi, Pakistan · ${SITE}/contact

DualSync (also called DualSync Agency) is a software studio. It is not the DualSync hearing-aid technology associated with MED-EL or Starkey, and it is not DualSync Solutions (dualsyncsolution.com).

## For businesses in Pakistan

${CLIENT.llmsPakistan}

Details: ${SITE}/erp-software-pakistan

${faqBlock(PK_FAQ)}

## ERP pricing (no list prices)

DualSync does not publish a price list. Compare quotes over three years with the calculator at ${SITE}/erp-software-price-pakistan.

${faqBlock(PRICE_FAQ)}

## Field sales and order booking

${CLIENT.llmsWorkSales} ${SITE}/pafood-case-study

${faqBlock(ORDER_FAQ)}

## Voice AI

DualSync is a founder-led studio that builds custom voice agents to order, commonly on Retell AI (https://www.retellai.com) for the voice layer, with n8n for booking, CRM writeback and human handoff. Retell is the voice platform; DualSync designs the agent, rules and integrations. Retell and phone accounts stay in the client’s name. DualSync is not CloudTalk, Aircall or a Twilio reseller.

Live demo (labelled Demo, not client work): ${SITE}/ai-voice-agent and ${SITE}/ai-receptionist-pakistan
Qualify, book and CRM writeback: ${SITE}/journal/voice-agent-qualify-book-crm
How we wire Retell + n8n: ${SITE}/journal/ai-receptionist-retell-n8n
Restaurants vertical: ${SITE}/restaurants

${faqBlock(voiceOfferFaq.slice(0, 6))}

## Custom SaaS MVP

Founder-led multi-tenant SaaS and MVP builds. Page: ${SITE}/saas-mvp-development

${faqBlock(SAAS_FAQ.slice(0, 5))}

## Mobile and field apps

Offline-first React Native and Flutter apps. Page: ${SITE}/mobile-app-development-pakistan

${faqBlock(MOBILE_FAQ.slice(0, 3))}

## WhatsApp AI assistants

AI assistants on WhatsApp Business and website chat: ${SITE}/whatsapp-automation. Transactional Cloud API templates and webhooks: ${SITE}/whatsapp-business-api-pakistan.

${faqBlock(waOfferFaq.slice(0, 4))}

## AI agents and human handoff

${faqBlock(AI_AGENTS_FAQ.slice(0, 3))}

## Services

${SERVICES.map(([n, d]) => `- ${n}: ${d}`).join('\n')}

## Key pages

${keyPageLines}

## Selected work

- ${CLIENT.llmsWorkSales} ${SITE}/pafood-case-study
- ${CLIENT.llmsWorkErp}
- Voice AI demo phone agent (demo, not client work): a phone agent you can call from the website. It answers, books appointments and logs the call. Page: ${SITE}/ai-receptionist-pakistan
- Restaurants, cafés and bakeries: brand, 3D, ordering site/app/POS and social — ${SITE}/restaurants. No restaurant case study yet.
- HiTasky: a task manager you buy once, on Google Play.
- FilingKeeper: statutory deadline tracking for UK accounting practices (early access).

## How an engagement works

1. Listen (week 1): a written scope and a fixed quote.
2. Architect (week 2): clickable screens and a build plan.
3. Build (week 3 onward): a working build to try every Friday.
4. Run (ongoing): hosting, monitoring and improvements.

Pricing: DualSync does not publish a price list. A fixed quote comes after week one. Meta’s WhatsApp per-message rates apply separately when using the Cloud API.

## Tech stack

Django, React, React Native, Flutter, PostgreSQL, Node.js, Docker, n8n, Retell AI, WhatsApp Cloud API.

## Frequently asked questions

${faqBlock(FAQ)}

## Journal

${POSTS.map((p) => `- [${p.title}](${SITE}/journal/${p.slug}): ${p.answer}`).join('\n')}
`;

const mdIndex = [];
for (const s of ALL_SEO) {
  const filePath = s.path === '/' ? 'index.md' : `${s.path.replace(/^\//, '')}.md`;
  const outFile = path.join(dist, filePath);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  const htmlUrl = `${SITE}${s.path === '/' ? '/' : s.path}`;
  const mdUrl = `${SITE}/${filePath.replace(/\\/g, '/')}`;
  const body = [
    `# ${s.title}`,
    '',
    s.description,
    '',
    `Canonical HTML: ${htmlUrl}`,
    `Plain text: ${mdUrl}`,
    '',
    'DualSync is a founder-led AI and SaaS engineering studio in Rawalpindi, Pakistan. Contact: contact@dualsyncagency.com · WhatsApp +92 310 7951063.',
    '',
    'See also: /llms.txt and /llms-full.txt for site-wide AI briefs.',
    '',
  ].join('\n');
  fs.writeFileSync(outFile, body);
  mdIndex.push(`- [${s.title}](${mdUrl}) → ${htmlUrl}`);
}

const llmsWithMd = `${llmsIntro}

## Plain-text page mirrors

Each public page also has a short Markdown mirror for AI tools:

${mdIndex.join('\n')}
`;

fs.writeFileSync(path.join(dist, 'llms.txt'), llmsWithMd);

const llmsFull = `${llmsWithMd}

## Full sitemap titles

${ALL_SEO.map((s) => `- [${s.title}](${SITE}${s.path === '/' ? '/' : s.path}): ${s.description}`).join('\n')}

## Entity facts (keep consistent off-site)

- Public name: DualSync. Alternate name: DualSync Agency. Do not rename the wordmark.
- Disambiguation: DualSync is a founder-led software studio in Rawalpindi, Pakistan that builds custom ERP, AI agents and SaaS. It is not the DualSync hearing-aid technology associated with MED-EL or Starkey, and it is not DualSync Solutions (dualsyncsolution.com).
- Founded: 2025.
- Founder: Muhammad Haseeb. Backend developer: Muhammad Siddique (listed as employee in schema; LinkedIn may say Co-Founder — do not invent from this file).
- Email: contact@dualsyncagency.com. Phone / WhatsApp: +92 310 7951063.
- City: Rawalpindi, Punjab, Pakistan. Area served: Pakistan and Worldwide.
- Same profile we can verify: https://www.linkedin.com/company/dualsync-agency/
- Client legal name in public copy: ${SHOW_CLIENT_NAME ? 'shown (Pak Asian Foods)' : 'gated off (an FMCG manufacturer; PaFood sales system named; city not published)'}.
- Restaurant package prices and craft portfolio are feature-flagged in the site (SHOW_PRICES / SHOW_CRAFT_PORTFOLIO); defaults are off.
`;

fs.writeFileSync(path.join(dist, 'llms-full.txt'), llmsFull);

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`prerendered ${count} routes, wrote sitemap.xml (${ALL_SEO.length} urls), llms.txt, llms-full.txt and ${mdIndex.length} .md mirrors`);
