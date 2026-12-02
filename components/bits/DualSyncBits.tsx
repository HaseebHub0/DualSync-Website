import React, { lazy, Suspense, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import FadeContent from '../FadeContent';
import AnimatedContent from '../AnimatedContent';
import GradientText from '../GradientText';
import BorderGlow from '../BorderGlow';
import ScrollReveal from '../ScrollReveal';
import SplitText from '../SplitText';
import LogoLoop from '../LogoLoop';
import { siDjango, siFlutter, siN8n, siPostgresql, siReact } from 'simple-icons';

const BRANDS: Record<string, { path: string; hex: string }> = {
  Django: siDjango,
  React: siReact,
  Flutter: siFlutter,
  PostgreSQL: siPostgresql,
  n8n: siN8n,
};

const Aurora = lazy(() => import('../Aurora'));
// motion/react is only needed by BlurText; keep it out of the main chunk.
const BlurText = lazy(() => import('../BlurText'));
const LightRays = lazy(() => import('../LightRays'));

/** DualSync sky / mint — never purple. */
export const DS_AURORA_STOPS = ['#0d7a3f', '#38e07b', '#122017'];
export const DS_GRADIENT = ['#1a6fd4', '#38e07b', '#7eb8ea', '#0d7a3f'];
export const DS_BORDER_GLOW = ['#7eb8ea', '#38e07b', '#2b7bd6'];

type Kids = { children: ReactNode; className?: string };

/** Soft scroll fade — does not replace child layout classes. */
export const BitsFade: React.FC<
  Kids & { delay?: number; blur?: boolean; duration?: number }
> = ({ children, className, delay = 0, blur = false, duration = 0.75 }) => {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <FadeContent
      className={className}
      blur={blur}
      duration={duration}
      delay={delay}
      ease="power2.out"
      threshold={0.15}
      trigger="scroll"
      once
      effect="fade"
    >
      {children}
    </FadeContent>
  );
};

/** Gentle rise-in for section blocks. */
export const BitsRise: React.FC<Kids & { delay?: number; distance?: number }> = ({
  children,
  className,
  delay = 0,
  distance = 24,
}) => {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <AnimatedContent
      className={className}
      distance={distance}
      direction="vertical"
      duration={0.65}
      delay={delay}
      ease="power2.out"
      threshold={0.15}
      trigger="scroll"
      once
      animateOpacity
    >
      {children}
    </AnimatedContent>
  );
};

/** Word drift-in for short supporting lines (not primary H1 — GSAP owns that). */
export const BitsBlurLine: React.FC<{
  text: string;
  className?: string;
  as?: 'p' | 'span' | 'h2';
}> = ({ text, className }) => {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <p className={className}>{text}</p>;
  return (
    <Suspense fallback={<p className={className}>{text}</p>}>
    <BlurText
      text={text}
      className={className}
      animateBy="words"
      direction="bottom"
      effect="drift"
      blur={4}
      distance={18}
      delay={35}
      stepDuration={0.24}
      trigger="view"
      threshold={0.2}
    />
    </Suspense>
  );
};

/** Readable light gradient — glow stays 0 so the line is not duplicated. */
export const BitsGradient: React.FC<Kids & { className?: string; colors?: string[] }> = ({
  children,
  className,
  colors = ['#ffffff', '#e7fff2', '#38e07b', '#ffffff'],
}) => {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <span className={className}>{children}</span>;
  return (
    <GradientText
      className={className}
      colors={colors}
      animationSpeed={6}
      variant="linear"
      direction="horizontal"
      glow={0}
      yoyo
    >
      {children}
    </GradientText>
  );
};

/** Scroll text reveal — rise only, no blur (blur looked broken on this site). */
export const BitsScrollReveal: React.FC<Kids & { className?: string; textClassName?: string }> = ({
  children,
  className,
  textClassName,
}) => {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <ScrollReveal
      containerClassName={className}
      textClassName={textClassName}
      enableBlur={false}
      effect="rise"
      mode="enter"
      splitBy="words"
      stagger={0.04}
      duration={0.7}
      baseOpacity={0.15}
      baseOffset={18}
    >
      {children}
    </ScrollReveal>
  );
};

/**
 * Count-up for stats tiles. Dependency-free: one rAF loop that runs once,
 * only after the number scrolls into view. Server HTML and reduced motion
 * show the final value, so crawlers and screen readers never see "0".
 */
export const BitsCountUp: React.FC<{
  to: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  duration?: number;
}> = ({ to, suffix = '', prefix = '', className, duration = 1.4 }) => {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (reduced || !el || typeof IntersectionObserver === 'undefined') return;
    let raf = 0;
    let started = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || started) return;
        started = true;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const k = Math.min(1, (now - t0) / (duration * 1000));
          setVal(Math.round(to * (1 - Math.pow(1 - k, 3))));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        setVal(0);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration, reduced]);

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">
        {prefix}
        {val}
        {suffix}
      </span>
      <span className="sr-only">
        {prefix}
        {to}
        {suffix}
      </span>
    </span>
  );
};

const CtaMark = () => <span className="v3-cta-mark" aria-hidden="true" />;

/**
 * Shimmer pill. Marketing pages do not load Tailwind, so this is plain CSS
 * (same orbit + shine as the studio shimmer button). Icon sits in the label.
 */
export const BitsSpecularLink: React.FC<{
  to?: string;
  href?: string;
  children: ReactNode;
  onClick?: React.MouseEventHandler;
  tone?: 'ink' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({ to, href, children, onClick, tone = 'ink', size = 'md', className = '' }) => {
  const reduced = usePrefersReducedMotion();
  const cls = `v3-shim v3-shim-${tone} v3-shim-${size}${reduced ? ' v3-shim-still' : ''} ${className}`.trim();
  const inner = (
    <>
      <span className="v3-shim-border" aria-hidden="true">
        <span className="v3-shim-ring" />
      </span>
      <span className="v3-shim-face">
        <span className="v3-shim-label">
          {children}
          <CtaMark />
        </span>
        <span className="v3-shim-shine" aria-hidden="true" />
      </span>
    </>
  );
  if (to) {
    return (
      <Link to={to} className={cls} onClick={onClick}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} onClick={onClick}>
      {inner}
    </a>
  );
};

/** Cursor-following border glow for bento / compare cards. */
export const BitsBorderGlow: React.FC<
  Kids & {
    className?: string;
    backgroundColor?: string;
    borderRadius?: number;
  }
> = ({
  children,
  className,
  backgroundColor = '#f4f7f2',
  borderRadius = 24,
}) => {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <BorderGlow
      className={className}
      backgroundColor={backgroundColor}
      borderRadius={borderRadius}
      glowColor="152 70 55"
      glowIntensity={0.85}
      glowRadius={36}
      edgeSensitivity={22}
      colors={DS_BORDER_GLOW}
      fillOpacity={0.35}
      animated={false}
    >
      {children}
    </BorderGlow>
  );
};

/** Decorative WebGL wash behind hero content. Never captures clicks. */
export const BitsAurora: React.FC<{ className?: string }> = ({ className }) => {
  const reduced = usePrefersReducedMotion();
  if (reduced) return null;
  return (
    <Suspense fallback={null}>
      <div className={className} aria-hidden="true">
        <Aurora
          colorStops={DS_AURORA_STOPS}
          amplitude={0.55}
          blend={0.45}
          speed={0.35}
          height={0.8}
          opacity={0.32}
          brightness={0.9}
          glow={0.22}
          mouseInteraction={false}
          className="v3-bits-aurora-canvas"
        />
      </div>
    </Suspense>
  );
};

/** Soft volumetric rays — pairs with Aurora, never captures clicks. */
export const BitsLightRays: React.FC<{ className?: string; style?: CSSProperties }> = ({
  className,
  style,
}) => {
  const reduced = usePrefersReducedMotion();
  if (reduced) return null;
  return (
    <Suspense fallback={null}>
      <div className={className} style={style} aria-hidden="true">
        <LightRays
          raysOrigin="top-center"
          raysColor="#7eb8ea"
          raysSpeed={0.45}
          lightSpread={0.75}
          rayLength={1.15}
          intensity={0.55}
          glow={0.35}
          haze={0.25}
          followMouse={false}
          lightMode
          opacity={0.55}
          className="v3-bits-rays-canvas"
        />
      </div>
    </Suspense>
  );
};

/* ======================================================================
 * React Bits — site-wide layer (CSS variants, no Tailwind). Every wrapper
 * renders plain, final-state markup on the server and under reduced motion.
 * ==================================================================== */

/** Staggered word/char entrance for plain-string headings. */
export const BitsSplit: React.FC<{
  text: string;
  className?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  splitType?: 'chars' | 'words';
  trigger?: 'view' | 'load';
}> = ({ text, className = '', tag = 'span', splitType = 'words', trigger = 'view' }) => {
  const reduced = usePrefersReducedMotion();
  const Tag = tag;
  if (reduced) return <Tag className={className}>{text}</Tag>;
  return (
    <SplitText
      text={text}
      tag={tag}
      className={className}
      splitType={splitType}
      effect="rise"
      delay={splitType === 'chars' ? 18 : 40}
      duration={0.7}
      ease="power3.out"
      threshold={0.1}
      rootMargin="-40px"
      textAlign="left"
      trigger={trigger}
      mask
    />
  );
};

/** Infinite, pausable marquee of the stack we build with. */
export const BitsLogoLoop: React.FC<{ items: string[]; label: string }> = ({ items, label }) => (
  <LogoLoop
    logos={items.map((t) => ({
      node: (
        <span className="ds-logo-txt v3-brand">
          {BRANDS[t] && (
            <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill={`#${BRANDS[t].hex}`}>
              <path d={BRANDS[t].path} />
            </svg>
          )}
          {t}
        </span>
      ),
      title: t,
    }))}
    speed={60}
    gap={56}
    logoHeight={32}
    pauseOnHover
    fadeOut
    fadeOutColor="#ffffff"
    scaleOnHover
    ariaLabel={label}
  />
);
