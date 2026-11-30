import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../../components/v3/Nav';
import Footer from '../../components/v3/Footer';
import FaqList from '../../components/v3/FaqList';
import { Em, Hl } from '../../components/v3/Type';
import { useSEO } from '../../hooks/useSEO';
import { seoProps } from '../../data/seo';
import { useV3Motion } from '../../hooks/useV3Motion';
import { offerFor, WA_NUMBER, type Offer } from '../../data/offers';
import { track } from '../../lib/analytics';
import LiveChat from '../../components/v3/LiveChat';
import VoiceDemo from '../../components/v3/VoiceDemo';

/**
 * Landing page for one productised offer. Content and prices come from
 * data/offers.ts so a price change is a one-line edit.
 */
const OfferPage: React.FC<{ path: string }> = ({ path }) => {
  const o = offerFor(path) as Offer;
  const root = useRef<HTMLDivElement>(null);
  useSEO(seoProps(path));
  useV3Motion(root);
  const wa = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(o.waText)}`;

  return (
    <div ref={root} className="sx-page">
      <section className="sx-ph">
        <Nav />
        <div className="sx-ph-ring sx-ph-ring-a" />
        <div className="sx-ph-ring sx-ph-ring-b" />
        <div className="sx-ph-inner">
          <div className="sx-ph-label">{o.eyebrow}</div>
          <h1 className="sx-ph-title">{o.title} <span className="sx-green">{o.titleEm}</span></h1>
          <p className="sx-ph-lead">{o.lead}</p>
          <div className="v3-offer-cta">
            <a href={wa} className="sx-btn-ink" target="_blank" rel="noopener noreferrer" onClick={() => track('cta_click', `Offer WhatsApp: ${o.slug}`)}>
              Message us on WhatsApp<span className="sx-btn-dot-g" />
            </a>
            <Link to="/contact" className="v3-inline-link">or send us a short note</Link>
          </div>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">What it does</div>
          <h2 className="sx-h2">The {o.name.toLowerCase()}, <Hl>in plain terms.</Hl></h2>
          <div className="v3-bento">
            {o.does.map((d, i) => (
              <div key={d.t} className={`v3-cell ${i < 3 ? 'v3-c-4' : 'v3-c-6'} v3-cell-white`}>
                <div className="v3-cell-t">{d.t}</div>
                <p className="v3-cell-p">{d.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {o.voiceDemo && (
        <section className="v3-sec v3-sec-paper" id="demo">
          <div className="sx-wrap">
            <div className="sx-label">Live demo</div>
            <h2 className="sx-h2">{o.voiceDemo.title}, <Em>right here.</Em></h2>
            <div className="v3-demo-grid">
              <div className="v3-demo-copy">
                {o.voiceDemo.p.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
              <VoiceDemo agentId={o.voiceDemo.agentId} label={o.slug} />
            </div>
          </div>
        </section>
      )}

      {o.chatDemo && (
        <section className="v3-sec v3-sec-paper" id="demo">
          <div className="sx-wrap">
            <div className="sx-label">Live demo</div>
            <h2 className="sx-h2">{o.chatDemo.title}, <Em>right here.</Em></h2>
            <div className="v3-demo-grid">
              <div className="v3-demo-copy">
                {o.chatDemo.p.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
              <LiveChat persona="shop" label={o.slug} intro={o.chatDemo.intro} starters={o.chatDemo.starters} />
            </div>
          </div>
        </section>
      )}

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Who it is for</div>
          <h2 className="sx-h2">Built for businesses that <Em>live on enquiries.</Em></h2>
          <ul className="v3-offer-who">
            {o.forWho.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="v3-sec" id="pricing">
        <div className="sx-wrap">
          <div className="sx-label">Pricing</div>
          <h2 className="sx-h2">A fixed quote, <Hl>before we start.</Hl></h2>
          <div className="v3-offer-price">
            <div className="v3-offer-price-box">
              <div className="v3-offer-price-k">One-time setup</div>
              <p>We build, connect and test it with you. The cost depends on what it has to connect to.</p>
            </div>
            <div className="v3-offer-price-box v3-offer-price-main">
              <div className="v3-offer-price-k">Monthly</div>
              <p>Includes {o.included}. {o.overage}</p>
            </div>
          </div>
          <p className="v3-flow-note">Not included: {o.extras.join('. ')}. No contract: cancel the monthly plan any time.</p>
          <a href={wa} className="sx-btn-ink" target="_blank" rel="noopener noreferrer" onClick={() => track('cta_click', `Offer quote: ${o.slug}`)}>
            Get a quote on WhatsApp<span className="sx-btn-dot-g" />
          </a>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">How it starts</div>
          <h2 className="sx-h2">Live in about <Em>a week.</Em></h2>
          <div className="v3-bento">
            {o.steps.map((s) => (
              <div key={s.t} className="v3-cell v3-c-4 v3-cell-white">
                <div className="v3-cell-t">{s.t}</div>
                <p className="v3-cell-p">{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Questions</div>
          <h2 className="sx-h2">Before you <Em>message us.</Em></h2>
          <FaqList items={o.faq} />
          {path === '/whatsapp-automation' && (
            <p className="v3-flow-note">
              Need the official Cloud API for order updates? See{' '}
              <Link to="/whatsapp-business-api-pakistan" className="v3-inline-link">WhatsApp Business API in Pakistan</Link>.
            </p>
          )}
          {path === '/ai-voice-agent' && (
            <p className="v3-flow-note">
              Looking specifically for clinic receptionists? See{' '}
              <Link to="/ai-receptionist-pakistan" className="v3-inline-link">AI receptionist in Pakistan</Link>
              {' '}(dental demo labelled demo).
            </p>
          )}
        </div>
      </section>

      <section className="sx-cta-sec">
        <div className="sx-ring sx-ring-l" />
        <div className="sx-ring sx-ring-r" />
        <div className="sx-cta-inner">
          <div className="sx-label sx-label-ink">{o.name}</div>
          <h2 className="sx-cta-title">Want to see it <Em>working first?</Em></h2>
          <p className="sx-cta-p">Message us on WhatsApp and we will show you a live demo. A founder replies within one business day.</p>
          <a href={wa} className="sx-btn-ink" target="_blank" rel="noopener noreferrer" onClick={() => track('cta_click', `Offer WhatsApp bottom: ${o.slug}`)}>
            Message us on WhatsApp<span className="sx-btn-dot-g" />
          </a>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default OfferPage;
