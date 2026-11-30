import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../../components/v3/Nav';
import Footer from '../../components/v3/Footer';
import FaqList from '../../components/v3/FaqList';
import Icon from '../../components/v3/Icon';
import { Em, Hl } from '../../components/v3/Type';
import { useSEO } from '../../hooks/useSEO';
import { N8N_FAQ, seoProps } from '../../data/seo';
import { useV3Motion } from '../../hooks/useV3Motion';
import { track } from '../../lib/analytics';
import YouOwnBox from '../../components/v3/YouOwnBox';
import FounderFaces from '../../components/v3/FounderFaces';

const NUMBER = '923107951063';
const WA = `https://wa.me/${NUMBER}?text=${encodeURIComponent('n8n automation ke baare mein baat karni hai')}`;

/**
 * /n8n-automation-pakistan — hire-an-n8n-expert intent for Pakistan.
 * Complements /ai-automations; does not copy-paste that page.
 */
const N8nPakistan: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  useSEO(seoProps('/n8n-automation-pakistan'));
  useV3Motion(root);

  return (
    <div ref={root} className="sx-page">
      <section className="sx-ph">
        <Nav />
        <div className="sx-ph-ring sx-ph-ring-a" />
        <div className="sx-ph-ring sx-ph-ring-b" />
        <div className="sx-ph-inner">
          <div className="sx-ph-label">n8n automation agency in Pakistan</div>
          <h1 className="sx-ph-title">Hire an n8n expert in Pakistan, <span className="sx-green">founder-led.</span></h1>
          <p className="sx-ph-lead">
            DualSync is a founder-led software studio in Rawalpindi, Pakistan, that builds self-hosted n8n workflows:
            lead routing, WhatsApp and ERP hooks, custom nodes, and a human in the loop where it matters. Message us on
            WhatsApp or through <Link to="/contact">contact</Link> — a founder replies within one business day.
          </p>
          <div className="v3-offer-cta">
            <a
              href={WA}
              className="sx-btn-ink"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('cta_click', 'n8n Pakistan WhatsApp')}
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
            We design and host <Hl>n8n on AWS or Hetzner</Hl>, wire it to WhatsApp, your CRM or ERP, and keep people in
            charge of anything that reaches a customer or moves money.
          </h2>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">What we build</div>
          <h2 className="sx-h2">Workflows that fit <Em>your stack.</Em></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="flow" /></span>
              <div className="v3-cell-t">Self-hosted n8n</div>
              <p className="v3-cell-p">Your server, your credentials. We set up, harden and document the instance so you are not locked to a vendor cloud.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="layers" /></span>
              <div className="v3-cell-t">Custom nodes and code</div>
              <p className="v3-cell-p">When a template is not enough, we write the node or Code step that talks to your API the way it actually works.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="chat" /></span>
              <div className="v3-cell-t">WhatsApp and lead routing</div>
              <p className="v3-cell-p">Score enquiries, draft replies, route hot leads to a founder, and send order updates on the official Cloud API.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="monitor" /></span>
              <div className="v3-cell-t">ERP and back-office hooks</div>
              <p className="v3-cell-p">Push approved orders, sync stock signals, or nightly digests — with approval steps before anything customer-facing goes out.</p>
            </div>
          </div>
          <p className="v3-flow-note">
            See the three live-style workflows we run on our own pipeline on{' '}
            <Link to="/ai-automations" className="v3-inline-link">AI agents and automations</Link>.
          </p>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">Problem vs solution</div>
          <h2 className="sx-h2">Templates stall; <Hl>your API is the real work.</Hl></h2>
          <p className="v3-prose">
            Buying a template is fine when the workflow is standard. Pakistani distributors, clinics and SaaS teams usually
            need WhatsApp Cloud API hooks, ERP webhooks, approval steps and self-hosted credentials. DualSync designs those
            paths in n8n so you are not stuck re-entering data between apps.
          </p>
          <p className="v3-prose">
            We are not claiming an official n8n Expert Partner badge. We are a Rawalpindi studio that self-hosts n8n,
            writes custom nodes when templates stop, and keeps a human in the loop for customer-facing messages. Compare
            with our live pipeline demos on the{' '}
            <Link to="/ai-automations" className="v3-inline-link">AI agents page</Link>.
          </p>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Tech stack</div>
          <h2 className="sx-h2">n8n plus the systems it <Em>must talk to.</Em></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Self-hosted n8n</div><p className="v3-cell-p">AWS or Hetzner, your credentials, documented backups.</p></div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Claude / LLM steps</div><p className="v3-cell-p">Drafting and scoring inside workflows, with approval before send.</p></div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">WhatsApp · ERP · CRM</div><p className="v3-cell-p">Official Cloud API, custom ERP hooks, webhooks you can read in the run log.</p></div>
          </div>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">How we work</div>
          <h2 className="sx-h2">One workflow first, <Hl>then the next.</Hl></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-4 v3-cell-white">
              <div className="v3-cell-t">Week 1</div>
              <p className="v3-cell-p">Map the job that wastes the most hours. Written scope and a fixed quote.</p>
            </div>
            <div className="v3-cell v3-c-4 v3-cell-white">
              <div className="v3-cell-t">Build</div>
              <p className="v3-cell-p">Ship a working workflow you can try, with logs and a clear handoff to a person.</p>
            </div>
            <div className="v3-cell v3-c-4 v3-cell-white">
              <div className="v3-cell-t">Run</div>
              <p className="v3-cell-p">Monitor, small changes, then automate the next repeated task.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Questions</div>
          <h2 className="sx-h2">Before you <Em>hire an n8n expert.</Em></h2>
          <FaqList items={N8N_FAQ} />
          <p className="v3-flow-note">
            Related reading:{' '}
            <Link to="/journal/ai-agent-human-in-the-loop" className="v3-inline-link">when an agent should ask a human</Link>
            {' · '}
            <Link to="/journal/whatsapp-cloud-api-order-updates" className="v3-inline-link">WhatsApp Cloud API order updates</Link>.
          </p>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <YouOwnBox note="Self-hosted n8n on your AWS or Hetzner. Workflows and credentials stay yours." />
        </div>
      </section>

      <section className="sx-cta-sec">
        <div className="sx-ring sx-ring-l" />
        <div className="sx-ring sx-ring-r" />
        <div className="sx-cta-inner">
          <div className="sx-label sx-label-ink">n8n · Pakistan</div>
          <h2 className="sx-cta-title">Which job should <Em>run itself first?</Em></h2>
          <p className="sx-cta-p">Tell us the task your team repeats every day. A founder replies within one business day.</p>
          <FounderFaces className="v3-faces-on-ink" />
          <a href={WA} className="sx-btn-ink" target="_blank" rel="noopener noreferrer" onClick={() => track('cta_click', 'n8n Pakistan CTA')}>
            WhatsApp par baat karein<span className="sx-btn-dot-g" />
          </a>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default N8nPakistan;
