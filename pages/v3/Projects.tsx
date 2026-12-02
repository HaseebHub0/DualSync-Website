import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../../components/v3/Nav';
import CreativeVideo from '../../components/v3/CreativeVideo';
import Footer from '../../components/v3/Footer';
import LiveDemos from '../../components/v3/LiveDemos';
import { Em } from '../../components/v3/Type';
import { useSEO } from '../../hooks/useSEO';
import { seoProps } from '../../data/seo';
import { CLIENT, SHOW_CRAFT_PORTFOLIO } from '../../data/siteFlags';
import { TEAM } from '../../data/team';
import { useV3Motion } from '../../hooks/useV3Motion';
import DevelopShot from '../../components/v3/DevelopShot';
import { Client, MC, MFlipCard } from '../../components/bits/Micro';
import { WorkWall } from '../../components/v3/Showcase2';

const MINIS = [
  { k: 'FinTech · React Native', t: 'Finance Pro', p: 'A freelance ledger: invoices, expenses, client balances and tax-ready exports in one app.' },
  { k: 'E-commerce · MERN', t: 'PakAsianShop', p: 'A high-conversion storefront built to launch the Glorynuts peanut line.' },
  { k: 'E-commerce · Brand', t: 'Multan Munch', p: 'A brand storefront for the “Asli Crunch” snack line.' },
] as const;

/* Rebuilt 1:1 from the Webflow export (dualsync-export.json → pages["/projects"]). */
const Projects: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  useSEO(seoProps('/projects'));
  useV3Motion(root);

  return (
    <div ref={root} className="sx-page">
      <section className="sx-ph">
        <Nav />
        <div className="sx-ph-ring sx-ph-ring-a" />
        <div className="sx-ph-ring sx-ph-ring-b" />
        <div className="sx-ph-inner">
          <div className="sx-ph-label">Selected work</div>
          <h1 className="sx-ph-title">Systems that run businesses, and <span className="sx-green">the stories that sell them.</span></h1>
          <p className="sx-ph-lead">From a multi-role ERP running a food distributor to storefronts, finance apps and cinematic production.</p>
        </div>
      </section>
      <WorkWall />
      <section className="v3-sec">
        <div className="sx-wrap">
          <h2 className="sx-label sx-label-d v3-h-label">Systems</h2>
          <Link to="/pafood-case-study" className="sx-feature sx-feature-top">
            <div>
              <div className="sx-label sx-label-d">{CLIENT.projectsLabel}</div>
              <h3 className="sx-feature-title">{CLIENT.salesLabel}: one system for orders, routes and sales targets.</h3>
              <div className="sx-feature-meta">
                <div className="sx-fm">
                  <div className="sx-fm-v">3</div>
                  <div className="sx-fm-l">systems in production</div>
                </div>
                <div className="sx-fm">
                  <div className="sx-fm-v">2 yrs</div>
                  <div className="sx-fm-l">partnership</div>
                </div>
              </div>
              <div className="sx-feature-link">Read the case study</div>
            </div>
            <figure className="sx-dash v3-shot">
              <div className="sx-dash-top">
                <span className="sx-dash-dot" />
                <span className="sx-dash-dot" />
                <span className="sx-dash-dot" />
                <span className="sx-dash-title">{CLIENT.salesLabel} · Admin overview</span>
              </div>
              <DevelopShot src="/assets/work/pafood-overview.webp" width={1600} height={922} alt={`${CLIENT.salesLabel} admin console overview with sales performance and revenue analytics`} />
            </figure>
          </Link>
          {/* ERP screenshots keep money figures blurred; labels follow SHOW_CLIENT_NAME. */}
          <div className="sx-feature sx-feature-top v3-shot-feature">
            <div>
              <div className="sx-label sx-label-d">{CLIENT.projectsErpLabel}</div>
              <h3 className="sx-feature-title">{CLIENT.projectsErpTitle}</h3>
              <div className="sx-feature-meta">
                <div className="sx-fm">
                  <div className="sx-fm-v">8</div>
                  <div className="sx-fm-l">business modules</div>
                </div>
                <div className="sx-fm">
                  <div className="sx-fm-v">Live</div>
                  <div className="sx-fm-l">in daily use</div>
                </div>
              </div>
            </div>
            <figure className="sx-dash v3-shot">
              <div className="sx-dash-top">
                <span className="sx-dash-dot" />
                <span className="sx-dash-dot" />
                <span className="sx-dash-dot" />
                <span className="sx-dash-title">{CLIENT.erpDashTitle}</span>
              </div>
              <DevelopShot src="/assets/work/erp-dashboard.webp" width={1600} height={922} alt={`${CLIENT.erp} dashboard showing revenue, liquidity, stock value and production today`} />
            </figure>
          </div>
          <div className="v3-shots">
            <figure className="sx-dash v3-shot">
              <div className="sx-dash-top">
                <span className="sx-dash-dot" />
                <span className="sx-dash-dot" />
                <span className="sx-dash-dot" />
                <span className="sx-dash-title">{CLIENT.erp} · Stock summary</span>
              </div>
              <DevelopShot src="/assets/work/erp-stock.webp" width={1600} height={922} alt="Stock summary listing raw materials with available, reserved and in-transit quantities by warehouse" />
            </figure>
            <figure className="sx-dash v3-shot">
              <div className="sx-dash-top">
                <span className="sx-dash-dot" />
                <span className="sx-dash-dot" />
                <span className="sx-dash-dot" />
                <span className="sx-dash-title">{CLIENT.erp} · Inventory analytics</span>
              </div>
              <DevelopShot src="/assets/work/erp-analytics.webp" width={1600} height={922} alt="Inventory analytics with stock by warehouse, allocation status and top items charts" />
            </figure>
          </div>
          {/* Our own product, live on Google Play. */}
          <a
            className="sx-feature sx-feature-top v3-app-feature"
            href="https://play.google.com/store/apps/details?id=com.hitasky.app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div>
              <div className="sx-label sx-label-d">Our product · React Native</div>
              <h3 className="sx-feature-title">HiTasky: a calm task manager you buy once.</h3>
              <p className="v3-feature-p">No subscription, no account, no cloud, no ads. Built, shipped and maintained by us.</p>
              <div className="sx-feature-link">Get it on Google Play</div>
            </div>
            <figure className="v3-phone">
              <img src="/assets/work/hitasky-plan.webp" width={800} height={1300} loading="lazy" alt="HiTasky app showing today's plan with upcoming tasks" />
            </figure>
          </a>
          <a
            className="sx-feature sx-feature-top v3-shot-feature"
            href="https://filingkeeper.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div>
              <div className="sx-label sx-label-d">Our product · SaaS · Early access</div>
              <h3 className="sx-feature-title">FilingKeeper: see every filing risk before it becomes a penalty.</h3>
              <p className="v3-feature-p">Statutory deadline tracking for UK accounting and bookkeeping practices, with reminders before they are due and proof of each filing.</p>
              <div className="sx-feature-link">Visit filingkeeper.com</div>
            </div>
            <figure className="sx-dash v3-shot">
              <div className="sx-dash-top">
                <span className="sx-dash-dot" />
                <span className="sx-dash-dot" />
                <span className="sx-dash-dot" />
                <span className="sx-dash-title">filingkeeper.com</span>
              </div>
              <DevelopShot src="/assets/work/filingkeeper-home.webp" width={1600} height={922} alt="FilingKeeper homepage: See every filing risk before it becomes a penalty" />
            </figure>
          </a>
          <Client
            fallback={
              <div className="sx-minis">
                {MINIS.map((m) => (
                  <div key={m.t} className="sx-mini">
                    <div className="sx-label sx-label-d">{m.k}</div>
                    <div className="sx-mini-title">{m.t}</div>
                    <p className="sx-mini-p">{m.p}</p>
                  </div>
                ))}
              </div>
            }
          >
            <div className="sx-minis v3-flips">
              {MINIS.map((m) => (
                <MFlipCard
                  key={m.t}
                  ariaLabel={`${m.t}: flip for details`}
                  width={380}
                  height={210}
                  radius={24}
                  background={MC.white}
                  color={MC.ink}
                  tilt={false}
                  glare={false}
                  shadow={false}
                  draggable={false}
                  hoverScale={1.01}
                  front={
                    <div className="v3-flip-face">
                      <div className="sx-label sx-label-d">{m.k}</div>
                      <div className="sx-mini-title">{m.t}</div>
                      <span className="v3-flip-hint">Flip for details</span>
                    </div>
                  }
                  back={
                    <div className="v3-flip-face">
                      <div className="sx-mini-title">{m.t}</div>
                      <p className="sx-mini-p">{m.p}</p>
                    </div>
                  }
                />
              ))}
            </div>
          </Client>
        </div>
      </section>
      <section className="v3-sec" id="ai-demos">
        <div className="sx-wrap">
          <div className="sx-label">AI agents</div>
          <h2 className="sx-h2 sx-h2-gap">Try the agents <Em>yourself.</Em></h2>
          <LiveDemos />
        </div>
      </section>
      <section className="sx-paper">
        <div className="sx-wrap">
          <div className="sx-label">Creative production</div>
          <h2 className="sx-h2 sx-h2-gap">The stories that <Em>sell the systems.</Em></h2>
          <div className="sx-creative">
            <div className="sx-cr sx-reveal">
              <CreativeVideo className="sx-cr-art-1" src="/assets/Videos/kiran_edit_1.mp4" label="video edit by Kiran Haroon" />
              <div className="sx-cr-title">Video edits</div>
              <p className="sx-cr-p">Short-form brand and product films by Kiran Haroon.</p>
            </div>
            <div className="sx-cr sx-reveal">
              <CreativeVideo
                className="sx-cr-art-2"
                src="/assets/Videos/WhatsApp%20Video%202026-02-19%20at%201.22.35%20PM.mp4"
                label={CLIENT.socialReel}
              />
              <div className="sx-cr-title">Social media</div>
              <p className="sx-cr-p">{CLIENT.socialReelP}</p>
            </div>
            {SHOW_CRAFT_PORTFOLIO ? (
              <>
                <div className="sx-cr sx-reveal">
                  <a
                    className="sx-cr-art sx-cr-art-3 sx-cr-link"
                    href={TEAM.sajid.links.behance!}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="3D work by Sajid Rahim on Behance (opens in a new tab)"
                  >
                    <div className="sx-cube" />
                    <span className="sx-cr-badge">View on Behance</span>
                  </a>
                  <div className="sx-cr-title">3D &amp; animation</div>
                  <p className="sx-cr-p">Product renders, character rigging and environments by Sajid Rahim.</p>
                </div>
                <div className="sx-cr sx-reveal">
                  <a
                    className="sx-cr-art sx-cr-art-3 sx-cr-link"
                    href={TEAM.zahid.links.behance!}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Branding and packaging by Zahid Rahim on Behance (opens in a new tab)"
                  >
                    <div className="sx-cube" />
                    <span className="sx-cr-badge">View on Behance</span>
                  </a>
                  <div className="sx-cr-title">Branding &amp; packaging</div>
                  <p className="sx-cr-p">Brand identity, packaging and digital media by Zahid Rahim.</p>
                </div>
              </>
            ) : (
              <div className="sx-cr sx-reveal">
                <div className="sx-cr-title">Craft portfolio</div>
                <p className="sx-cr-p">Craft samples will appear here once cleared.</p>
              </div>
            )}
          </div>
        </div>
      </section>
      <section className="sx-cta-sec">
        <div className="sx-ring sx-ring-l" />
        <div className="sx-ring sx-ring-r" />
        <div className="sx-cta-inner">
          <div className="sx-label sx-label-ink">Next could be yours</div>
          <h2 className="sx-cta-title">Your system <Em>here.</Em></h2>
          <p className="sx-cta-p">Tell us what is breaking. We reply within one business day.</p>
          <Link to="/contact" className="sx-btn-ink">Start a project<span className="sx-btn-dot-g">→</span></Link>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Projects;
