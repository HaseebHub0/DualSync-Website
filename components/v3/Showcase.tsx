import React, { Suspense, lazy, useEffect, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { CLIENT } from '../../data/siteFlags';
import { MC } from '../bits/Micro';

/**
 * Larger React Bits pieces. Every one is client-only and, where it replaces
 * content, takes the original markup as `fallback`, which is what the
 * prerendered HTML, no-JS visitors and (for the heavy ones) phones get.
 */
const FlowingMenu = lazy(() => import('../FlowingMenu'));
const AccordionGallery = lazy(() => import('../AccordionGallery'));
const DepthCarousel = lazy(() => import('../DepthCarousel'));
const LineSidebar = lazy(() => import('../LineSidebar'));
const Counter = lazy(() => import('../Counter'));
const Stack = lazy(() => import('./PhaseStackInner'));

function useMedia(query: string): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const apply = () => setOn(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [query]);
  return on;
}

const WIDE = '(min-width: 861px)';
const CALM_WIDE = '(min-width: 861px) and (prefers-reduced-motion: no-preference)';

const When: React.FC<{ query: string; fallback: ReactNode; children: ReactNode }> = ({ query, fallback, children }) =>
  useMedia(query) ? <Suspense fallback={fallback}>{children}</Suspense> : <>{fallback}</>;

/* ---- Services as a flowing menu ---- */
export type ServiceRow = { to: string; name: string; desc: string; image?: string };

export const ServicesMenu: React.FC<{ rows: ServiceRow[]; fallback: ReactNode }> = ({ rows, fallback }) => {
  const navigate = useNavigate();
  return (
    <When query={WIDE} fallback={fallback}>
      <div className="v3-flowing">
        <FlowingMenu
          items={rows.map((r) => ({ text: r.name, link: r.to, marquee: r.desc, image: r.image }))}
          onItemClick={(item, _i, e) => {
            if (!item.link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
            e.preventDefault();
            navigate(item.link);
          }}
          textColor={MC.ink}
          bgColor="transparent"
          marqueeBgColor={MC.forest}
          marqueeTextColor={MC.paper}
          borderColor="rgba(18,32,23,.14)"
          imageShape="rounded"
          showIndex={false}
          showArrow
          align="left"
          speed={55}
          ariaLabel="Services"
        />
      </div>
    </When>
  );
};

/* ---- Real product screens ---- */
const SHOTS = [
  { image: '/assets/work/pafood-overview.webp', label: 'Field sales admin', link: '/pafood-case-study', alt: `${CLIENT.salesLabel} admin console overview` },
  { image: '/assets/work/erp-dashboard.webp', label: 'ERP dashboard', link: '/erp-software-pakistan', alt: CLIENT.erpDashAlt },
  { image: '/assets/work/erp-stock.webp', label: 'Stock summary', link: '/erp-software-pakistan', alt: 'Stock summary by warehouse' },
  { image: '/assets/work/erp-analytics.webp', label: 'Inventory analytics', link: '/erp-software-pakistan', alt: 'Inventory analytics charts' },
  { image: '/assets/work/filingkeeper-home.webp', label: 'FilingKeeper', link: '/projects', alt: 'FilingKeeper homepage' },
];

export const WorkGallery: React.FC = () => {
  const navigate = useNavigate();
  return (
    <When query={WIDE} fallback={null}>
      <div
        className="v3-accordion"
        onClickCapture={(e) => {
          const a = (e.target as HTMLElement).closest('a');
          const href = a?.getAttribute('href');
          if (!href?.startsWith('/') || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.defaultPrevented) return;
          e.preventDefault();
          navigate(href);
        }}
      >
        <AccordionGallery
          items={SHOTS}
          defaultIndex={0}
          height={420}
          gap={10}
          radius={18}
          expandRatio={0.52}
          accentColor={MC.signal}
          overlayColor={MC.forest}
          textColor={MC.paper}
          grayscale={false}
          tilt={0}
        />
      </div>
    </When>
  );
};

export const ScreenCarousel: React.FC = () => (
  <When query={CALM_WIDE} fallback={null}>
    <section className="v3-sec v3-depth-sec" aria-labelledby="screens-h">
      <div className="sx-wrap">
        <h2 className="sx-h2" id="screens-h">Screens from systems we have built.</h2>
        <div className="v3-depth">
          <DepthCarousel
            items={SHOTS.map((s) => ({ image: s.image, alt: s.alt }))}
            cardWidth={620}
            cardHeight={357}
            radius={16}
            tint={MC.forest}
            spread={120}
            depth={190}
            tilt={14}
            visibleCards={3}
            autoplay={false}
            loop
            showControls
            showIndicators
          />
        </div>
      </div>
    </section>
  </When>
);

/* ---- Article table of contents ---- */
export const TocSidebar: React.FC<{ items: { label: string; id: string }[]; fallback: ReactNode }> = ({ items, fallback }) => (
  <When query={WIDE} fallback={fallback}>
    <div className="v3-toc-lines">
      <LineSidebar
        items={items.map((i) => i.label)}
        onItemClick={(i) => {
          const id = items[i]?.id;
          if (!id) return;
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.replaceState(null, '', `#${id}`);
        }}
        accentColor={MC.deep}
        textColor={MC.muted}
        markerColor="#9db3a5"
        showIndex={false}
        markerLength={28}
        maxShift={14}
        itemGap={14}
        fontSize={0.95}
      />
    </div>
  </When>
);

/* ---- Rolling rupee figure ---- */
export const Rupees: React.FC<{ value: number; text: string }> = ({ value, text }) => (
  <When query="(prefers-reduced-motion: no-preference)" fallback={text}>
    <Counter value={Math.round(value)} prefix="PKR " locale="en-US" fontSize="inherit" fontWeight="inherit" textColor="currentColor" motionBlur={false} intro={false} />
  </When>
);

/* ---- Process phases that stack as you scroll ---- */
export const PhaseStack: React.FC<{ cards: ReactNode[] }> = ({ cards }) => {
  const fallback = <>{cards}</>;
  return (
    <When query={CALM_WIDE} fallback={fallback}>
      <Stack cards={cards} />
    </When>
  );
};
