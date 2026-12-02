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

/** Muted loop that plays only while on screen; stays on its poster under reduced motion. */
const Loop: React.FC<{ src: string; poster: string; label: string }> = ({ src, poster, label }) => {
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
  return <video ref={video} src={src} poster={poster} width={1280} height={720} muted loop playsInline controls preload="none" aria-label={label} />;
};

/** The record moving through five stages. */
export const FlowFilm: React.FC = () => (
  <section className="v3-film" aria-label="Workflow animation">
    <Loop src="/assets/Videos/workflow-flow.mp4" poster="/assets/seq/sphere-poster.webp" label="A light travelling through five glass spheres, lighting each one" />
  </section>
);

export const VoiceFilm: React.FC = () => (
  <section className="v3-film" aria-label="Voice call animation">
    <Loop src="/assets/Videos/voice-ring.mp4" poster="/assets/seq/ring-poster.webp" label="A sound wave inside a glass ring settling into a calm circle" />
  </section>
);

/** An enquiry on the shop's phone, played by scrolling. */
export const ChatStory: React.FC = () => (
  <section className="v3-sec v3-chat-story" aria-labelledby="chat-story-h">
    <div className="sx-wrap">
      <h2 className="ds-h2" id="chat-story-h">An enquiry, <Em>answered on the phone.</Em></h2>
      <figure className="v3-chat-fig">
        <FrameSeq name="chat" count={48} width={960} height={540} mode="pass" alt="A shopkeeper holding a phone that shows an illustrative order chat" />
      </figure>
      <p className="v3-story-note">Illustrative AI-generated footage with a sample chat, not a client's conversation.</p>
    </div>
  </section>
);

/** One order, from the shop counter to the office desk. */
export const OrderStory: React.FC = () => (
  <section className="v3-sec v3-order-story" aria-labelledby="order-story-h">
    <div className="sx-wrap">
      <h2 className="ds-h2" id="order-story-h">One order, from counter <Em>to delivery.</Em></h2>
      <div className="v3-story-row">
        <figure>
          <FrameSeq name="field" count={56} width={960} height={540} mode="pass" alt="An order booker taking an order on a phone at a shop counter" />
          <figcaption>
            <strong>In the shop</strong> The order booker saves the order on the phone, with or without signal.
          </figcaption>
        </figure>
        <figure>
          <Loop src="/assets/Videos/office-approve.mp4" poster="/assets/seq/office-poster.webp" label="A person at a desk checking and approving orders on a computer" />
          <figcaption>
            <strong>In the office</strong> Someone checks it before anything is dispatched.
          </figcaption>
        </figure>
        <figure>
          <Loop src="/assets/Videos/delivery-van.mp4" poster="/assets/seq/van-poster.webp" label="A worker loading cartons into a delivery van in a warehouse" />
          <figcaption>
            <strong>Out for delivery</strong> Approved orders are loaded and sent.
          </figcaption>
        </figure>
      </div>
      <p className="v3-story-note">Illustrative AI-generated footage, not a client's shop, office or warehouse.</p>
    </div>
  </section>
);
