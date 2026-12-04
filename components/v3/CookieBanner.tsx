import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { loadTagManager, privacySignal, readConsent, saveConsent, type Consent } from '../../lib/consent';

/** Client-only: renders nothing until mounted, so prerendered HTML is unaffected. */
const CookieBanner: React.FC = () => {
  const { pathname } = useLocation();
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    if (privacySignal()) return;
    const choice = readConsent();
    if (choice === 'yes') loadTagManager();
    else if (!choice) setAsk(true);
  }, []);

  if (!ask || pathname.startsWith('/admin')) return null;

  const choose = (v: Consent) => {
    saveConsent(v);
    setAsk(false);
  };

  return (
    <div className="v3-cookie" role="region" aria-label="Cookie choice">
      <p>
        May we use Google Analytics cookies to see how visitors find and use this site?{' '}
        <Link to="/privacy">Privacy policy</Link>
      </p>
      <div>
        <button type="button" onClick={() => choose('yes')}>Accept</button>
        <button type="button" onClick={() => choose('no')}>Decline</button>
      </div>
    </div>
  );
};

export default CookieBanner;
