import React, { Suspense, lazy, useEffect, useState, type ReactNode } from 'react';
import { CLIENT } from '../../data/siteFlags';
import { MC } from '../bits/Micro';

const HoloCard = lazy(() => import('../HoloCard'));
const Folder = lazy(() => import('../Folder'));

function useWide(): boolean {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    setOk(window.matchMedia('(min-width: 861px) and (prefers-reduced-motion: no-preference)').matches);
  }, []);
  return ok;
}

/** Foil tilt card for a founder portrait. */
export const HoloPortrait: React.FC<{ src: string; alt: string; fallback: ReactNode }> = ({ src, alt, fallback }) =>
  useWide() ? (
    <Suspense fallback={fallback}>
      <div className="v3-holo">
        <HoloCard image={src} alt={alt} width={360} radius={12} intensity={0.1} edgeSparkle={0} frame={0} glare={0.2} foilColor={MC.signal} tiltMax={8} idle={false} />
      </div>
    </Suspense>
  ) : (
    <>{fallback}</>
  );

/** The case-study screens, filed in a folder you can open. */
export const ScreenFolder: React.FC = () =>
  useWide() ? (
    <Suspense fallback={null}>
      <div className="v3-folder">
        <Folder
          label={`${CLIENT.salesLabel} screens`}
          color={MC.forest}
          theme="light"
          size={1.4}
          items={[
            { title: 'Admin overview', image: '/assets/work/pafood-overview.webp', alt: `${CLIENT.salesLabel} admin console overview` },
            { title: 'Analytics', image: '/assets/work/pafood-analytics.webp', alt: `${CLIENT.salesLabel} analytics screen` },
          ]}
        />
      </div>
    </Suspense>
  ) : null;
