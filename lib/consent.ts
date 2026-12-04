/**
 * Google Tag Manager, loaded only after the visitor accepts cookies.
 * Never loaded on /admin first visits, or for Do Not Track / Global Privacy Control.
 */
const GTM_ID = 'GTM-K3VRNCCM';
const KEY = 'ds-consent';

export type Consent = 'yes' | 'no';

type Win = Window & { dataLayer?: Record<string, unknown>[] };

let loaded = false;

export const privacySignal = () => {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.doNotTrack === '1' || nav.globalPrivacyControl === true;
};

export const readConsent = (): Consent | null => {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'yes' || v === 'no' ? v : null;
  } catch {
    return null;
  }
};

export function loadTagManager() {
  if (loaded || privacySignal() || location.pathname.startsWith('/admin')) return;
  loaded = true;
  const w = window as Win;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(s);
}

export function saveConsent(v: Consent) {
  try {
    localStorage.setItem(KEY, v);
  } catch {
    /* private mode: the choice lasts for this page only */
  }
  if (v === 'yes') loadTagManager();
}

/** Forget the choice and reload, so the banner asks again and Tag Manager stops. */
export function resetConsent() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* nothing stored */
  }
  location.reload();
}

/** Passes site events to Tag Manager once it is running. */
export function pushToTagManager(event: string, data: Record<string, unknown>) {
  if (loaded) (window as Win).dataLayer?.push({ event, ...data });
}
