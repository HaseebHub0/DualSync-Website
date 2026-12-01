import React from 'react';

type Props = {
  letters: string;
  label: string;
  className?: string;
};

/** Initials tile — used when photos are not cleared for public use. */
const Monogram: React.FC<Props> = ({ letters, label, className = '' }) => (
  <div className={`v3-mono ${className}`.trim()} role="img" aria-label={label}>
    <span aria-hidden="true">{letters}</span>
  </div>
);

export default Monogram;
