import React, { Suspense, lazy, useEffect, useState, type ReactNode } from 'react';

/**
 * React Bits micro-interactions, client-only.
 *
 * Each control is lazy-loaded after hydration. The server (and the first
 * client render) shows `fallback`, which is always the plain native control
 * it replaces, so prerendered HTML, forms without JS and hydration all keep
 * working, and motion stays out of the main bundle.
 */
export function useMounted(): boolean {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

export const Client: React.FC<{ fallback: ReactNode; children: ReactNode }> = ({ fallback, children }) => {
  const mounted = useMounted();
  if (!mounted) return <>{fallback}</>;
  return <Suspense fallback={fallback}>{children}</Suspense>;
};

export const MRubberSegment = lazy(() => import('../RubberSegment'));
export const MSquishSwitch = lazy(() => import('../SquishSwitch'));
export const MGlideSelect = lazy(() => import('../GlideSelect'));
export const MStatusMark = lazy(() => import('../StatusMark'));
export const MSwipeToast = lazy(() => import('../SwipeToast'));
export const MThoughtLine = lazy(() => import('../ThoughtLine'));
export const MSlingButton = lazy(() => import('../SlingButton'));
export const MCallChip = lazy(() => import('../CallChip'));
export const MScrubField = lazy(() => import('../ScrubField'));
export const MWakeSlider = lazy(() => import('../WakeSlider'));
export const MJellyRadio = lazy(() => import('../JellyRadio'));
export const MSpringCheck = lazy(() => import('../SpringCheck'));
export const MSloshGauge = lazy(() => import('../SloshGauge'));
export const MHoldButton = lazy(() => import('../HoldButton'));
export const MBranchedMenu = lazy(() => import('../BranchedMenu'));
export const MWarmTooltip = lazy(() => import('../WarmTooltip'));
export const MFuseButton = lazy(() => import('../FuseButton'));
export const MShredder = lazy(() => import('../Shredder'));
export const MCometDial = lazy(() => import('../CometDial'));
export const MRefineFrame = lazy(() => import('../RefineFrame'));
export const MFlipCard = lazy(() => import('../FlipCard'));
export const MPeekRating = lazy(() => import('../PeekRating'));
export const MDodgeField = lazy(() => import('../DodgeField'));

/** Brand palette shared by every micro control. */
export const MC = {
  ink: '#08140d',
  forest: '#122017',
  paper: '#f6f8f7',
  white: '#ffffff',
  muted: '#4d5c53',
  signal: '#38e07b',
  deep: '#0d7a3f',
  track: '#e6ece8',
  error: '#c2410c',
} as const;

/** Tooltip that warms up: the first one waits, neighbours open instantly. Plain element until mounted. */
export const Tip: React.FC<{ content: ReactNode; shortcut?: ReactNode; side?: 'top' | 'bottom' | 'left' | 'right'; children: React.ReactElement<Record<string, unknown>> }> = ({ content, shortcut, side = 'top', children }) => (
  <Client fallback={children}>
    <MWarmTooltip content={content} shortcut={shortcut} side={side} surfaceColor={MC.ink} inkColor={MC.paper} size="sm">
      {children}
    </MWarmTooltip>
  </Client>
);
