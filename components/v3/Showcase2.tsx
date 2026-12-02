import React, { Suspense, lazy, useEffect, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { CLIENT } from '../../data/siteFlags';
import { MC } from '../bits/Micro';

/* Client-only React Bits pieces; the fallback is what SSR and no-JS visitors get. */
const FlexCarousel = lazy(() => import('../FlexCarousel'));
const DriftWall = lazy(() => import('../DriftWall'));
const BorderGlow = lazy(() => import('../BorderGlow'));
const TiltedCard = lazy(() => import('../TiltedCard'));

function useOk(test: () => boolean): boolean {
  const [ok, setOk] = useState(false);
  useEffect(() => setOk(test()), []); // eslint-disable-line react-hooks/exhaustive-deps
  return ok;
}
const wideCalm = () => window.matchMedia('(min-width: 861px) and (prefers-reduced-motion: no-preference)').matches;
const webgl2 = () => !!document.createElement('canvas').getContext('webgl2');

const SHOTS = [
  { src: '/assets/work/pafood-overview.webp', title: 'Field sales admin', alt: `${CLIENT.salesLabel} admin console overview` },
  { src: '/assets/work/erp-dashboard.webp', title: 'ERP dashboard', alt: CLIENT.erpDashAlt },
  { src: '/assets/founders-1100.webp', title: 'The people who build it', alt: 'Haseeb and Siddique of DualSync' },
  { src: '/assets/work/erp-stock.webp', title: 'Stock by warehouse', alt: 'Stock summary by warehouse' },
  { src: '/assets/work/filingkeeper-home.webp', title: 'FilingKeeper', alt: 'FilingKeeper homepage' },
  { src: '/assets/work/erp-analytics.webp', title: 'Inventory analytics', alt: 'Inventory analytics charts' },
  { src: '/assets/work/pafood-analytics.webp', title: 'Sales analytics', alt: `${CLIENT.salesLabel} analytics screen` },
  { src: '/assets/work/hitasky-plan.webp', title: 'Hitasky', alt: 'Hitasky planning screen' },
];

export const HeroCarousel: React.FC = () => {
  const ok = useOk(webgl2);
  const narrow = useOk(() => window.matchMedia('(max-width: 860px)').matches);
  const strip = (
    <div className="v3-hero-strip">
      {SHOTS.slice(0, 4).map((s) => (
        <img key={s.src} src={s.src} alt={s.alt} width={1600} height={922} />
      ))}
    </div>
  );
  return (
    <div className="v3-hero-flex">
      {ok ? (
        <Suspense fallback={strip}>
          <FlexCarousel items={SHOTS} preset="liquid" intro="rise" cardHeight={0.7} gap={16} radius={10} captions captureWheel={false} focusOnClick {...(narrow ? { bend: 0, liquid: 0, dispersion: 0, tilt: 0 } : {})} />
        </Suspense>
      ) : (
        strip
      )}
    </div>
  );
};

export const WorkWall: React.FC = () => {
  const ok = useOk(wideCalm);
  if (!ok) return null;
  return (
    <div className="v3-drift" aria-hidden="true">
      <Suspense fallback={null}>
        <DriftWall
          items={SHOTS.map((s) => ({ image: s.src, title: s.title }))}
          columns={5}
          tileWidth={300}
          tileHeight={174}
          gap={16}
          radius={10}
          speed={26}
          pauseOnHover
          dim={0.25}
          overlayColor={MC.forest}
        />
      </Suspense>
    </div>
  );
};

export const Glow: React.FC<{ children: ReactNode }> = ({ children }) => {
  const ok = useOk(wideCalm);
  const plain = <>{children}</>;
  return ok ? (
    <Suspense fallback={plain}>
      <BorderGlow className="v3-glow" backgroundColor="#ffffff" borderRadius={14} glowColor="145 70 45" colors={[MC.signal, MC.deep, '#9fe8bd']} glowIntensity={0.8}>
        {children}
      </BorderGlow>
    </Suspense>
  ) : (
    plain
  );
};

export const TiltPhoto: React.FC<{ src: string; alt: string; fallback: ReactNode }> = ({ src, alt, fallback }) => {
  const ok = useOk(wideCalm);
  const navigate = useNavigate();
  return ok ? (
    <Suspense fallback={fallback}>
      <div className="v3-tilt">
        <TiltedCard imageSrc={src} altText={alt} containerHeight={430} containerWidth="100%" imageHeight={430} imageWidth="100%" showTooltip={false} rotateAmplitude={9} scaleOnHover={1.03} radius={10} glare={0.25} onClick={() => navigate('/about')} />
      </div>
    </Suspense>
  ) : (
    <>{fallback}</>
  );
};
