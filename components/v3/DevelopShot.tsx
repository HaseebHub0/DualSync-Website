import React, { useEffect, useRef, useState } from 'react';
import { Client, MC, MRefineFrame } from '../bits/Micro';

type Stage = 'queued' | 'generating' | 'refining' | 'complete';

/**
 * Product screenshot that develops from a coarse mosaic into the sharp image
 * the first time it scrolls into view (React Bits RefineFrame). Server HTML and
 * no-JS visitors get the plain <img>.
 */
const DevelopShot: React.FC<{ src: string; alt: string; width: number; height: number }> = ({ src, alt, width, height }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<Stage>('queued');

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setStage('complete');
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStage('complete');
      return;
    }
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        timers.push(window.setTimeout(() => setStage('generating'), 120));
        timers.push(window.setTimeout(() => setStage('refining'), 620));
        timers.push(window.setTimeout(() => setStage('complete'), 1150));
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const img = <img src={src} width={width} height={height} loading="lazy" alt={alt} />;
  return (
    <Client fallback={img}>
      <div ref={ref} className="v3-develop">
        <MRefineFrame
          status={stage}
          alt={alt}
          aspectRatio={`${width} / ${height}`}
          width={width}
          radius={0}
          background={MC.paper}
          color={MC.ink}
          showStatus={false}
          stageDuration={420}
        >
          <img src={src} width={width} height={height} alt="" />
        </MRefineFrame>
      </div>
    </Client>
  );
};

export default DevelopShot;
