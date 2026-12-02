import React, { Suspense, lazy, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { MC } from '../bits/Micro';

const MagicBento = lazy(() => import('../MagicBento'));
const ReflectiveCard = lazy(() => import('../ReflectiveCard'));
const Lanyard = lazy(() => import('../Lanyard'));
const FluidGlass = lazy(() => import('../FluidGlass'));

/**
 * Client-only, wide screens, motion allowed, and only once the block is near
 * the viewport (these are WebGL). Everyone else gets the fallback.
 */
const Near: React.FC<{ className: string; fallback?: ReactNode; children: ReactNode }> = ({ className, fallback = null, children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(min-width: 861px) and (prefers-reduced-motion: no-preference)').matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setOn(true);
        io.disconnect();
      },
      { rootMargin: '500px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref}>
      {on ? (
        <Suspense fallback={fallback}>
          <div className={className}>{children}</div>
        </Suspense>
      ) : (
        fallback
      )}
    </div>
  );
};

/** The four automation rules as a spotlight bento. */
export const RulesBento: React.FC<{ fallback: ReactNode }> = ({ fallback }) => (
  <Near className="v3-magic" fallback={fallback}>
    <MagicBento
      columns={2}
      rowHeight={220}
      theme="dark"
      glowColor={MC.signal}
      textAutoHide={false}
      items={[
        {
          title: 'A person approves what goes out',
          description: 'Agents draft; people send. Anything that reaches a customer, or moves money, waits for a human.',
          content: (
            <div className="v3-magic-body">
              <h3>A person approves what goes out</h3>
              <p>Agents draft; people send. Anything that reaches a customer, or moves money, waits for a human.</p>
              <p>
                <Link to="/journal/ai-agent-human-in-the-loop">Why we work this way</Link>
                {' · '}
                <Link to="/journal/ai-agents-for-customer-support">What stays human in support</Link>
              </p>
            </div>
          ),
        },
        { title: 'Every run is logged', description: 'You can see what ran, what it decided and why, and re-run it when something was wrong.' },
        { title: 'Your accounts, your data', description: 'Workflows run on your server or your n8n account, with your API keys. Nothing is locked to us.' },
        { title: 'One workflow first', description: 'We start with the single job that wastes the most hours, prove it works, then automate the next.' },
      ]}
    />
  </Near>
);

/** A metal ID card for the person who answers the contact form. No camera. */
export const FounderId: React.FC = () => (
  <Near className="v3-idcard">
    <ReflectiveCard
      name="Muhammad Haseeb"
      role="Founder & CEO"
      badge="DualSync"
      status="Replies within one business day"
      statusColor={MC.signal}
      idLabel="Studio"
      idValue="Rawalpindi, PK"
      webcam={false}
      tint={MC.signal}
      grayscale={1}
      width={320}
      height={460}
      radius={18}
    />
  </Near>
);

const badge = (): string => {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 900;
  const x = c.getContext('2d');
  if (!x) return '';
  x.fillStyle = MC.forest;
  x.fillRect(0, 0, c.width, c.height);
  x.fillStyle = MC.paper;
  x.font = '600 96px "Inter Tight", sans-serif';
  x.fillText('DualSync', 56, 170);
  x.fillStyle = MC.signal;
  x.fillRect(56, 214, 120, 10);
  x.fillStyle = MC.paper;
  x.font = '500 64px "Inter Tight", sans-serif';
  x.fillText('Your name', 56, 700);
  x.fillText('could go here.', 56, 776);
  x.font = '400 34px "Inter Tight", sans-serif';
  x.fillStyle = '#a9b5ad';
  x.fillText('Remote · Rawalpindi, Pakistan', 56, 848);
  return c.toDataURL('image/png');
};

const BadgeScene: React.FC = () => {
  const [front] = useState(badge);
  return <Lanyard frontImage={front} backImage={front} cardColor={MC.forest} strapColor={MC.forest} size={0.62} />;
};

export const CareersLanyard: React.FC = () => (
  <Near className="v3-lanyard">
    <BadgeScene />
  </Near>
);

/** A glass shape you can move across the line. */
export const GlassBand: React.FC = () => (
  <Near className="v3-glassband">
    <FluidGlass
      text="Built in sync."
      textColor={MC.paper}
      background={MC.forest}
      fontFamily='"Inter Tight", sans-serif'
      fontWeight={600}
      shape="torus"
      size={240}
      color={MC.signal}
      tint={0.08}
    />
  </Near>
);
