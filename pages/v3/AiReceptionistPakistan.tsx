import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../../components/v3/Nav';
import Footer from '../../components/v3/Footer';
import WorkflowViz from '../../components/v3/WorkflowViz';
import { VOICE_FLOW } from '../../data/workflows';
import FaqList from '../../components/v3/FaqList';
import VoiceDemo from '../../components/v3/VoiceDemo';
import Icon from '../../components/v3/Icon';
import { Em, Hl } from '../../components/v3/Type';
import { useSEO } from '../../hooks/useSEO';
import { RECEPTIONIST_FAQ, seoProps } from '../../data/seo';
import { useV3Motion } from '../../hooks/useV3Motion';
import { track } from '../../lib/analytics';
import YouOwnBox from '../../components/v3/YouOwnBox';
import FounderFaces from '../../components/v3/FounderFaces';
import UsageCostCalc from '../../components/v3/UsageCostCalc';

const NUMBER = '923107951063';
const WA = `https://wa.me/${NUMBER}?text=${encodeURIComponent('Hi DualSync, I would like to talk about a voice agent, built to order.')}`;
/** Same demo agent as /ai-voice-agent — labelled DEMO everywhere. */
const DEMO_AGENT = 'agent_85792a22d6b914d49b5b365e2f';

/**
 * /ai-receptionist-pakistan — keeps the URL for search; on-page copy is Voice AI.
 * The Smile Dental Clinic agent is a DEMO, not client work.
 */
const AiReceptionistPakistan: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  useSEO(seoProps('/ai-receptionist-pakistan'));
  useV3Motion(root);

  return (
    <div ref={root} className="sx-page">
      <section className="sx-ph">
        <Nav />
        <div className="sx-ph-ring sx-ph-ring-a" />
        <div className="sx-ph-ring sx-ph-ring-b" />
        <div className="sx-ph-inner">
          <div className="sx-ph-label">Voice AI in Pakistan</div>
          <h1 className="sx-ph-title">
            A voice agent, built to order, for clinics and <span className="sx-green">enquiry-heavy businesses.</span>
          </h1>
          <p className="sx-ph-lead">
            DualSync is a founder-led software studio in Rawalpindi, Pakistan, that builds custom voice agents for
            clinics, dental practices and other businesses that cannot miss a call. The agent answers, books and logs
            every call; anything unclear goes to a person. Message us on WhatsApp or through{' '}
            <Link to="/contact">contact</Link> — a founder replies within one business day.
          </p>
          <div className="v3-offer-cta">
            <a
              href={WA}
              className="sx-btn-ink"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('cta_click', 'Voice agent Pakistan WhatsApp')}
            >
              Chat on WhatsApp<span className="sx-btn-dot-g" />
            </a>
            <Link to="/ai-voice-agent" className="v3-inline-link">
              parent Voice AI page
            </Link>
          </div>
        </div>
      </section>

      <section className="sx-paper">
        <div className="sx-wrap sx-split">
          <div className="sx-label">In short</div>
          <h2 className="sx-statement">
            A voice agent answers every call in your hours and language, books into your calendar, and sends you a
            written summary. <Hl>No invented client roster</Hl> — try the labelled demo below.
          </h2>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Who it is for</div>
          <h2 className="sx-h2">
            Clinics and anyone who <Em>lives on the phone.</Em>
          </h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-4 v3-cell-white">
              <span className="v3-cell-ic">
                <Icon name="phone" />
              </span>
              <div className="v3-cell-t">Dental and medical clinics</div>
              <p className="v3-cell-p">Cleanings, timings, directions and bookings — only from information you approve.</p>
            </div>
            <div className="v3-cell v3-c-4 v3-cell-white">
              <span className="v3-cell-ic">
                <Icon name="person" />
              </span>
              <div className="v3-cell-t">Other enquiry-heavy teams</div>
              <p className="v3-cell-p">Real estate, salons, gyms, schools and home services that miss calls after hours.</p>
            </div>
            <div className="v3-cell v3-c-4 v3-cell-white">
              <span className="v3-cell-ic">
                <Icon name="check" />
              </span>
              <div className="v3-cell-t">Human handover</div>
              <p className="v3-cell-p">Urgent or unclear calls transfer or get flagged with a summary, so nothing is faked.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper" id="demo">
        <div className="sx-wrap">
          <div className="sx-label">Live demo</div>
          <h2 className="sx-h2">
            Demo phone agent for a dental clinic <Hl>(demo)</Hl>
          </h2>
          <p className="v3-prose">
            This is a <strong>demo</strong> for Smile Dental Clinic, a made-up clinic — not a DualSync client. Press
            start, allow your microphone and talk like a patient: book a cleaning, ask Saturday timings, or ask for a
            price. Your own voice agent would use your services, hours and rules.
          </p>
          <div className="v3-demo-grid" style={{ marginTop: 28 }}>
            <div className="v3-demo-copy">
              <p>
                DualSync builds this pattern on{' '}
                <a className="v3-inline-link" href="https://www.retellai.com" target="_blank" rel="noopener noreferrer">
                  Retell AI
                </a>{' '}
                for the voice layer, then workflows that book and log. Retell runs the call; DualSync owns the agent
                design and integrations. Schema and page copy both label this as a demo.
              </p>
              <p>
                Full product page:{' '}
                <Link to="/ai-voice-agent" className="v3-inline-link">
                  Voice AI
                </Link>
                {' · '}
                <Link to="/journal/ai-receptionist-what-to-look-for" className="v3-inline-link">
                  buyer checklist
                </Link>
                {' · '}
                <Link to="/journal/ai-voice-agent-cost-models" className="v3-inline-link">
                  cost models
                </Link>
                {' · '}
                <Link to="/journal/voice-agent-qualify-book-crm" className="v3-inline-link">
                  qualify &amp; CRM
                </Link>
              </p>
            </div>
            <VoiceDemo agentId={DEMO_AGENT} label="voice-agent-pakistan-demo" />
          </div>
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="voice-flow-h">
        <div className="sx-wrap">
          <div className="sx-label">Under the hood</div>
          <h2 className="sx-h2" id="voice-flow-h">
            One call, <Em>five stages.</Em>
          </h2>
          <WorkflowViz flow={VOICE_FLOW} bare />
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <YouOwnBox note="Retell and phone accounts stay in your name. DualSync builds the agent and booking rules." />
          <div className="v3-usage-block" id="usage-calc">
            <div className="sx-label">Usage sketch</div>
            <h3 className="v3-usage-h">
              Provider rates from <Em>your</Em> bill — we invent none.
            </h3>
            <UsageCostCalc kind="voice" />
          </div>
          <div className="sx-label">Questions</div>
          <h2 className="sx-h2">
            Before you <Em>book a call.</Em>
          </h2>
          <FaqList items={RECEPTIONIST_FAQ} />
        </div>
      </section>

      <section className="sx-cta-sec">
        <div className="sx-ring sx-ring-l" />
        <div className="sx-ring sx-ring-r" />
        <div className="sx-cta-inner">
          <div className="sx-label sx-label-ink">Voice AI · Pakistan</div>
          <h2 className="sx-cta-title">
            Never miss another <Em>enquiry call.</Em>
          </h2>
          <p className="sx-cta-p">Message us on WhatsApp. A founder replies within one business day.</p>
          <FounderFaces className="v3-faces-on-ink" />
          <a
            href={WA}
            className="sx-btn-ink"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('cta_click', 'Voice agent Pakistan CTA')}
          >
            Chat on WhatsApp<span className="sx-btn-dot-g" />
          </a>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default AiReceptionistPakistan;
