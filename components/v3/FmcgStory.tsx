import React, { useEffect, useRef, useState } from 'react';
import { Em } from './Type';

const SCENES = [
  { title: 'In the shop', text: 'The order booker takes the order on the phone, at the counter.' },
  { title: 'Back on the road', text: 'No signal needed. The order stays on the phone and syncs later.' },
  { title: 'In the office', text: 'Someone checks the order before anything is dispatched.' },
  { title: 'In the warehouse', text: 'Approved orders are loaded for delivery.' },
  { title: 'Delivery and cash', text: 'The goods reach the shop and the payment is recorded.' },
];

const FRAMES = 24; // per scene
const BLEND = 4; // frames of cross-fade into the next scene
const W = 960;
const H = 540;
const src = (scene: number, i: number) => `/assets/seq/fmcg${scene + 1}-${String(i).padStart(3, '0')}.webp`;

/**
 * One FMCG order told by scrolling: five clips as frame sequences on one pinned
 * canvas. Server render, reduced motion and data-saver visitors get five stills.
 */
const FmcgStory: React.FC = () => {
  const track = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [play, setPlay] = useState(false);
  const [scene, setScene] = useState(0);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    setPlay(!calm && !saver);
  }, []);

  useEffect(() => {
    const el = track.current;
    const ctx = canvas.current?.getContext('2d');
    if (!play || !el || !ctx) return;
    const frames: HTMLImageElement[] = [];
    const loaded = new Set<number>();
    let raf = 0;

    const draw = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      const at = Math.round(p * (SCENES.length * FRAMES - 1));
      const s = Math.floor(at / FRAMES);
      setScene(s);
      load(s);
      load(s + 1);
      // Nearest frame of this scene that has already arrived.
      let i = at;
      while (i > s * FRAMES && !frames[i]?.naturalWidth) i--;
      if (!frames[i]?.naturalWidth) return;
      ctx.globalAlpha = 1;
      ctx.drawImage(frames[i], 0, 0, W, H);
      const into = (at % FRAMES) - (FRAMES - BLEND) + 1;
      const next = frames[(s + 1) * FRAMES];
      if (into > 0 && next?.naturalWidth) {
        ctx.globalAlpha = into / (BLEND + 1);
        ctx.drawImage(next, 0, 0, W, H);
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    function load(s: number) {
      if (s >= SCENES.length || loaded.has(s)) return;
      loaded.add(s);
      for (let i = 0; i < FRAMES; i++) {
        const img = new Image();
        img.onload = schedule;
        img.src = src(s, i);
        frames[s * FRAMES + i] = img;
      }
    }

    let near = false;
    const onScroll = () => {
      if (near) schedule();
    };
    const io = new IntersectionObserver(
      ([e]) => {
        near = e.isIntersecting;
        if (near) schedule();
      },
      { rootMargin: '600px 0px' },
    );
    io.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [play]);

  const head = (
    <h2 className="ds-h2" id="fmcg-story-h">
      One order, from the shop <Em>to the cash.</Em>
    </h2>
  );
  const note = <p className="v3-story-note">Illustrative AI-generated footage, not a client's shop, staff or warehouse.</p>;

  if (!play) {
    return (
      <section className="v3-sec v3-fmcg" aria-labelledby="fmcg-story-h">
        <div className="sx-wrap">
          {head}
          <div className="v3-fmcg-stills">
            {SCENES.map((s, i) => (
              <figure key={s.title}>
                <img src={src(i, FRAMES / 2)} width={W} height={H} alt="" loading="lazy" />
                <figcaption>
                  <strong>{s.title}</strong> {s.text}
                </figcaption>
              </figure>
            ))}
          </div>
          {note}
        </div>
      </section>
    );
  }

  return (
    <section className="v3-fmcg is-live" aria-labelledby="fmcg-story-h">
      <div ref={track} className="v3-fmcg-track">
        <div className="v3-fmcg-stick">
          {head}
          <canvas ref={canvas} width={W} height={H} role="img" aria-label={`${SCENES[scene].title}: ${SCENES[scene].text}`} />
          <ol className="v3-fmcg-steps">
            {SCENES.map((s, i) => (
              <li key={s.title} className={i === scene ? 'is-on' : i < scene ? 'is-done' : undefined}>
                <strong>{s.title}</strong>
                <span>{s.text}</span>
              </li>
            ))}
          </ol>
          {note}
        </div>
      </div>
    </section>
  );
};

export default FmcgStory;
