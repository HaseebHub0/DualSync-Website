import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../../components/v3/Nav';
import Footer from '../../components/v3/Footer';
import FaqList from '../../components/v3/FaqList';
import Icon from '../../components/v3/Icon';
import { Em, Hl } from '../../components/v3/Type';
import { useSEO } from '../../hooks/useSEO';
import { seoProps } from '../../data/seo';
import { MOBILE_FAQ } from '../../data/serviceFaqs';
import { CLIENT } from '../../data/siteFlags';
import { useV3Motion } from '../../hooks/useV3Motion';
import { track } from '../../lib/analytics';
import YouOwnBox from '../../components/v3/YouOwnBox';
import FounderFaces from '../../components/v3/FounderFaces';
import { AppDecay } from '../../components/v3/Showcase3';

const NUMBER = '923107951063';
const WA = `https://wa.me/${NUMBER}?text=${encodeURIComponent('Hi DualSync, I would like to talk about mobile app development.')}`;

/** /mobile-app-development-pakistan — offline-first and field apps for Pakistan + remote clients. */
const MobileAppPakistan: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  useSEO(seoProps('/mobile-app-development-pakistan'));
  useV3Motion(root);

  return (
    <div ref={root} className="sx-page">
      <section className="sx-ph">
        <Nav />
        <div className="sx-ph-ring sx-ph-ring-a" />
        <div className="sx-ph-ring sx-ph-ring-b" />
        <div className="sx-ph-inner">
          <div className="sx-ph-label">Mobile app development in Pakistan</div>
          <h1 className="sx-ph-title">Offline-first mobile apps for field teams in <span className="sx-green">Pakistan and beyond.</span></h1>
          <p className="sx-ph-lead">
            DualSync is a founder-led software studio in Rawalpindi that builds React Native and Flutter apps for
            distributors, manufacturers and product teams. Orders and visits are saved on the phone first, then sync
            when signal returns. Message us on WhatsApp or through <Link to="/contact">contact</Link> — a founder
            replies within one business day.
          </p>
          <div className="v3-offer-cta">
            <a href={WA} className="sx-btn-ink" target="_blank" rel="noopener noreferrer" onClick={() => track('cta_click', 'Mobile WA')}>
              Chat on WhatsApp<span className="sx-btn-dot-g" />
            </a>
            <Link to="/order-booker-app" className="v3-inline-link">see the order booker app</Link>
          </div>
        </div>
      </section>

      <section className="sx-paper">
        <div className="sx-wrap sx-split">
          <div className="sx-label">The problem</div>
          <h2 className="sx-statement">
            Field staff work where the network <Hl>comes and goes.</Hl> An app that needs signal to save an order fails
            exactly where it is used. DualSync builds the phone as the first place a record lives.
          </h2>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">What we build</div>
          <h2 className="sx-h2">Field apps, product apps, <Em>one engineering bar.</Em></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="phone" /></span>
              <div className="v3-cell-t">Order booker and field sales apps</div>
              <p className="v3-cell-p">
                Routes, GPS check-in, offline orders and an office check before dispatch. See the{' '}
                <Link to="/order-booker-app" className="v3-inline-link">order booker app</Link> page for the full product shape.
              </p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="monitor" /></span>
              <div className="v3-cell-t">Apps wired to your ERP</div>
              <p className="v3-cell-p">
                The same core as a custom ERP web admin, so field and office never argue about which record is right.
                Pair with <Link to="/erp-software-pakistan" className="v3-inline-link">custom ERP in Pakistan</Link>.
              </p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="layers" /></span>
              <div className="v3-cell-t">Consumer and utility apps</div>
              <p className="v3-cell-p">
                Store-ready React Native builds. Our own HiTasky app is live on Google Play as a product we ship and maintain.
              </p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="check" /></span>
              <div className="v3-cell-t">Exactly-once sync</div>
              <p className="v3-cell-p">
                Client-generated IDs and server unique indexes so retries never duplicate an order. Engineering notes:{' '}
                <Link to="/journal/offline-first-field-app-no-signal" className="v3-inline-link">{CLIENT.offlineJournalLink}</Link>
                . Framework choice:{' '}
                <Link to="/journal/flutter-vs-react-native-field-apps" className="v3-inline-link">Flutter vs React Native for field apps</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">Tech stack</div>
          <h2 className="sx-h2">Tools we actually <Hl>ship with.</Hl></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">React Native</div><p className="v3-cell-p">Android-first field apps with shared TypeScript logic.</p></div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Flutter</div><p className="v3-cell-p">When a cross-platform Flutter stack fits the product better.</p></div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Node · PostgreSQL</div><p className="v3-cell-p">APIs and schemas that keep history, not overwrite it.</p></div>
            <div className="v3-cell v3-c-6 v3-cell-white"><div className="v3-cell-t">Offline outbox</div><p className="v3-cell-p">Local write-first queues, idempotent uploads, clear “not synced yet” UI.</p></div>
            <div className="v3-cell v3-c-6 v3-cell-white"><div className="v3-cell-t">Play Store delivery</div><p className="v3-cell-p">Signing, listing and updates when the product needs a public store presence.</p></div>
          </div>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Proof</div>
          <h2 className="sx-h2">In production and <Em>on the store.</Em></h2>
          <AppDecay />
          <div className="v3-bento">
            <div className="v3-cell v3-c-6 v3-cell-white">
              <div className="v3-cell-t">{CLIENT.salesLabel} field app</div>
              <p className="v3-cell-p">
                Android order app for order bookers and salesmen at {CLIENT.legalInMultan}: offline orders, routes,
                targets and a KPO desk. Case study:{' '}
                <Link to="/pafood-case-study" className="v3-inline-link">{CLIENT.proofLink}</Link>.
              </p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <div className="v3-cell-t">HiTasky</div>
              <p className="v3-cell-p">
                Our own React Native task manager on Google Play — buy once, no account required. Proof we ship store apps, not only private APKs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">Process</div>
          <h2 className="sx-h2">Discovery → architecture → build → <Hl>run.</Hl></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-3 v3-cell-white"><div className="v3-cell-t">Week 1</div><p className="v3-cell-p">Map field work, offline rules and integrations. Written scope and fixed quote.</p></div>
            <div className="v3-cell v3-c-3 v3-cell-white"><div className="v3-cell-t">Week 2</div><p className="v3-cell-p">Clickable screens and sync design you can review before code hardens.</p></div>
            <div className="v3-cell v3-c-3 v3-cell-white"><div className="v3-cell-t">From week 3</div><p className="v3-cell-p">Working build every Friday. <Link to="/process" className="v3-inline-link">Full process</Link>.</p></div>
            <div className="v3-cell v3-c-3 v3-cell-white"><div className="v3-cell-t">After launch</div><p className="v3-cell-p">Store updates, monitoring and improvements. You own the code.</p></div>
          </div>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Questions</div>
          <h2 className="sx-h2">Before you <Em>message us.</Em></h2>
          <FaqList items={MOBILE_FAQ} />
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <YouOwnBox />
        </div>
      </section>

      <section className="sx-cta-sec">
        <div className="sx-ring sx-ring-l" />
        <div className="sx-ring sx-ring-r" />
        <div className="sx-cta-inner">
          <div className="sx-label sx-label-ink">Mobile · Rawalpindi · worldwide</div>
          <h2 className="sx-cta-title">Tell us where your team <Em>loses signal.</Em></h2>
          <p className="sx-cta-p">A founder replies within one business day.</p>
          <FounderFaces className="v3-faces-on-ink" />
          <a href={WA} className="sx-btn-ink" target="_blank" rel="noopener noreferrer" onClick={() => track('cta_click', 'Mobile CTA')}>
            Chat on WhatsApp<span className="sx-btn-dot-g" />
          </a>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default MobileAppPakistan;
