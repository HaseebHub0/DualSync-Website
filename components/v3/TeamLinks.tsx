import React from 'react';
import type { TeamLinks as Links } from '../../data/team';

type Props = {
  links: Links;
  name: string;
  className?: string;
};

/** Compact LinkedIn / Behance buttons. Only renders links that exist. */
const TeamLinks: React.FC<Props> = ({ links, name, className = '' }) => {
  const items: { label: string; href: string }[] = [];
  if (links.linkedin) items.push({ label: 'LinkedIn', href: links.linkedin });
  if (links.behance) items.push({ label: 'Behance', href: links.behance });
  if (!items.length) return null;

  return (
    <div className={`v3-team-links ${className}`.trim()}>
      {items.map((i) => (
        <a
          key={i.href}
          href={i.href}
          className="v3-team-link"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} on ${i.label} (opens in a new tab)`}
        >
          {i.label}
        </a>
      ))}
    </div>
  );
};

export default TeamLinks;
