import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../../components/v3/Nav';
import Footer from '../../components/v3/Footer';
import LiveDemos from '../../components/v3/LiveDemos';
import Icon from '../../components/v3/Icon';
import { Em, Hl } from '../../components/v3/Type';
import { useSEO } from '../../hooks/useSEO';
import { seoProps } from '../../data/seo';
import { useV3Motion } from '../../hooks/useV3Motion';

/**
 * /ai-automations: AI agents and n8n workflows. The three flows shown are
 * the real workflows DualSync built for its own lead pipeline
 * (n8n-local/workflows in the DualSync workspace). Keep them in step.
 */
const OPENING =
  'DualSync is a founder-led software studio in Rawalpindi, Pakistan, that builds AI agents and n8n automations for lead triage, WhatsApp updates and back-office work — with a human in the loop where it matters. See live demos below, or message us on WhatsApp or through /contact; a founder replies within one business day.';

type FlowStep = { k: string; t: string; ai?: boolean };
const FLOWS: { name: string; what: string; steps: FlowStep[] }[] = [
  {
    name: 'Lead qualification',
    what: 'Every enquiry is scored the moment it arrives, a reply is drafted, and a founder gets one email with everything needed to answer.',
    steps: [
      { k: 'Trigger', t: 'New enquiry' },
      { k: 'Rules', t: 'Score 0–100' },
      { k: 'AI', t: 'Draft a reply', ai: true },
      { k: 'Email', t: 'Founder alert' },
      { k: 'Pipeline', t: 'Lead saved' },
    ],
  },
  {
    name: 'Daily follow-up digest',
    what: 'Every morning the pipeline is checked for follow-ups that are due, new leads nobody answered and proposals waiting, and sent as one short list.',
    steps: [
      { k: 'Schedule', t: '9:00, Mon–Sat' },
      { k: 'API', t: 'Load pipeline' },
      { k: 'Code', t: 'Due & overdue' },
      { k: 'Check', t: 'Anything to do?' },
      { k: 'Email', t: 'Morning digest' },
    ],
  },
  {
    name: 'Website AI assistant',
    what: 'A chat agent that answers questions about our work, asks the right follow-up questions and hands a qualified lead to a founder.',
    steps: [
      { k: 'Chat', t: 'Visitor asks' },
      { k: 'AI agent', t: 'Answers, qualifies', ai: true },
      { k: 'Memory', t: 'Keeps context' },
      { k: 'Tool', t: 'save_lead' },
      { k: 'Pipeline', t: 'Founder follows up' },
    ],
  },
];

const Flow: React.FC<{ steps: FlowStep[] }> = ({ steps }) => (
  <ol className="v3-flow" aria-label="Workflow steps">
    {steps.map((s, i) => (
      <li key={s.t} className={`v3-flow-node${s.ai ? ' v3-flow-ai' : ''}`} style={{ '--i': i } as React.CSSProperties}>
        <span className="v3-flow-k">{s.k}</span>
        <span className="v3-flow-t">{s.t}</span>
      </li>
    ))}
  </ol>
);

const Automations: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  useSEO(seoProps('/ai-automations'));
  useV3Motion(root);

  return (
    <div ref={root} className="sx-page">
      <section className="sx-ph">
        <Nav />
        <div className="sx-ph-ring sx-ph-ring-a" />
        <div className="sx-ph-ring sx-ph-ring-b" />
        <div className="sx-ph-inner">
          <div className="sx-ph-label">AI agents and n8n automation</div>
          <h1 className="sx-ph-title">The busywork runs itself. <span className="sx-green">People stay in charge.</span></h1>
          <p className="sx-ph-lead">{OPENING}</p>
          <p className="sx-ph-lead" style={{ marginTop: 12 }}>
            Here are the three we built for our own sales pipeline. For a deeper n8n page, see{' '}
            <Link to="/n8n-automation-pakistan" className="v3-inline-link">n8n automation in Pakistan</Link>.
          </p>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Try it live</div>
          <h2 className="sx-h2">Call it, chat with it, <Hl>then judge.</Hl></h2>
          <LiveDemos skip="/ai-automations" />
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Built for our own pipeline</div>
          <h2 className="sx-h2">Three workflows, <Hl>end to end.</Hl></h2>
          <div className="v3-flows">
            {FLOWS.map((f, i) => (
              <article key={f.name} className="v3-flow-card">
                <div className="v3-flow-head">
                  <span className="v3-flow-num">0{i + 1}</span>
                  <h3 className="v3-flow-name">{f.name}</h3>
                </div>
                <p className="v3-flow-what">{f.what}</p>
                <Flow steps={f.steps} />
              </article>
            ))}
          </div>
          <p className="v3-flow-note">
            Built in n8n with Claude as the AI model. Green steps use AI; everything else is plain, testable logic.
          </p>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">What we automate for businesses</div>
          <h2 className="sx-h2">Start with the job <Em>everyone hates.</Em></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-4 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="chat" /></span>
              <div className="v3-cell-t">WhatsApp order updates</div>
              <p className="v3-cell-p">Order confirmed, dispatched, delivered: sent on the official WhatsApp Cloud API.</p>
              <Link to="/journal/whatsapp-cloud-api-order-updates" className="v3-inline-link">How we build it</Link>
            </div>
            <div className="v3-cell v3-c-4 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="phone" /></span>
              <div className="v3-cell-t">AI phone receptionist</div>
              <p className="v3-cell-p">Answers every call, books the appointment and writes it back to your system.</p>
              <Link to="/journal/ai-receptionist-retell-n8n" className="v3-inline-link">How we build it</Link>
            </div>
            <div className="v3-cell v3-c-4 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="spark" /></span>
              <div className="v3-cell-t">Lead and support triage</div>
              <p className="v3-cell-p">Incoming messages sorted, scored and routed to the right person with a drafted reply.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="layers" /></span>
              <div className="v3-cell-t">Reports that arrive by themselves</div>
              <p className="v3-cell-p">Daily sales, stock and recovery summaries pulled from your ERP and sent before the morning meeting.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="flow" /></span>
              <div className="v3-cell-t">Data entry between systems</div>
              <p className="v3-cell-p">Orders, invoices and form entries copied between apps, checked, and never typed twice.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">How we build them</div>
          <h2 className="sx-h2">Four rules for <Em>automation you can trust.</Em></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="person" /></span>
              <div className="v3-cell-t">A person approves what goes out</div>
              <p className="v3-cell-p">Agents draft; people send. Anything that reaches a customer, or moves money, waits for a human.</p>
              <Link to="/journal/ai-agent-human-in-the-loop" className="v3-inline-link">Why we work this way</Link>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="check" /></span>
              <div className="v3-cell-t">Every run is logged</div>
              <p className="v3-cell-p">You can see what ran, what it decided and why, and re-run it when something was wrong.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="key" /></span>
              <div className="v3-cell-t">Your accounts, your data</div>
              <p className="v3-cell-p">Workflows run on your server or your n8n account, with your API keys. Nothing is locked to us.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="clock" /></span>
              <div className="v3-cell-t">One workflow first</div>
              <p className="v3-cell-p">We start with the single job that wastes the most hours, prove it works, then automate the next.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sx-cta-sec">
        <div className="sx-ring sx-ring-l" />
        <div className="sx-ring sx-ring-r" />
        <div className="sx-cta-inner">
          <div className="sx-label sx-label-ink">n8n · Claude · WhatsApp Cloud API</div>
          <h2 className="sx-cta-title">Which job should <Em>run itself first?</Em></h2>
          <p className="sx-cta-p">Tell us the task your team repeats every day. A founder replies within one business day.</p>
          <Link to="/contact" className="sx-btn-ink">Start a project<span className="sx-btn-dot-g" /></Link>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Automations;
