# DualSync Agency — Website Redesign Brief

Use this as the input for the redesign. Everything below is taken from the current codebase (`DualSync-Website`, live at dualsyncagency.com).

---

## 1. The business

- **Name:** DualSync Agency (wordmark: "DUAL**SYNC**", the second half in brand green)
- **What it is:** A small, founder-led **AI & SaaS engineering studio**. Fully remote, based in Pakistan, serving clients worldwide. Founded 2022.
- **Positioning:** "Two founders. Zero handoffs." The person who scopes your project is the person who writes the code. No account managers, no offshore relay, no sales team.
- **Main offer:** AI agents, Voice AI, custom SaaS platforms, enterprise ERP/CRM systems, web & mobile apps. Secondary: product design, 3D/motion, video & social content.
- **Anchor client:** Pak Asian Foods: a 4-year technical partnership, with 3 systems in production.
- **Promise:** a founder replies within **one business day**.
- **Audience:** business owners and operators who need custom software (ERP, automation, AI) and are tired of agencies with layers of middlemen.
- **Tone of voice:** confident, plain-spoken, a bit editorial. Short declarative sentences. Anti-hype ("Proof, not promises", "Templates are rented. Systems are owned.").

## 2. Team

| Name | Role | Bio (short) |
|---|---|---|
| Muhammad Haseeb | Founder & CEO | AI + product design; ERP systems and autonomous agents |
| Muhammad Siddique | Backend Developer | Django and high-performance database engineering |
| Kiran Haroon | Video & Social | Storytelling, video edits, social content |
| Sajid Rahim | 3D Artist & Animator | Product renders, character animation, Unreal Engine assets |

Photos available: `haseeb.jpeg`, `siddique.jpeg`, `kiran.jpeg`, `sajid_rahim.jpeg`, `founder_and_cofounder_together.jpeg`, `me_at_work.jpeg`, `work.jpeg`, `work_2.jpeg`, `workplace1–10`.

## 3. Current design system

- **Theme:** dark-first, with a light-mode toggle. Dark canvas `#122017` (very dark green), white ink. Light canvas `#f6f8f7`, ink `#122017`.
- **Brand colour:** green `#38e07b` (fills, glows). Text accent in light mode: `#0d7a3f`.
- **Fonts:** Outfit (display, black weight, tight tracking, huge sizes), Inter (body), and a system monospace for small uppercase "engineering labels" (10px, letter-spacing 0.22em).
- **Icons:** Google Material Symbols Outlined.
- **Style ("Precision Studio"):** editorial layout, numbered sections ("01 — Position", "02 — Capabilities"…), hairline rules between rows, huge display type against tiny mono labels, outlined text for emphasis.
- **Motion (heavy):** preloader ("SYNCING 000/100"), custom cursor, click sparks, GSAP smooth scroll, scroll-scrubbed word reveals, decrypted-text effect on labels, rotating words, magnetic buttons, parallax images, interactive dot field in the hero, aurora background, scroll-velocity marquee, page transitions.
- **Tech:** React 18 + Vite + TypeScript + Tailwind CSS 3, Framer Motion, GSAP. Contact form goes to a Google Apps Script; footer newsletter uses EmailJS. Hosted on Netlify.

## 4. Sitemap

Navigation: `00 Index` · `01 Services` · `02 Work` · `03 Process` · `04 Team` · `05 Journal`, plus a theme toggle and a "Start a project" CTA.

| Route | Page |
|---|---|
| `/` | Home |
| `/services` | Services |
| `/work` | Work / portfolio |
| `/process` | Process |
| `/about` | Team / About |
| `/blog`, `/blog/:id` | Journal (blog) + article page |
| `/careers` | Careers |
| `/contact` | Contact |
| `/privacy`, `/terms` | Legal |

## 5. Page-by-page content

### Home (in order)
1. **Hero:** label "DualSync — AI & SaaS Engineering Studio" · "Now building [AI agents / voice systems / SaaS platforms / ERP systems / automations]" · headline **"Software that feels inevitable."** · sub: "AI agents, SaaS platforms, and enterprise systems — designed and engineered end to end by the two founders you actually talk to." · CTAs: **Start a project** / **See the work** · meta: "Remote — Worldwide", "Now booking — Q4 2026".
2. **Proof bar:** 3 systems in production · 4 years with our anchor client · 2 founders who write the code · 1 business day to a reply.
3. **01 Position (manifesto):** "Most software is assembled from parts and handed down a chain. Ours is engineered — by the two people you talk to on day one, on day ninety, and at 2 a.m. when it matters. Templates are rented. Systems are owned. We build the second kind."
4. **02 Capabilities, "What we build":** AI Agents (OpenAI, n8n, Python) · Voice AI (Retell AI, VAPI) · Custom SaaS (Next.js, Node.js, PostgreSQL) · Enterprise Systems (Django, Python, PostgreSQL) · Web & Mobile (React, React Native, TypeScript), each with a one-line description.
5. **03 Selected work, "Proof, not promises":** Pak Asian Foods (E-commerce / ERP, laptop mockup) and Finance Pro (FinTech, phone mockup).
6. **04 Protocol, "How the work happens":** Listen → Architect → Build → Run.
7. **05 The team, "Two founders. Zero handoffs.":** 3 photos (The craft / The founders / The setup).
8. **06 In their words:** "DualSync is our most trusted technical partner. Their ability to sync complex business logic with high-end code is why they handle our entire digital infrastructure." by Abdullah Akhtar, Director of Strategy, Pak Asian Foods.
9. **07 Your move:** marquee of disciplines, then headline "Build the thing your competitors will copy." and CTAs "Tell us what's breaking" / "See the work".

### Services: "Nine ways we…"
1. **AI Agents:** LLM fine-tuning, autonomous support agents, workflow automation, data science. (OpenAI, Agentic Workflows, NLP, Computer Vision)
2. **Voice AI:** inbound support, outbound sales & qualification, voice cloning, CRM/ERP integration. (Retell AI, VAPI, Bland.ai)
3. **n8n Automation:** custom nodes, lead routing, invoice/report/email automation, self-hosted on AWS/Hetzner.
4. **WhatsApp Systems:** order/shipping updates, interactive routing, shared inbox, broadcasts (official Cloud API).
5. **Custom SaaS:** dashboards, serverless, performance. (React, Next.js, PostgreSQL)
6. **Mobile Apps:** real-time sync, offline-first, inventory and field tools. (React Native, Expo)
7. **Enterprise Systems:** logistics ERP, inventory platforms, legacy modernisation, cloud migration.
8. **Product Design:** prototypes, dashboards, mobile-first, user journeys. (Figma)
9. **3D & Motion:** product renders, character animation, game assets, Unreal environments. (Blender, Unreal)
- "Currently in the lab": Blockchain Systems, Technical SEO.

### Work: "Selected Work"
Lead: "From multi-role enterprise logistics to cinematic production — the systems that run businesses, and the stories that sell them." Filterable tabs:
- **PaFood: ERP & Sales Ecosystem** (Pak Asian Foods): multi-role supply-chain system, web admin analytics plus KPO order verification, mobile GPS route tracking and targets. (React Native, Node.js, PostgreSQL)
- **PakAsianShop: Glorynuts Launch:** high-conversion storefront for a peanut product line. (MERN)
- **Multan Munch: Brand Storefront:** "Asli Crunch" e-commerce brand site.
- **Finance Pro: Freelance Ledger:** freelancer finance app. (React Native)
- **Templates:** Business Pro, E-Commerce Starter, Agency Portfolio ("buy one and we customise it").
- **Creative Production:** 4 video edits by Kiran Haroon.
- **Social Media:** PakAsian Foods reels and edits.
- **3D (by Sajid):** realistic animation and renders, character design & rigging, product visualisation, environment art. Links to Behance.

### Process: "How the work actually happens."
4 phases with deliverables:
- **Listen:** a 45-min call with both founders. You get a written problem statement.
- **Architect:** data model, integrations, fixed timeline and price. You get an architecture doc and a scoped plan.
- **Build:** weekly builds on a live staging URL. You get a working system that grows every Friday.
- **Run:** monitoring, patches, scaling. You get full source and infrastructure, no lock-in.

Rules: "We will talk you out of things", "No account managers", "You own everything", "One business day". What we need from you: one decision-maker, two hours a week, early access, honest constraints. CTA: "Phase one is a conversation."

### Team / About: "The Team"
"Most agencies sell you a team. We sell you the two people who will still be on the call when something breaks at 2 a.m." Principles: AI-accelerated, human-decided · Data layers that hold · You talk to the builder · Weekly, clickable · We stay on. Then team cards, workspace photo gallery, a "Remote, and deliberate about it" section, and a Pak Asian Foods partnership story.

### Journal: "…and what broke."
"Engineering notes on AI agents, SaaS architecture, and enterprise systems — written by the people who built them." 6 posts with categories.

### Careers: "We hire rarely."
Four people, fully remote, deep work over standups. What we look for: You finish things · You write · You own the outcome · You can be wrong out loud. CTA: "Show us something you built", with no CV needed.

### Contact
"Two questions and your email." Form: name, email, what you need built (AI Agents / Custom SaaS / ERP-CRM / Web / Mobile / Product Design / Something else), and the problem. Side info: fully remote, reply within one business day, "a founder, not a chatbot".

## 6. Problems to fix in the redesign

- **Too much motion.** Preloader, custom cursor, click sparks, smooth scroll, decrypted text, rotating text, magnetic buttons, parallax and aurora all run at once. Pick a few, and respect reduced-motion settings.
- **Thin proof.** Only one real client and one testimonial. Case studies don't show outcomes or numbers (time saved, orders processed, users).
- **Blog posts are generic** ("Why Dark Mode is More Than Just a Trend", "The Rise of Headless CMS") and don't match the AI/ERP positioning.
- **Mixed message:** a serious AI/ERP engineering studio sits next to templates for sale, social reels and 3D art. Decide how prominent the creative work should be.
- **Missing assets:** `og-image.jpg` and `logo.png` are referenced in the meta tags but don't exist. There is no real logo file, only the favicon.
- **Heavy media:** one video is 88 MB (`kiran_edit_4.mp4`). Images are unoptimised WhatsApp exports.
- **Inconsistent emails:** `contact@dualsyncagency.com` (schema) and `info@dualsyncagency.com` (contact page).
- **Legal pages are boilerplate** (they mention accounts, billing and "our AI tools", which don't exist).
- **Leftovers:** an unused `RoadmapPage` with outdated plans (Web3, Academy, Venture Studio) and a README that still says "AI Studio app".

## 7. What to keep

- The founder-led, "zero handoffs" positioning and the direct, editorial copy.
- The dark-green and bright-green brand colours (or evolve them deliberately).
- Real photography of the team instead of stock images.
- Live product mockups (PaFood, PakAsianShop, Finance Pro) as proof.
- The one-business-day reply promise and the short contact form.

## 8. Ask for the redesign

Design a premium, high-trust website for a founder-led AI & enterprise software studio. It should feel engineered and calm, not flashy. Cover every page in the sitemap above, desktop and mobile, in dark and light themes. Prioritise: a clear hero, visible proof (case studies with outcomes), services, process, founders, and a frictionless contact flow.
