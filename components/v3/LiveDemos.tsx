import React from 'react';
import { Link } from 'react-router-dom';

/**
 * "Try it live" cards for the AI services. Shown on Home, Work and the AI
 * agents page, so the demos are one click away from anywhere, not only from
 * the footer. Links go to the pages that hold the actual live demos.
 */
const DEMOS: { to: string; tag: string; title: string; p: string; cta: string }[] = [
  {
    to: '/ai-voice-agent#demo',
    tag: 'Live call',
    title: 'Voice AI, built to order',
    p: 'A demo phone agent you can call from your browser. It answers, books and refuses to guess a price. Labelled Demo.',
    cta: 'Start a demo call'
  },
  {
    to: '/whatsapp-automation#demo',
    tag: 'Live chat',
    title: 'WhatsApp and website assistant',
    p: 'Chat with a demo shop assistant in English. It takes orders and passes leads on.',
    cta: 'Chat with the demo',
  },
  {
    to: '/ai-automations',
    tag: 'Workflows',
    title: 'AI agents and n8n automation',
    p: 'The three workflows that run our own sales pipeline, with the steps shown end to end.',
    cta: 'See the workflows',
  },
];

/** `skip` hides the card that points at the page it is shown on. */
const LiveDemos: React.FC<{ skip?: string; className?: string }> = ({ skip, className }) => {
  const items = DEMOS.filter((d) => d.to !== skip);
  return (
  <div className={`v3-live${className ? ` ${className}` : ''}`}>
    <div className={`v3-live-grid${items.length === 2 ? ' v3-live-two' : ''}`}>
      {items.map((d) => (
        <Link key={d.to} to={d.to} className="v3-live-card">
          <span className="v3-live-tag"><span className="v3-live-dot" aria-hidden="true" />{d.tag}</span>
          <span className="v3-live-title">{d.title}</span>
          <span className="v3-live-p">{d.p}</span>
          <span className="v3-live-cta">{d.cta} <span aria-hidden="true">→</span></span>
        </Link>
      ))}
    </div>
  </div>
  );
};

export default LiveDemos;
