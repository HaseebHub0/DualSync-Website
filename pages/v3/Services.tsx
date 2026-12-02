import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../../components/v3/Nav';
import Footer from '../../components/v3/Footer';
import Icon from '../../components/v3/Icon';
import Illo from '../../components/v3/Illo';
import { Hl, Em, Note } from '../../components/v3/Type';
import { useSEO } from '../../hooks/useSEO';
import { seoProps } from '../../data/seo';
import { useV3Motion } from '../../hooks/useV3Motion';
import YouOwnBox from '../../components/v3/YouOwnBox';
import FounderFaces from '../../components/v3/FounderFaces';
import Week0Offer from '../../components/v3/Week0Offer';
import { TEAM } from '../../data/team';
import { ScreenCarousel } from '../../components/v3/Showcase';
import { GlassBand } from '../../components/v3/Showcase5';

const Services: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  useSEO(seoProps('/services'));
  useV3Motion(root);

  return (
    <div ref={root} className="sx-page">
      <section className="sx-ph">
        <Nav />
        <div className="sx-ph-ring sx-ph-ring-a" />
        <div className="sx-ph-ring sx-ph-ring-b" />
        <div className="sx-ph-inner">
          <div className="sx-ph-label">Services</div>
          <h1 className="sx-ph-title">
            Brand to systems — <span className="sx-green">one roof.</span>
          </h1>
          <p className="sx-ph-lead">
            DualSync is a founder-led studio in Rawalpindi. Identity and graphics sit next to websites, apps, POS, ERP,
            social and AI — scoped by the people who build them. Start on WhatsApp or through{' '}
            <Link to="/contact">contact</Link>; a founder replies within one business day.
          </p>
        </div>
      </section>
      <section className="sx-paper">
        <div className="sx-wrap">
          <h2 className="sx-label sx-svc-group-h">Core engineering — the systems a business runs on</h2>
          <div className="sx-svc-rows">
            <div className="sx-svc-row sx-reveal" id="erp">
              <div className="sx-svc-num">01</div>
              <div>
                <h3 className="sx-svc-title">Enterprise systems</h3>
                <p className="sx-svc-desc">
                  ERP, CRM and POS that match how your team actually works, not how a template thinks it should.
                </p>
                <Link to="/erp-software-pakistan" className="v3-inline-link">
                  ERP in production
                </Link>
                {' · '}
                <Link to="/erp-software-price-pakistan" className="v3-inline-link">
                  What an ERP costs
                </Link>
                {' · '}
                <Link to="/restaurants" className="v3-inline-link">
                  Restaurant POS / ordering
                </Link>
              </div>
              <ul role="list" className="sx-svc-list">
                <li className="sx-svc-li">Logistics and distribution ERP</li>
                <li className="sx-svc-li">Inventory and production platforms</li>
                <li className="sx-svc-li">POS and kitchen display</li>
                <li className="sx-svc-li">Legacy modernisation</li>
              </ul>
            </div>
            <div className="sx-svc-row sx-reveal">
              <div className="sx-svc-num">02</div>
              <div>
                <h3 className="sx-svc-title">AI agents</h3>
                <p className="sx-svc-desc">
                  Agents that handle support, lead routing and back-office work, with a human in the loop where it
                  matters.
                </p>
                <Link to="/ai-automations" className="v3-inline-link">
                  See the workflows we built
                </Link>
                {' · '}
                <Link to="/ai-voice-agent" className="v3-inline-link">
                  Voice AI
                </Link>
                {' · '}
                <Link to="/whatsapp-automation" className="v3-inline-link">
                  WhatsApp AI assistant
                </Link>
              </div>
              <ul role="list" className="sx-svc-list">
                <li className="sx-svc-li">LLM fine-tuning and retrieval on your data</li>
                <li className="sx-svc-li">Autonomous support agents</li>
                <li className="sx-svc-li">Workflow automation</li>
                <li className="sx-svc-li">Data science and computer vision</li>
              </ul>
            </div>
            <div className="sx-svc-row sx-reveal">
              <div className="sx-svc-num">03</div>
              <div>
                <h3 className="sx-svc-title">Voice AI</h3>
                <p className="sx-svc-desc">
                  Voice agents, built to order, that answer every call, qualify, book and write it all back to your
                  systems.
                </p>
                <Link to="/ai-voice-agent" className="v3-inline-link">
                  Voice AI demo
                </Link>
                {' · '}
                <Link to="/ai-receptionist-pakistan" className="v3-inline-link">
                  Voice agent in Pakistan
                </Link>
              </div>
              <ul role="list" className="sx-svc-list">
                <li className="sx-svc-li">Inbound support and booking</li>
                <li className="sx-svc-li">Outbound qualification</li>
                <li className="sx-svc-li">Voice cloning</li>
                <li className="sx-svc-li">CRM and ERP integration</li>
              </ul>
            </div>
            <div className="sx-svc-row sx-reveal">
              <div className="sx-svc-num">04</div>
              <div>
                <h3 className="sx-svc-title">Custom SaaS</h3>
                <p className="sx-svc-desc">
                  Products you can sell: multi-tenant, billing-ready and fast from the first customer.
                </p>
                <Link to="/saas-mvp-development" className="v3-inline-link">
                  SaaS MVP development
                </Link>
              </div>
              <ul role="list" className="sx-svc-list">
                <li className="sx-svc-li">Dashboards and admin panels</li>
                <li className="sx-svc-li">Serverless and scalable back ends</li>
                <li className="sx-svc-li">Roles, billing and audit logs</li>
                <li className="sx-svc-li">Performance tuning</li>
              </ul>
            </div>
            <div className="sx-svc-row sx-reveal" id="web-mobile">
              <div className="sx-svc-num">05</div>
              <div>
                <h3 className="sx-svc-title">Web &amp; mobile</h3>
                <p className="sx-svc-desc">
                  Field apps that work without signal and web front ends that load before your client blinks.
                </p>
                <Link to="/order-booker-app" className="v3-inline-link">
                  Order booker app
                </Link>
                {' · '}
                <Link to="/mobile-app-development-pakistan" className="v3-inline-link">
                  Mobile app development
                </Link>
                {' · '}
                <Link to="/restaurants" className="v3-inline-link">
                  Ordering websites
                </Link>
              </div>
              <ul role="list" className="sx-svc-list">
                <li className="sx-svc-li">Offline-first mobile apps</li>
                <li className="sx-svc-li">Real-time sync</li>
                <li className="sx-svc-li">Inventory and field tools</li>
                <li className="sx-svc-li">Marketing sites and storefronts</li>
              </ul>
            </div>
          </div>
          <h2 className="sx-label sx-svc-group-h">Brand &amp; creative — supporting the product you ship</h2>
          <div className="sx-svc-rows">
            <div className="sx-svc-row sx-reveal" id="brand">
              <div className="sx-svc-num">06</div>
              <div>
                <h3 className="sx-svc-title">Brand identity &amp; graphic design</h3>
                <p className="sx-svc-desc">
                  Led by {TEAM.zahid.name}: identity systems, packaging, menus, in-store print and digital brand kits —
                  so the look matches the product you run.
                </p>
                <Link to="/restaurants" className="v3-inline-link">
                  Restaurants &amp; cafés
                </Link>
                {TEAM.zahid.links.behance && (
                  <>
                    {' · '}
                    <a
                      href={TEAM.zahid.links.behance}
                      className="v3-inline-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Zahid on Behance
                    </a>
                  </>
                )}
              </div>
              <ul role="list" className="sx-svc-list">
                <li className="sx-svc-li">Logo and identity systems</li>
                <li className="sx-svc-li">Packaging and label design</li>
                <li className="sx-svc-li">Menus and in-store print</li>
                <li className="sx-svc-li">Digital brand kits for ads and social</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="v3-sec" id="crafts">
        <div className="sx-wrap">
          <div className="sx-label">Supporting crafts</div>
          <h2 className="sx-h2">
            Also in the <Hl>toolkit</Hl>
            <Note tilt="r">3 crafts</Note>
          </h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-7 v3-cell-big v3-cell-mist">
              <Illo name="flow" />
              <div className="v3-cell-k">Automation</div>
              <div className="v3-cell-t">n8n workflows</div>
              <p className="v3-cell-p">
                Custom nodes, lead routing, invoices and reports, self-hosted on AWS or Hetzner.
              </p>
              <Link to="/n8n-automation-pakistan" className="v3-inline-link">
                n8n automation in Pakistan
              </Link>
              {' · '}
              <Link to="/ai-automations" className="v3-inline-link">
                AI agents &amp; demos
              </Link>
            </div>
            <div className="v3-cell v3-c-5 v3-cell-white">
              <Illo name="chat" className="v3-illo-sm" />
              <div className="v3-cell-k">Messaging</div>
              <div className="v3-cell-t">WhatsApp systems</div>
              <p className="v3-cell-p">
                Order and shipping updates, routing, a shared inbox and broadcasts on the official Cloud API.
              </p>
              <Link to="/whatsapp-business-api-pakistan" className="v3-inline-link">
                WhatsApp Business API
              </Link>
              {' · '}
              <Link to="/whatsapp-automation" className="v3-inline-link">
                Chat assistant
              </Link>
            </div>
            <div className="v3-cell">
              <span className="v3-cell-ic">
                <Icon name="pen" />
              </span>
              <div className="v3-cell-k">Design</div>
              <div className="v3-cell-t">Product design</div>
              <p className="v3-cell-p">Prototypes, dashboards and mobile-first user journeys in Figma.</p>
            </div>
            <div className="v3-cell v3-cell-sky">
              <span className="v3-cell-ic">
                <Icon name="cube" />
              </span>
              <div className="v3-cell-k">Creative</div>
              <div className="v3-cell-t">3D &amp; motion</div>
              <p className="v3-cell-p">Product renders, character animation and Unreal environments by Sajid Rahim.</p>
            </div>
            <div className="v3-cell v3-cell-mist">
              <span className="v3-cell-ic">
                <Icon name="spark" />
              </span>
              <div className="v3-cell-k">Social</div>
              <div className="v3-cell-t">Content &amp; ads</div>
              <p className="v3-cell-p">
                Calendars, Meta ads and loyalty pushes — often paired with brand and ordering work.
              </p>
              <Link to="/restaurants" className="v3-inline-link">
                Restaurant offer
              </Link>
            </div>
            <div className="v3-cell v3-cell-white">
              <span className="v3-cell-ic">
                <Icon name="flask" />
              </span>
              <div className="v3-cell-t">Currently in the lab</div>
              <div className="v3-cell-row">
                <span className="v3-tag v3-tag-dashed">Blockchain systems</span>
                <span className="v3-tag v3-tag-dashed">Technical SEO</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ScreenCarousel />

      <section className="v3-sec">
        <div className="sx-wrap">
          <YouOwnBox />
          <Week0Offer className="v3-week0-spaced" />
        </div>
      </section>

      <GlassBand />
      <section className="sx-cta-sec">
        <div className="sx-ring sx-ring-l" />
        <div className="sx-ring sx-ring-r" />
        <div className="sx-cta-inner">
          <div className="sx-label sx-label-ink">Not sure which one?</div>
          <h2 className="sx-cta-title">
            Tell us <Em>the problem.</Em>
          </h2>
          <p className="sx-cta-p">
            We will tell you which of these it needs, or talk you out of building anything at all.
          </p>
          <FounderFaces className="v3-faces-on-ink" />
          <Link to="/contact" className="sx-btn-ink">
            Start a project<span className="sx-btn-dot-g">→</span>
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Services;
