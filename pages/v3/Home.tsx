import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import MobileMenu from '../../components/v3/MobileMenu';
import Footer from '../../components/v3/Footer';
import { Hl, Em, Note } from '../../components/v3/Type';
import { useSEO } from '../../hooks/useSEO';
import { HOME_FAQ, seoProps } from '../../data/seo';
import FaqList from '../../components/v3/FaqList';
import LiveDemos from '../../components/v3/LiveDemos';
import MeetFounders from '../../components/v3/MeetFounders';
import Week0Offer from '../../components/v3/Week0Offer';
import FounderFaces from '../../components/v3/FounderFaces';
import BeforeAfterOrders from '../../components/v3/BeforeAfterOrders';
import { CLIENT } from '../../data/siteFlags';
import { useV3Motion } from '../../hooks/useV3Motion';
import { track } from '../../lib/analytics';

/* Rebuilt 1:1 from the Webflow export (dualsync-export.json → pages["/"]). */
const Home: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  useSEO(seoProps('/'));
  useV3Motion(root);

  return (
    <div ref={root} className="ds-page">
      <section className="ds-hero">
        <div className="ds-cloud ds-cloud-a" />
        <div className="ds-cloud ds-cloud-b" />
        <div className="ds-cloud ds-cloud-c" />
        <header className="ds-nav">
          <Link to="/" className="ds-logo" aria-label="DualSync home">
            <div className="ds-logo-word">DualSync</div>
          </Link>
          <nav className="ds-nav-links" aria-label="Main">
            <Link to="/services" className="ds-nav-link">Services</Link>
            <Link to="/erp-software-pakistan" className="ds-nav-link">ERP</Link>
            <Link to="/ai-automations" className="ds-nav-link">AI agents</Link>
            <Link to="/projects" className="ds-nav-link">Work</Link>
            <Link to="/process" className="ds-nav-link">Process</Link>
            <Link to="/journal" className="ds-nav-link">Journal</Link>
          </nav>
          <Link to="/contact" className="ds-btn-green ds-btn-sm">Start a project</Link>
          <MobileMenu />
        </header>
        <div className="ds-hero-inner">
          <div className="ds-badge"><div className="ds-dot" />Founder-led · Zero handoffs</div>
          <h1 className="ds-hero-title">Custom ERP, AI agents and SaaS from <span className="ds-hero-soft">Rawalpindi, Pakistan.</span></h1>
          <p className="ds-hero-sub">DualSync is a founder-led studio that builds systems businesses actually run on — locally and worldwide. You talk to the people writing the code.</p>
          <div className="ds-hero-ctas">
            <Link to="/projects" className="ds-btn-glass">See the work</Link>
            <a href="#week-0" className="ds-btn-green">Free Week 0 call</a>
          </div>
          <ul className="v3-promise-pills" aria-label="Our promises">
            <li>Fixed quote in week 1</li>
            <li>Working build every Friday</li>
            <li>You own the code</li>
          </ul>
        </div>
        <div className="ds-arc">
          {/* Desktop: the track is display:contents, so the cards sit in the 3D arc as before.
              Phones: the track scrolls as a strip; the aria-hidden copy makes the loop seamless. */}
          <div className="v3-arc-track">
            <div className="ds-card ds-c1 ds-card-ba">
              <div className="ds-card-label">Orders · before → after</div>
              <BeforeAfterOrders compact />
            </div>
            <div className="ds-card ds-card-dark ds-c2">
              <div className="ds-card-label ds-on-dark">Voice AI</div>
              <div className="ds-wave">
                <div className="ds-w ds-w1" />
                <div className="ds-w ds-w2" />
                <div className="ds-w ds-w3" />
                <div className="ds-w ds-w4" />
                <div className="ds-w ds-w5" />
                <div className="ds-w ds-w6" />
                <div className="ds-w ds-w7" />
              </div>
              <div className="ds-card-text ds-white">Answers, qualifies and books every call.</div>
            </div>
            <div className="ds-card ds-c3 ds-card-photo-a">
              <div className="ds-photo-tag">Haseeb · Founder</div>
            </div>
            <div className="ds-card ds-card-green ds-c4">
              <div className="ds-card-label ds-ink">Order bookers</div>
              <div className="ds-card-huge">Offline</div>
              <div className="ds-card-text">Works without signal, syncs when back online.</div>
            </div>
            <div className="ds-card ds-c5 ds-card-photo-zah">
              <div className="ds-photo-tag">Zahid · Brand designer</div>
            </div>
            <div className="ds-card ds-card-dark ds-c6">
              <div className="ds-card-label ds-on-dark">AI agent · example</div>
              <div className="ds-card-quote">A new lead, scored and routed to sales.</div>
            </div>
            <div className="ds-card ds-c7">
              <div className="ds-card-label">Stack</div>
              <div className="ds-card-big">Django · React</div>
              <div className="ds-card-text">Flutter · Postgres · n8n</div>
            </div>
            <div className="v3-arc-copy" aria-hidden="true">
              <div className="ds-card v3-arc-dup ds-c1 ds-card-ba">
                <div className="ds-card-label">Orders · before → after</div>
                <BeforeAfterOrders compact />
              </div>
              <div className="ds-card v3-arc-dup ds-card-dark ds-c2">
                <div className="ds-card-label ds-on-dark">Voice AI</div>
                <div className="ds-wave">
                  <div className="ds-w ds-w1" />
                  <div className="ds-w ds-w2" />
                  <div className="ds-w ds-w3" />
                  <div className="ds-w ds-w4" />
                  <div className="ds-w ds-w5" />
                  <div className="ds-w ds-w6" />
                  <div className="ds-w ds-w7" />
                </div>
                <div className="ds-card-text ds-white">Answers, qualifies and books every call.</div>
              </div>
              <div className="ds-card v3-arc-dup ds-c3 ds-card-photo-a">
                <div className="ds-photo-tag">Haseeb · Founder</div>
              </div>
              <div className="ds-card v3-arc-dup ds-card-green ds-c4">
                <div className="ds-card-label ds-ink">Order bookers</div>
                <div className="ds-card-huge">Offline</div>
                <div className="ds-card-text">Works without signal, syncs when back online.</div>
              </div>
              <div className="ds-card v3-arc-dup ds-c5 ds-card-photo-zah">
                <div className="ds-photo-tag">Zahid · Brand designer</div>
              </div>
              <div className="ds-card v3-arc-dup ds-card-dark ds-c6">
                <div className="ds-card-label ds-on-dark">AI agent · example</div>
                <div className="ds-card-quote">A new lead, scored and routed to sales.</div>
              </div>
              <div className="ds-card v3-arc-dup ds-c7">
                <div className="ds-card-label">Stack</div>
                <div className="ds-card-big">Django · React</div>
                <div className="ds-card-text">Flutter · Postgres · n8n</div>
              </div>
            </div>
          </div>
        </div>
        <p className="ds-trust"><span className="ds-stars">●●</span>Built for FMCG, retail and service teams</p>
      </section>
      <section className="ds-strip">
        <div className="ds-strip-track">
          <div className="ds-logo-txt">Django</div>
          <div className="ds-logo-txt">React</div>
          <div className="ds-logo-txt">Flutter</div>
          <div className="ds-logo-txt">PostgreSQL</div>
          <div className="ds-logo-txt">n8n</div>
          <div className="ds-logo-txt">Retell AI</div>
          <div className="ds-logo-txt">Twilio</div>
        </div>
      </section>
      <section className="ds-about">
        <div className="ds-eyebrow">About DualSync</div>
        <p className="ds-statement">
          We <Hl>design, build and run</Hl>
          <Note>One roof</Note> the stack growing businesses need — brand, websites, apps, POS, ERP and social.{' '}
          <span className="ds-statement-soft">
            Founder-led engineering with a senior brand designer on the same team. No account managers, no handoffs.
          </span>
        </p>
      </section>
      <section className="ds-bento-wrap">
        <div className="ds-bento">
          <div className="ds-tile ds-tile-photo">
            <div className="ds-tile-float">
              <div className="ds-tile-small ds-ink">Haseeb &amp; Siddique</div>
              <div className="ds-tile-foot">Founder &amp; backend developer · Rawalpindi, working worldwide</div>
            </div>
          </div>
          <div className="ds-tile ds-tile-grey">
            <div className="ds-tile-small">What we do</div>
            <div className="ds-tile-num">End to end</div>
            <div className="ds-tile-foot">Brand, web, app, POS / ERP, social and AI under one roof.</div>
          </div>
          <div className="ds-tile ds-tile-green">
            <div className="ds-tile-small ds-ink">{CLIENT.salesLabel}</div>
            <div className="ds-tile-num">7 modules</div>
            <div className="ds-tile-foot ds-ink">Orders, stock, salesmen, order bookers and admin dashboards.</div>
          </div>
          <div className="ds-tile ds-tile-dark ds-tile-wide">
            <div className="ds-tile-small ds-on-dark">Our promise</div>
            <p className="ds-tile-quote">
              You talk to the people who build your system and brand it — from the first call to launch day and after.
            </p>
            <div className="ds-tile-foot ds-on-dark">Founder-led · Brand on the same team</div>
          </div>
          <div className="ds-tile ds-tile-grey ds-tile-narrow">
            <div className="ds-tile-small">Reply time</div>
            <div className="ds-tile-num ds-tile-xl">24h</div>
            <div className="ds-tile-foot">Every brief gets a founder reply within one business day.</div>
          </div>
        </div>
      </section>
      <section className="v3-sec v3-e2e-sec" aria-labelledby="home-e2e-h">
        <div className="sx-wrap">
          <div className="sx-label">The stack</div>
          <h2 className="ds-h2" id="home-e2e-h">
            One team for the <Em>whole system.</Em>
          </h2>
          <p className="v3-e2e-lead">
            Branding through social, with the software in the middle — so you are not stitching five vendors together.
          </p>
          <ol className="v3-e2e-track">
            <li>
              <Link to="/services#brand" className="v3-e2e-step">
                <span className="v3-e2e-n">01</span>
                <span className="v3-e2e-name">Brand</span>
                <span className="v3-e2e-p">Identity, packaging, print</span>
              </Link>
            </li>
            <li>
              <Link to="/services#web-mobile" className="v3-e2e-step">
                <span className="v3-e2e-n">02</span>
                <span className="v3-e2e-name">Website</span>
                <span className="v3-e2e-p">Ordering sites and storefronts</span>
              </Link>
            </li>
            <li>
              <Link to="/mobile-app-development-pakistan" className="v3-e2e-step">
                <span className="v3-e2e-n">03</span>
                <span className="v3-e2e-name">App</span>
                <span className="v3-e2e-p">Offline-first field and customer apps</span>
              </Link>
            </li>
            <li>
              <Link to="/erp-software-pakistan" className="v3-e2e-step">
                <span className="v3-e2e-n">04</span>
                <span className="v3-e2e-name">POS / ERP</span>
                <span className="v3-e2e-p">Stock, sales, production, finance</span>
              </Link>
            </li>
            <li>
              <Link to="/restaurants" className="v3-e2e-step">
                <span className="v3-e2e-n">05</span>
                <span className="v3-e2e-name">Social</span>
                <span className="v3-e2e-p">Content, ads, repeat-order pushes</span>
              </Link>
            </li>
            <li>
              <Link to="/ai-automations" className="v3-e2e-step">
                <span className="v3-e2e-n">06</span>
                <span className="v3-e2e-name">AI agents</span>
                <span className="v3-e2e-p">Voice, WhatsApp, back-office</span>
              </Link>
            </li>
          </ol>
        </div>
      </section>
      <section className="ds-sec">
        <div className="ds-sec-head">
          <div>
            <div className="ds-eyebrow">Services</div>
            <h2 className="ds-h2">
              What we <Em>build</Em>
              <Note tilt="r">Systems + brand</Note>
            </h2>
          </div>
          <Link to="/services" className="ds-btn-green">
            All services
          </Link>
        </div>
        <div className="ds-svc-list">
          <Link to="/services#brand" className="ds-svc">
            <div className="ds-svc-n">01</div>
            <div className="ds-svc-name">Brand &amp; graphics</div>
            <div className="ds-svc-desc">
              Identity, packaging, menus and print led by Zahid Rahim — so the brand matches the product you ship.
            </div>
            <div className="ds-svc-arrow">→</div>
          </Link>
          <Link to="/ai-automations" className="ds-svc">
            <div className="ds-svc-n">02</div>
            <div className="ds-svc-name">AI agents</div>
            <div className="ds-svc-desc">
              Agents that handle support, lead routing and back-office work, with a human in the loop where it matters.
            </div>
            <div className="ds-svc-arrow">→</div>
          </Link>
          <Link to="/ai-voice-agent" className="ds-svc">
            <div className="ds-svc-n">03</div>
            <div className="ds-svc-name">Voice AI</div>
            <div className="ds-svc-desc">
              Phone agents that answer every call, qualify, book and write it all back to your systems.
            </div>
            <div className="ds-svc-arrow">→</div>
          </Link>
          <Link to="/saas-mvp-development" className="ds-svc">
            <div className="ds-svc-n">04</div>
            <div className="ds-svc-name">Custom SaaS</div>
            <div className="ds-svc-desc">
              Multi-tenant platforms with billing, roles and dashboards, built to scale from day one.
            </div>
            <div className="ds-svc-arrow">→</div>
          </Link>
          <Link to="/erp-software-pakistan" className="ds-svc">
            <div className="ds-svc-n">05</div>
            <div className="ds-svc-name">ERP &amp; enterprise</div>
            <div className="ds-svc-desc">
              Inventory, production, sales and finance in one system your whole team actually uses.
            </div>
            <div className="ds-svc-arrow">→</div>
          </Link>
          <Link to="/mobile-app-development-pakistan" className="ds-svc">
            <div className="ds-svc-n">06</div>
            <div className="ds-svc-name">Mobile apps</div>
            <div className="ds-svc-desc">
              React Native and Flutter apps that work offline and sync when the signal comes back.
            </div>
            <div className="ds-svc-arrow">→</div>
          </Link>
        </div>
      </section>
      <BeforeAfterOrders />
      <section className="ds-sec" aria-labelledby="home-restaurants-h">
        <div className="ds-sec-head">
          <div>
            <div className="ds-eyebrow">Restaurants, cafés and bakeries</div>
            <h2 className="ds-h2" id="home-restaurants-h">
              Own your brand. <Em>Own your orders.</Em>
            </h2>
            <p className="v3-leak-home-p">
              Your own ordering website, brand and social, so repeat customers can skip the commission.
            </p>
          </div>
          <Link
            to="/restaurants"
            className="ds-btn-green"
            onClick={() => track('cta_click', 'Home: restaurants door')}
          >
            See the restaurant offer
          </Link>
        </div>
      </section>
      <section className="v3-sec" id="week-0" aria-labelledby="week0-home-h">
        <div className="sx-wrap">
          <div className="sx-label">Start here</div>
          <h2 className="ds-h2" id="week0-home-h">Free Week 0 — <Em>no pitch deck required.</Em></h2>
          <Week0Offer />
        </div>
      </section>
      <section className="ds-sec v3-leak-home" aria-labelledby="leak-home-h">
        <div className="ds-sec-head">
          <div>
            <div className="ds-eyebrow">For distributors</div>
            <h2 className="ds-h2" id="leak-home-h">Where are your orders <Em>leaking?</Em></h2>
            <p className="v3-leak-home-p">
              Five questions on how orders, stock, routes and cash move today. About a minute — then a plain-English reading, no fake percentages.
            </p>
          </div>
          <Link
            to="/leak-check"
            className="ds-btn-green"
            onClick={() => track('cta_click', 'Home: Leak Check CTA')}
          >
            Take the Leak Check
          </Link>
        </div>
      </section>
      <section className="ds-sec" id="live-demos">
        <div className="ds-sec-head">
          <div>
            <div className="ds-eyebrow">AI you can try</div>
            <h2 className="ds-h2">Talk to our <Hl>AI agents</Hl> now</h2>
          </div>
          <Link to="/ai-automations" className="ds-btn-green">All AI demos</Link>
        </div>
        <LiveDemos />
      </section>
      <MeetFounders />
      <section className="ds-sec">
        <div className="ds-sec-head">
          <div>
            <div className="ds-eyebrow">Work</div>
            <h2 className="ds-h2">Systems running <Hl>real businesses</Hl></h2>
          </div>
          <Link to="/projects" className="ds-btn-green">All work</Link>
        </div>
        <div className="ds-work">
          <Link to="/pafood-case-study" className="ds-work-main">
            <div className="ds-eyebrow ds-on-dark">{CLIENT.homeWorkTitle}</div>
            <div className="ds-work-title">Paper and WhatsApp orders, replaced with one system.</div>
            <img className="v3-work-shot" src="/assets/work/pafood-overview.webp" width={1600} height={922} loading="lazy" alt={`${CLIENT.salesLabel} admin console overview`} />
          </Link>
          <div className="ds-work-side">
            <Link to="/projects" className="ds-work-card ds-work-card-g">
              <div className="ds-eyebrow">ERP</div>
              <div className="ds-work-name">FMCG manufacturing ERP</div>
              <p className="ds-work-p">{CLIENT.homeErpBlurb}</p>
            </Link>
            <Link to="/ai-voice-agent#demo" className="ds-work-card">
              <div className="ds-eyebrow">Voice AI · live demo</div>
              <div className="ds-work-name">Voice AI demo phone agent</div>
              <p className="ds-work-p">A demo phone agent you can call from your browser. It answers, books appointments and logs the call.</p>
            </Link>
          </div>
        </div>
      </section>
      <section className="ds-sec">
        <div className="ds-sec-head">
          <div>
            <div className="ds-eyebrow">Process</div>
            <h2 className="ds-h2">How the work <Em>happens</Em></h2>
          </div>
          <Link to="/process" className="ds-btn-green">Our process</Link>
        </div>
        <div className="ds-steps">
          <div className="ds-step ds-step-on">
            <div className="ds-step-n">01 · Week 1</div>
            <div className="ds-step-name">Listen</div>
            <p className="ds-step-p">We map how your business really runs today, including the messy parts.</p>
            <div className="ds-step-get">You get a written scope and a fixed quote.</div>
          </div>
          <div className="ds-step">
            <div className="ds-step-n">02 · Week 2</div>
            <div className="ds-step-name">Architect</div>
            <p className="ds-step-p">Data model, screens and integrations, agreed before any code is written.</p>
            <div className="ds-step-get">You get clickable screens and a build plan.</div>
          </div>
          <div className="ds-step">
            <div className="ds-step-n">03 · Weeks 3+</div>
            <div className="ds-step-name">Build</div>
            <p className="ds-step-p">Weekly releases you can try, with a founder on every call.</p>
            <div className="ds-step-get">You get working software every week.</div>
          </div>
          <div className="ds-step">
            <div className="ds-step-n">04 · Ongoing</div>
            <div className="ds-step-name">Run</div>
            <p className="ds-step-p">We host, monitor and improve it as your team grows.</p>
            <div className="ds-step-get">You get a system that keeps up with you.</div>
          </div>
        </div>
      </section>
      <section className="v3-sec v3-faq-sec v3-home-faq" aria-labelledby="home-faq-h">
        <div className="sx-wrap v3-faq-wrap">
          <div>
            <div className="ds-eyebrow">FAQ</div>
            <h2 className="ds-h2" id="home-faq-h">Questions people <Em>ask first</Em></h2>
            <p className="v3-faq-lead">
              Still unsure? <Link to="/contact">Ask us directly</Link> or message us on WhatsApp. A founder replies within one business day. How is the price decided? <Link to="/erp-software-price-pakistan">Read the ERP price guide</Link>. Deeper notes live in the <Link to="/journal">journal</Link> — start with <Link to="/journal/custom-erp-vs-off-the-shelf">custom ERP vs off-the-shelf</Link> or <Link to="/journal/ai-agents-for-customer-support">AI support agents</Link>.
            </p>
          </div>
          <FaqList items={HOME_FAQ} />
        </div>
      </section>
      <section className="ds-cta-wrap">
        <div className="ds-cta">
          <div className="ds-cloud ds-cloud-a" />
          <div className="ds-cloud ds-cloud-c" />
          <h2 className="ds-cta-title">Let's build the system <Em>your business runs on.</Em></h2>
          <p className="ds-cta-sub">Tell us what's breaking. A founder replies within one business day.</p>
          <FounderFaces className="v3-faces-on-dark" />
          <Link to="/contact" className="ds-btn-green">Start a project</Link>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Home;
