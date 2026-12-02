import React, { Suspense, lazy, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';

const DotGrid = lazy(() => import('../DotGrid'));
const Threads = lazy(() => import('../Threads'));

type Slot = { el: HTMLElement; kind: 'grid' | 'threads' };

const HERO = '.sx-ph';
const CTA = '.sx-cta-sec, .ds-cta, .ds-hero';

/**
 * Client-only React Bits backgrounds. After each route renders, a layer is
 * mounted inside every page hero (interactive dot grid) and every closing CTA
 * band (WebGL threads). Nothing renders on the server, so prerendered HTML and
 * hydration are untouched; reduced motion and save-data skip it entirely.
 */
const SiteFx: React.FC = () => {
  const { pathname } = useLocation();
  const [slots, setSlots] = useState<Slot[]>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;

    let raf = 0;
    let tries = 0;
    let made: HTMLElement[] = [];
    const scan = () => {
      const found: Slot[] = [];
      document.querySelectorAll<HTMLElement>(HERO).forEach((el) => found.push({ el, kind: 'grid' }));
      document.querySelectorAll<HTMLElement>(CTA).forEach((el) => found.push({ el, kind: 'threads' }));
      if (!found.length && tries++ < 120) {
        raf = requestAnimationFrame(scan);
        return;
      }
      made = found.map(({ el }) => {
        const host = document.createElement('div');
        host.className = 'v3-fx';
        host.setAttribute('aria-hidden', 'true');
        el.classList.add('v3-fx-host');
        el.prepend(host);
        return host;
      });
      setSlots(found.map((s, i) => ({ el: made[i], kind: s.kind })));
    };
    raf = requestAnimationFrame(scan);
    return () => {
      cancelAnimationFrame(raf);
      made.forEach((h) => h.remove());
      setSlots([]);
    };
  }, [pathname]);

  return (
    <>
      {slots.map((s, i) =>
        createPortal(
          <Suspense fallback={null}>
            {s.kind === 'grid' ? (
              <DotGrid
                dotSize={2}
                gap={28}
                baseColor="#ffffff"
                opacity={0.32}
                activeColor="#38e07b"
                proximity={140}
                shockRadius={220}
                shockStrength={4}
                fade={0.6}
                className="v3-fx-grid"
              />
            ) : (
              <Threads
                color="#38e07b"
                accentColor="#f6f8f7"
                amplitude={0.9}
                distance={0.2}
                lineCount={16}
                enableMouseInteraction
                className="v3-fx-threads"
              />
            )}
          </Suspense>,
          s.el,
          `${pathname}-${i}`,
        ),
      )}
    </>
  );
};

export default SiteFx;
