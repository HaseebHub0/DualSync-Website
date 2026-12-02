import React, { lazy, Suspense, type ReactNode } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import FadeContent from '../FadeContent';
import AnimatedContent from '../AnimatedContent';
import Magnet from '../Magnet';
import ClickSpark from '../ClickSpark';
import GlareHover from '../GlareHover';
import SpotlightCard from '../SpotlightCard';
import StarBorder from '../StarBorder';

const Aurora = lazy(() => import('../Aurora'));

/** DualSync sky / mint stops — not purple. */
export const DS_AURORA_STOPS = ['#2b7bd6', '#57a3e8', '#38e07b'];

type Kids = { children: ReactNode; className?: string };

export const BitsFade: React.FC<
  Kids & { delay?: number; blur?: boolean; duration?: number }
> = ({ children, className, delay = 0, blur = true, duration = 0.85 }) => {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <FadeContent
      className={className}
      blur={blur}
      duration={duration}
      delay={delay}
      ease="power2.out"
      threshold={0.12}
      trigger="scroll"
      once
    >
      {children}
    </FadeContent>
  );
};

export const BitsRise: React.FC<Kids & { delay?: number; distance?: number }> = ({
  children,
  className,
  delay = 0,
  distance = 28,
}) => {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <AnimatedContent
      className={className}
      distance={distance}
      direction="vertical"
      duration={0.7}
      delay={delay}
      ease="power2.out"
      threshold={0.12}
      trigger="scroll"
      once
    >
      {children}
    </AnimatedContent>
  );
};

export const BitsMagnet: React.FC<Kids & { strength?: number }> = ({
  children,
  className,
  strength = 0.35,
}) => {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <Magnet className={className} magnetStrength={strength} padding={48} maxOffset={14} tilt={4} scale={1.02}>
      {children}
    </Magnet>
  );
};

export const BitsSpark: React.FC<Kids> = ({ children, className }) => {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <ClickSpark
      className={className}
      sparkColor={['#38e07b', '#dff3e6', '#ffffff']}
      sparkCount={9}
      sparkSize={12}
      sparkRadius={28}
      duration={480}
      easing="ease-out"
      shape="streak"
    >
      {children}
    </ClickSpark>
  );
};

export const BitsGlare: React.FC<Kids & { radius?: string }> = ({
  children,
  className,
  radius = '24px',
}) => {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <GlareHover
      className={className}
      width="100%"
      height="100%"
      background="transparent"
      borderRadius={radius}
      borderColor="transparent"
      glareColor="#ffffff"
      glareOpacity={0.28}
      glareSize={280}
      softness={0.55}
      variant="sheen"
      mode="follow"
      transitionDuration={420}
    >
      {children}
    </GlareHover>
  );
};

export const BitsSpot: React.FC<Kids & { dark?: boolean }> = ({ children, className, dark }) => {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <SpotlightCard
      className={className}
      theme={dark ? 'dark' : 'light'}
      spotlightColor={dark ? 'rgba(56, 224, 123, 0.22)' : 'rgba(43, 123, 214, 0.18)'}
      intensity={0.7}
      softness={0.65}
      borderGlow={0.35}
      grain={0.04}
    >
      {children}
    </SpotlightCard>
  );
};

export const BitsStarCta: React.FC<{
  children: ReactNode;
  href: string;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}> = ({ children, href, className, onClick }) => {
  const reduced = usePrefersReducedMotion();
  if (reduced) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <StarBorder
      as="a"
      href={href}
      onClick={onClick}
      className={className}
      color="#38e07b"
      trailColor="#dff3e6"
      theme="light"
      duration={6}
      thickness={1.5}
      radius={999}
      glow={0.35}
      sparkle
      hover="brighten"
      clickPulse
      backgroundColor="transparent"
      textColor="inherit"
      borderColor="transparent"
    >
      {children}
    </StarBorder>
  );
};

/** Client-only WebGL wash for sky heroes. */
export const BitsAurora: React.FC<{ className?: string }> = ({ className }) => {
  const reduced = usePrefersReducedMotion();
  if (reduced) return null;
  return (
    <Suspense fallback={null}>
      <div className={className} aria-hidden="true">
        <Aurora
          colorStops={DS_AURORA_STOPS}
          amplitude={0.85}
          blend={0.55}
          speed={0.55}
          height={0.7}
          opacity={0.55}
          brightness={0.9}
          glow={0.45}
          lightMode
          mouseInteraction
          className="v3-bits-aurora-canvas"
        />
      </div>
    </Suspense>
  );
};
