import React from 'react';

type Props = {
  /** Short line under the faces. */
  line?: string;
  className?: string;
};

/**
 * Compact founder photos for contact and CTA areas — faces build trust.
 */
const FounderFaces: React.FC<Props> = ({
  line = 'Haseeb and Siddique read every brief. No account manager in between.',
  className = '',
}) => (
  <div className={`v3-faces ${className}`.trim()}>
    <div className="v3-faces-row" aria-hidden="true">
      <span className="v3-faces-img v3-faces-h" />
      <span className="v3-faces-img v3-faces-s" />
    </div>
    <div className="v3-faces-copy">
      <p className="v3-faces-names">
        <span className="sr-only">Founders: </span>
        Muhammad Haseeb · Muhammad Siddique
      </p>
      <p className="v3-faces-line">{line}</p>
    </div>
  </div>
);

export default FounderFaces;
