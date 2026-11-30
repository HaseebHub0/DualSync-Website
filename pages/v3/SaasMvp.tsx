import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../../components/v3/Nav';
import Footer from '../../components/v3/Footer';
import FaqList from '../../components/v3/FaqList';
import Icon from '../../components/v3/Icon';
import { Em, Hl } from '../../components/v3/Type';
import { useSEO } from '../../hooks/useSEO';
import { seoProps } from '../../data/seo';
import { SAAS_FAQ } from '../../data/serviceFaqs';
import { useV3Motion } from '../../hooks/useV3Motion';
import { track } from '../../lib/analytics';
import YouOwnBox from '../../components/v3/YouOwnBox';
import FounderFaces from '../../components/v3/FounderFaces';

const NUMBER = '923107951063';
const WA = `https://wa.me/${NUMBER}?text=${encodeURIComponent('SaaS MVP development ke baare mein baat karni hai')}`;

/** /saas-mvp-development — custom SaaS and MVP builds for Pakistan + global founders. */
const SaasMvp: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  useSEO(seoProps('/saas-mvp-development'));
  useV3Motion(root);

  return (
    <div ref={root} className="sx-page">
      <section className="sx-ph">
        <Nav />
        <div className="sx-ph-ring sx-ph-ring-a" />
        <div className="sx-ph-ring sx-ph-ring-b" />
        <div className="sx-ph-inner">
          <div className="sx-ph-label">Custom SaaS and MVP development</div>
          <h1 className="sx-ph-title">MVP SaaS development by a founder-led studio in <span className="sx-green">Pakistan.</span></h1>
          <p className="sx-ph-lead">
            DualSync designs and builds multi-tenant SaaS platforms and first versions you can put in front of real
            users: roles, the core workflow, and billing when you need it. Based in Rawalpindi, working with founders
            worldwide. Message us on WhatsApp or through <Link to="/contact">contact</Link> — a founder replies within
            one business day.
          </p>
          <div className="v3-offer-cta">
            <a href={WA} className="sx-btn-ink" target="_blank" rel="noopener noreferrer" onClick={() => track('cta_click', 'SaaS WA')}>
              WhatsApp par baat karein<span className="sx-btn-dot-g" />
            </a>
            <Link to="/process" className="v3-inline-link">how a project runs</Link>
          </div>
        </div>
      </section>

      <section className="sx-paper">
        <div className="sx-wrap sx-split">
          <div className="sx-label">The problem</div>
          <h2 className="sx-statement">
            Too many MVPs are <Hl>slides and throwaway code.</Hl> DualSync ships a first version on a stack you can keep:
            tenancy, auth and the one workflow that proves the product.
          </h2>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">What we build</div>
          <h2 className="sx-h2">Platforms you can <Em>sell and run.</Em></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="layers" /></span>
              <div className="v3-cell-t">Multi-tenant SaaS</div>
              <p className="v3-cell-p">Separate data per customer, admin roles, audit-friendly histories. Designed in week one so tenancy is not bolted on later.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="monitor" /></span>
              <div className="v3-cell-t">Internal tools that feel like products</div>
              <p className="v3-cell-p">Dashboards, approval desks and ops consoles your team will actually open every day.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="spark" /></span>
              <div className="v3-cell-t">AI inside the product</div>
              <p className="v3-cell-p">
                Agents and automations with a human in the loop where it matters. See{' '}
                <Link to="/ai-automations" className="v3-inline-link">AI agents and n8n</Link>.
              </p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="key" /></span>
              <div className="v3-cell-t">You own the code</div>
              <p className="v3-cell-p">Source, infrastructure accounts and data are yours. No lock-in to DualSync’s cloud.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">Tech stack</div>
          <h2 className="sx-h2">Boring reliability, <Hl>modern delivery.</Hl></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">React</div><p className="v3-cell-p">Fast admin and customer UIs.</p></div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Django or Node</div><p className="v3-cell-p">APIs chosen for the domain and team that will maintain them.</p></div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">PostgreSQL · Docker</div><p className="v3-cell-p">Schemas that keep history; deployable images you control.</p></div>
            <div className="v3-cell v3-c-6 v3-cell-white"><div className="v3-cell-t">Billing-ready foundations</div><p className="v3-cell-p">Plans and entitlements when the MVP needs paid seats — scoped in writing before build.</p></div>
            <div className="v3-cell v3-c-6 v3-cell-white"><div className="v3-cell-t">n8n hooks</div><p className="v3-cell-p">Lifecycle emails, digests and integrations without stuffing everything into the app process.</p></div>
          </div>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Products we run ourselves</div>
          <h2 className="sx-h2">Not only client work — <Em>we ship too.</Em></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-6 v3-cell-white">
              <div className="v3-cell-t">HiTasky</div>
              <p className="v3-cell-p">
                A calm React Native task manager on{' '}
                <a className="v3-inline-link" href="https://play.google.com/store/apps/details?id=com.hitasky.app" target="_blank" rel="noopener noreferrer">Google Play</a>
                . Buy once, no subscription, no cloud account. DualSync’s own product.
              </p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <div className="v3-cell-t">FilingKeeper</div>
              <p className="v3-cell-p">Statutory deadline tracking for UK accounting practices (early access). Built and operated by the same team.</p>
            </div>
          </div>
          <p className="v3-flow-note">
            Architecture notes:{' '}
            <Link to="/journal/multi-tenant-saas-architecture" className="v3-inline-link">multi-tenant SaaS</Link>
            {' · '}
            <Link to="/journal/no-code-vs-custom-development" className="v3-inline-link">no-code vs custom</Link>
            . How we ship:{' '}
            <Link to="/journal/weekly-friday-builds" className="v3-inline-link">Friday builds</Link>
            . Manufacturing:{' '}
            <Link to="/erp-software-pakistan" className="v3-inline-link">custom ERP</Link>.
          </p>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">Process</div>
          <h2 className="sx-h2">A fixed quote <Hl>before we build.</Hl></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-3 v3-cell-white"><div className="v3-cell-t">Discovery</div><p className="v3-cell-p">Week 1: users, tenancy, the one workflow that proves the product. Scope + fixed quote.</p></div>
            <div className="v3-cell v3-c-3 v3-cell-white"><div className="v3-cell-t">Architecture</div><p className="v3-cell-p">Week 2: clickable screens and a build plan.</p></div>
            <div className="v3-cell v3-c-3 v3-cell-white"><div className="v3-cell-t">Development</div><p className="v3-cell-p">From week 3: a working build every Friday.</p></div>
            <div className="v3-cell v3-c-3 v3-cell-white"><div className="v3-cell-t">Deployment</div><p className="v3-cell-p">Host on infrastructure you own; we monitor and improve if you want us to stay on.</p></div>
          </div>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Questions</div>
          <h2 className="sx-h2">Before you <Em>start a project.</Em></h2>
          <FaqList items={SAAS_FAQ} />
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <YouOwnBox note="Repo, database and cloud accounts in your name from day one." />
        </div>
      </section>

      <section className="sx-cta-sec">
        <div className="sx-ring sx-ring-l" />
        <div className="sx-ring sx-ring-r" />
        <div className="sx-cta-inner">
          <div className="sx-label sx-label-ink">SaaS · MVP · DualSync</div>
          <h2 className="sx-cta-title">What should the first users <Em>actually click?</Em></h2>
          <p className="sx-cta-p">Tell us the workflow. A founder replies within one business day.</p>
          <FounderFaces className="v3-faces-on-ink" />
          <a href={WA} className="sx-btn-ink" target="_blank" rel="noopener noreferrer" onClick={() => track('cta_click', 'SaaS CTA')}>
            WhatsApp par baat karein<span className="sx-btn-dot-g" />
          </a>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default SaasMvp;
