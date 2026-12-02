import React, { useEffect, useRef, useState } from 'react';

type Props = {
  /** Files are /assets/seq/<name>-000.webp and up. */
  name: 'logo' | 'field' | 'chat';
  count: number;
  width: number;
  height: number;
  alt: string;
  /** 'pin' holds the picture while you scroll; 'pass' plays as it crosses the screen. */
  mode: 'pin' | 'pass';
  children?: React.ReactNode;
};

const src = (name: string, i: number) => `/assets/seq/${name}-${String(i).padStart(3, '0')}.webp`;

/**
 * Scroll-driven frame sequence. Server render, reduced motion and data-saver
 * visitors get the last frame as a plain image; frames load only when close.
 */
const FrameSeq: React.FC<Props> = ({ name, count, width, height, alt, mode, children }) => {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    setPlay(!calm && !saver);
  }, []);

  useEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    const ctx = cv?.getContext('2d');
    if (!play || !el || !cv || !ctx) return;
    let frames: HTMLImageElement[] = [];
    let raf = 0;
    let drawn = -1;

    const draw = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = mode === 'pin' ? -r.top / Math.max(1, r.height - vh) : (vh * 0.9 - r.top) / (vh * 0.9);
      const want = Math.round(Math.min(1, Math.max(0, raw)) * (count - 1));
      // Nearest frame that has already arrived.
      let i = want;
      while (i > 0 && !frames[i]?.naturalWidth) i--;
      if (i === drawn || !frames[i]?.naturalWidth) return;
      drawn = i;
      ctx.drawImage(frames[i], 0, 0, width, height);
      cv.dataset.frame = String(i);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const load = () => {
      if (frames.length) return;
      frames = Array.from({ length: count }, (_, i) => {
        const img = new Image();
        img.onload = schedule;
        img.src = src(name, i);
        return img;
      });
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        load();
        schedule();
      },
      { rootMargin: '600px 0px' },
    );
    io.observe(el);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(raf);
    };
  }, [play, name, count, width, height, mode]);

  return (
    <div ref={root} className={`v3-seq v3-seq-${mode}${play ? ' is-live' : ''}`}>
      <div className="v3-seq-stick">
        <div className="v3-seq-frame">
          {play ? (
            <canvas ref={canvas} width={width} height={height} role="img" aria-label={alt} />
          ) : (
            <img src={src(name, count - 1)} width={width} height={height} alt={alt} loading="lazy" />
          )}
        </div>
        {children}
      </div>
    </div>
  );
};

export default FrameSeq;
