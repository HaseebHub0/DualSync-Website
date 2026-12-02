import React, { Suspense, lazy, useEffect, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { AiBrain01Icon, CallIcon, Database01Icon, WhatsappIcon, WorkflowSquare01Icon } from '@hugeicons/core-free-icons';
import { TEAM } from '../../data/team';
import { CLIENT } from '../../data/siteFlags';
import { MC } from '../bits/Micro';

/* Client-only React Bits pieces, wide screens without reduced motion. Others get the fallback. */
const ChromaGrid = lazy(() => import('../ChromaGrid'));
const MorphSlider = lazy(() => import('../MorphSlider'));
const BounceCards = lazy(() => import('../BounceCards'));
const PixelCard = lazy(() => import('../PixelCard'));
const GlassIcons = lazy(() => import('../GlassIcons'));
const DecayCard = lazy(() => import('../DecayCard'));

function useWide(needsGl = false): boolean {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 861px) and (prefers-reduced-motion: no-preference)').matches;
    setOk(wide && (!needsGl || !!document.createElement('canvas').getContext('webgl2')));
  }, [needsGl]);
  return ok;
}

const Swap: React.FC<{ ok: boolean; fallback?: ReactNode; children: ReactNode }> = ({ ok, fallback = null, children }) =>
  ok ? <Suspense fallback={fallback}>{children}</Suspense> : <>{fallback}</>;

export const CrewGrid: React.FC<{ fallback: ReactNode }> = ({ fallback }) => {
  const { siddique, sajid, kiran } = TEAM;
  return (
    <Swap ok={useWide()} fallback={fallback}>
      <div className="v3-chroma">
        <ChromaGrid
          items={[
            { image: '/assets/siddique-720.webp', title: siddique.name, subtitle: siddique.role },
            { image: '/assets/sajid-400.webp', title: sajid.name, subtitle: sajid.role },
            { image: '/assets/kiran-400.webp', title: kiran.name, subtitle: kiran.role },
          ]}
          columns={3}
          aspectRatio="4 / 5"
          cardRadius={10}
          theme="light"
        />
      </div>
      <div className="v3-chroma-bios">
        {[siddique, sajid, kiran].map((m) => (
          <p key={m.id}>{m.blurb}</p>
        ))}
      </div>
    </Swap>
  );
};

export const ErpMorph: React.FC<{ fallback: ReactNode }> = ({ fallback }) => (
  <Swap ok={useWide(true)} fallback={fallback}>
    <div className="v3-c-12 v3-morph">
      <MorphSlider
        items={[
          { image: '/assets/work/erp-stock.webp', caption: 'Inventory and warehouse management' },
          { image: '/assets/work/erp-analytics.webp', caption: 'Reports for managers' },
          { image: '/assets/work/erp-dashboard.webp', caption: CLIENT.erpDashTitle },
        ]}
        autoplay={false}
        loop
        radius={8}
        overlayColor={MC.forest}
        showCaptions
        showControls
        showIndicators
      />
    </div>
  </Swap>
);

export const TeamBounce: React.FC = () => (
  <Swap ok={useWide()}>
    <div className="v3-bounce" aria-hidden="true">
      <BounceCards
        images={['/assets/haseeb-v2-720.webp', '/assets/siddique-720.webp', '/assets/zahid-720.webp', '/assets/sajid-400.webp', '/assets/kiran-400.webp']}
        containerWidth={900}
        containerHeight={360}
        cardSize={230}
        spread={160}
        rotation={9}
        enableHover
        borderColor="#ffffff"
      />
    </div>
  </Swap>
);

export const PixelLead: React.FC<{ children: ReactNode }> = ({ children }) => (
  <Swap ok={useWide()} fallback={<>{children}</>}>
    <div className="v3-c-12 v3-pixel">
      <PixelCard colors={[MC.deep, MC.signal, '#9fe8bd']} gap={8} speed={45} trigger="hover" noFocus theme="light" radius={10} style={{ width: '100%', height: 'auto', aspectRatio: 'auto' }}>
        {children}
      </PixelCard>
    </div>
  </Swap>
);

export const ToolIcons: React.FC<{ fallback?: ReactNode }> = ({ fallback }) => {
  const navigate = useNavigate();
  const ok = useWide(true);
  const ic = (icon: typeof CallIcon) => <HugeiconsIcon icon={icon} size={30} strokeWidth={1.6} />;
  return (
    <Swap ok={ok} fallback={fallback}>
      <div className="v3-glass-tools">
        <GlassIcons
          items={[
            { icon: ic(AiBrain01Icon), label: 'LLMs', color: MC.forest },
            { icon: ic(WorkflowSquare01Icon), label: 'n8n', color: MC.deep, onClick: () => navigate('/n8n-automation-pakistan') },
            { icon: ic(CallIcon), label: 'Voice AI', color: MC.signal, onClick: () => navigate('/ai-voice-agent') },
            { icon: ic(WhatsappIcon), label: 'WhatsApp API', color: MC.deep, onClick: () => navigate('/whatsapp-business-api-pakistan') },
            { icon: ic(Database01Icon), label: 'PostgreSQL', color: MC.forest },
          ]}
          columns={5}
          size={84}
          gap={56}
          labels="always"
          theme="light"
        />
      </div>
    </Swap>
  );
};

export const AppDecay: React.FC = () => (
  <Swap ok={useWide()}>
    <div className="v3-decay" role="img" aria-label="HiTasky planning screen">
      <DecayCard image="/assets/work/hitasky-plan.webp" width={340} height={440} radius={14} scope="card" idle={0} />
    </div>
  </Swap>
);
