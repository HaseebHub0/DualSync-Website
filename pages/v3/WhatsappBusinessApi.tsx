import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../../components/v3/Nav';
import Footer from '../../components/v3/Footer';
import FaqList from '../../components/v3/FaqList';
import Icon from '../../components/v3/Icon';
import { Em, Hl } from '../../components/v3/Type';
import { useSEO } from '../../hooks/useSEO';
import { WA_API_FAQ, seoProps } from '../../data/seo';
import { useV3Motion } from '../../hooks/useV3Motion';
import { track } from '../../lib/analytics';
import YouOwnBox from '../../components/v3/YouOwnBox';
import FounderFaces from '../../components/v3/FounderFaces';
import UsageCostCalc from '../../components/v3/UsageCostCalc';

const NUMBER = '923107951063';
const WA = `https://wa.me/${NUMBER}?text=${encodeURIComponent('WhatsApp Business API ke baare mein baat karni hai')}`;

/**
 * /whatsapp-business-api-pakistan — answers “how do I get WhatsApp Business API
 * in Pakistan?” without inventing Meta rates. DualSync implements templates,
 * webhooks and order updates; Meta’s per-message pricing applies.
 */
const WhatsappBusinessApi: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  useSEO(seoProps('/whatsapp-business-api-pakistan'));
  useV3Motion(root);

  return (
    <div ref={root} className="sx-page">
      <section className="sx-ph">
        <Nav />
        <div className="sx-ph-ring sx-ph-ring-a" />
        <div className="sx-ph-ring sx-ph-ring-b" />
        <div className="sx-ph-inner">
          <div className="sx-ph-label">WhatsApp Business API in Pakistan</div>
          <h1 className="sx-ph-title">Official WhatsApp Business API, <span className="sx-green">implemented for your orders.</span></h1>
          <p className="sx-ph-lead">
            DualSync is a founder-led software studio in Rawalpindi, Pakistan, that implements Meta’s official WhatsApp
            Cloud API for order updates, templates and webhooks. We do not sell unofficial bridges that risk your
            number. Message us on WhatsApp or through <Link to="/contact">contact</Link> — a founder replies within one
            business day.
          </p>
          <div className="v3-offer-cta">
            <a
              href={WA}
              className="sx-btn-ink"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('cta_click', 'WhatsApp Business API WhatsApp')}
            >
              WhatsApp par baat karein<span className="sx-btn-dot-g" />
            </a>
            <Link to="/contact" className="v3-inline-link">or send us a short note</Link>
          </div>
        </div>
      </section>

      <section className="sx-paper">
        <div className="sx-wrap sx-split">
          <div className="sx-label">In short</div>
          <h2 className="sx-statement">
            The <Hl>Cloud API</Hl> is Meta’s supported route for businesses. DualSync wires templates, webhooks and
            order updates into your systems. Meta’s own per-message charges apply — we do not invent rates.
          </h2>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Cloud API vs unofficial tools</div>
          <h2 className="sx-h2">Use the official path, <Em>keep the number safe.</Em></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="check" /></span>
              <div className="v3-cell-t">Official Cloud API</div>
              <p className="v3-cell-p">
                Meta’s Business Platform API: approved templates for business-initiated messages, free-form replies
                inside the customer care window, and delivery webhooks you can log. Stable and supported.
              </p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="key" /></span>
              <div className="v3-cell-t">Unofficial bridges</div>
              <p className="v3-cell-p">
                Tools that automate a normal WhatsApp account break Meta’s terms and can get the number banned with no
                warning. DualSync does not implement those.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">What DualSync builds</div>
          <h2 className="sx-h2">Implementation, <Hl>not a fake BSP claim.</Hl></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-4 v3-cell-white">
              <div className="v3-cell-t">Message templates</div>
              <p className="v3-cell-p">Draft and submit templates for order confirmed, dispatched and delivered — in the languages your customers use.</p>
            </div>
            <div className="v3-cell v3-c-4 v3-cell-white">
              <div className="v3-cell-t">Webhooks</div>
              <p className="v3-cell-p">Receive delivery and read statuses, and write them back to your order or CRM records.</p>
            </div>
            <div className="v3-cell v3-c-4 v3-cell-white">
              <div className="v3-cell-t">Order updates</div>
              <p className="v3-cell-p">
                Trigger messages from your ERP or n8n when status changes. See also{' '}
                <Link to="/journal/whatsapp-cloud-api-order-updates" className="v3-inline-link">our Cloud API journal note</Link>.
              </p>
            </div>
          </div>
          <p className="v3-flow-note">
            Want a chat assistant on the same number? See the{' '}
            <Link to="/whatsapp-automation" className="v3-inline-link">WhatsApp AI assistant</Link>.
          </p>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Pricing</div>
          <h2 className="sx-h2">Meta’s rates, <Em>plus our build fee.</Em></h2>
          <p className="v3-prose">
            Meta charges per conversation category for business-initiated messages. Those rates change and are published
            by Meta — DualSync does not invent or republish figures. Check the official{' '}
            <a
              className="v3-inline-link"
              href="https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Business Platform pricing docs
            </a>
            {' '}or our plain-language note on{' '}
            <Link to="/journal/whatsapp-business-api-pricing" className="v3-inline-link">WhatsApp Business API pricing</Link>
            . Our fee is a fixed quote after a short call for setup, templates, webhooks and integration — separate from
            Meta’s usage.
          </p>
          <YouOwnBox note="Meta Business and WhatsApp accounts stay in your name. DualSync builds templates, webhooks and hooks." />
          <div className="v3-usage-block" id="usage-calc">
            <div className="sx-label">Usage sketch</div>
            <h3 className="v3-usage-h">Meta rates from <Em>their</Em> docs — you type them in.</h3>
            <UsageCostCalc kind="whatsapp" />
          </div>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">Questions</div>
          <h2 className="sx-h2">Before you <Em>message us.</Em></h2>
          <FaqList items={WA_API_FAQ} />
        </div>
      </section>

      <section className="sx-cta-sec">
        <div className="sx-ring sx-ring-l" />
        <div className="sx-ring sx-ring-r" />
        <div className="sx-cta-inner">
          <div className="sx-label sx-label-ink">WhatsApp Business API</div>
          <h2 className="sx-cta-title">Ready for official <Em>order updates?</Em></h2>
          <p className="sx-cta-p">Tell us how orders reach customers today. A founder replies within one business day.</p>
          <FounderFaces className="v3-faces-on-ink" />
          <a href={WA} className="sx-btn-ink" target="_blank" rel="noopener noreferrer" onClick={() => track('cta_click', 'WhatsApp Business API CTA')}>
            WhatsApp par baat karein<span className="sx-btn-dot-g" />
          </a>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default WhatsappBusinessApi;
