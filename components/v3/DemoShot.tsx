import React from 'react';

type Props = {
  /** Window chrome title, e.g. "Sales system · Admin overview". */
  title: string;
  /** Extra class on the figure (e.g. sx-dash-wide). */
  className?: string;
  /** Aspect hint for layout; default matches existing 1600×922 shots. */
  wide?: boolean;
};

/**
 * Placeholder for screenshots that must not show live client metrics.
 * TODO(Haseeb): replace each instance with a demo-data .webp once Studio has frames.
 */
const DemoShot: React.FC<Props> = ({ title, className = '', wide }) => (
  <figure className={`sx-dash v3-shot v3-demo-shot ${wide ? 'sx-dash-wide' : ''} ${className}`.trim()}>
    <div className="sx-dash-top">
      <span className="sx-dash-dot" />
      <span className="sx-dash-dot" />
      <span className="sx-dash-dot" />
      <span className="sx-dash-title">{title}</span>
    </div>
    {/* TODO(Haseeb): drop in demo-data screenshot — no real totals, no +171%, no unblurred live metrics */}
    <div
      className="v3-demo-shot-body"
      role="img"
      aria-label="Demo data screenshot — to be replaced"
    >
      <span className="v3-demo-shot-label">Demo data screenshot — to be replaced</span>
    </div>
  </figure>
);

export default DemoShot;
