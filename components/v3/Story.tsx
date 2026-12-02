import React, { useEffect, useRef } from 'react';
import { Em } from './Type';
import FrameSeq from './FrameSeq';

/** Brand moment: the two halves of the mark lock together as you scroll. */
export const LogoStory: React.FC = () => (
  <section className="v3-logo-story" aria-labelledby="logo-story-h">
    <FrameSeq name="logo" count={64} width={1280} height={720} mode="pin" alt="The two halves of the DualSync mark drifting together and locking into place">
      <h2 className="v3-logo-story-h" id="logo-story-h">Your field and your office, in sync.</h2>
    </FrameSeq>
  </section>
);

const OfficeLoop: React.FC = () => {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = video.current;
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={video}
      src="/assets/Videos/office-approve.mp4"
      poster="/assets/seq/office-poster.webp"
      width={1280}
      height={720}
      muted
      loop
      playsInline
      controls
      preload="none"
      aria-label="A person at a desk checking and approving orders on a computer"
    />
  );
};

/** One order, from the shop counter to the office desk. */
export const OrderStory: React.FC = () => (
  <section className="v3-sec v3-order-story" aria-labelledby="order-story-h">
    <div className="sx-wrap">
      <h2 className="ds-h2" id="order-story-h">One order, from counter <Em>to desk.</Em></h2>
      <div className="v3-story-row">
        <figure>
          <FrameSeq name="field" count={56} width={960} height={540} mode="pass" alt="An order booker taking an order on a phone at a shop counter" />
          <figcaption>
            <strong>In the shop</strong> The order booker saves the order on the phone, with or without signal.
          </figcaption>
        </figure>
        <figure>
          <OfficeLoop />
          <figcaption>
            <strong>In the office</strong> Someone checks it before anything is dispatched.
          </figcaption>
        </figure>
      </div>
      <p className="v3-story-note">Illustrative AI-generated footage, not a client's shop or office.</p>
    </div>
  </section>
);
