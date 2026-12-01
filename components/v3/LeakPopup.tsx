import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Em } from './Type';
import { track } from '../../lib/analytics';

const STORAGE_KEY = 'ds_leak_popup_until';
const COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000;
const MIN_DWELL_MS = 15_000;
const SKIP = new Set(['/leak-check', '/contact', '/restaurants']);

const WA_HREF = `https://wa.me/923107951063?text=${encodeURIComponent(
  'Hi DualSync, I saw the Leak Check prompt and would like to talk.',
)}`;

function cooledDown(): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return true;
    const until = Number(raw);
    return !Number.isFinite(until) || Date.now() > until;
  } catch {
    return true;
  }
}

function markShown() {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now() + COOLDOWN_MS));
  } catch {
    /* private mode — still show at most once this session via state */
  }
}

function isMobileViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;
}

/**
 * Exit-intent (desktop) or 60% scroll (mobile) prompt for the Sales Leak Check.
 * Client-only; never blocks crawlers (renders after mount). Max once / 7 days.
 */
const LeakPopup: React.FC = () => {
  const { pathname } = useLocation();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const shownRef = useRef(false);
  const readyRef = useRef(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    readyRef.current = false;
    const t = window.setTimeout(() => {
      readyRef.current = true;
    }, MIN_DWELL_MS);
    return () => window.clearTimeout(t);
  }, [pathname]);

  const tryOpen = useCallback(() => {
    if (shownRef.current || !readyRef.current) return;
    if (SKIP.has(pathname) || pathname.startsWith('/admin')) return;
    if (!cooledDown()) return;
    shownRef.current = true;
    markShown();
    setOpen(true);
    track('cta_click', 'Leak popup: shown');
  }, [pathname]);

  useEffect(() => {
    if (!mounted) return;
    if (SKIP.has(pathname) || pathname.startsWith('/admin')) {
      setOpen(false);
      return;
    }

    const onMouseOut = (e: MouseEvent) => {
      if (isMobileViewport()) return;
      if (e.relatedTarget != null) return;
      if (e.clientY > 0) return;
      tryOpen();
    };

    const onScroll = () => {
      if (!isMobileViewport()) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      if (window.scrollY / max >= 0.6) tryOpen();
    };

    document.addEventListener('mouseout', onMouseOut);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      document.removeEventListener('mouseout', onMouseOut);
      window.removeEventListener('scroll', onScroll);
    };
  }, [mounted, pathname, tryOpen]);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  if (!mounted || !open) return null;

  return (
    <div className="v3-leak-pop" role="presentation">
      <button
        type="button"
        className="v3-leak-pop-scrim"
        aria-label="Dismiss"
        onClick={() => setOpen(false)}
      />
      <div
        className="v3-leak-pop-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          ref={closeBtnRef}
          type="button"
          className="v3-leak-pop-x"
          aria-label="Close"
          onClick={() => setOpen(false)}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
        <h2 id={titleId} className="v3-leak-pop-h">
          Where are your orders <Em>leaking?</Em>
        </h2>
        <p className="v3-leak-pop-p">
          Take the 60-second Leak Check, or message us on WhatsApp.
        </p>
        <div className="v3-leak-pop-actions">
          <Link
            to="/leak-check"
            className="sx-btn-ink v3-leak-pop-primary"
            onClick={() => {
              setOpen(false);
              track('cta_click', 'Leak popup: take check');
            }}
          >
            Take the Leak Check
            <span className="sx-btn-dot-g" />
          </Link>
          <a
            href={WA_HREF}
            className="v3-leak-pop-wa"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              setOpen(false);
              track('cta_click', 'Leak popup: WhatsApp');
            }}
          >
            WhatsApp us
          </a>
        </div>
      </div>
    </div>
  );
};

export default LeakPopup;
