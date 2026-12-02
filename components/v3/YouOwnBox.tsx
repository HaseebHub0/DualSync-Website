import React, { useEffect, useRef, useState } from 'react';
import { Client, MC, MSpringCheck } from '../bits/Micro';

type Props = {
  /** Optional extra line for a specific product. */
  note?: string;
  className?: string;
};

const ITEMS = [
  { k: 'Code', p: 'Source in your repo. You can leave with everything.' },
  { k: 'Data', p: 'Your customers, orders and history stay yours.' },
  { k: 'Hosting', p: 'Accounts in your name — cloud or your server — we run them for you if you want.' },
] as const;

/**
 * Small ownership box for service pages. Honest: code, data, hosting.
 * Each item ticks in (React Bits SpringCheck) the first time the box scrolls
 * into view. The ticks are decorative; the list text carries the meaning.
 */
const YouOwnBox: React.FC<Props> = ({ note, className = '' }) => {
  const ref = useRef<HTMLElement>(null);
  const [ticked, setTicked] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        ITEMS.forEach((_, i) => timers.push(window.setTimeout(() => setTicked(i + 1), 260 + i * 320)));
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <aside ref={ref} className={`v3-own ${className}`.trim()} aria-labelledby="you-own-h">
      <div className="v3-own-k">What you will own</div>
      <h3 className="v3-own-h" id="you-own-h">
        Code, data and hosting — in your name.
      </h3>
      <ul className="v3-own-list">
        {ITEMS.map((i, n) => (
          <li key={i.k}>
            <span className="v3-own-tick" aria-hidden="true">
              <Client fallback={<span className="v3-own-tick-box" />}>
                <MSpringCheck
                  checked={ticked > n}
                  disabled
                  strike="none"
                  ariaLabel={i.k}
                  color={MC.ink}
                  fillColor={MC.deep}
                  checkColor={MC.white}
                  boxSize={20}
                  boxRadius={6}
                  doneOpacity={1}
                />
              </Client>
            </span>
            <strong>{i.k}</strong>
            <span>{i.p}</span>
          </li>
        ))}
      </ul>
      {note && <p className="v3-own-note">{note}</p>}
    </aside>
  );
};

export default YouOwnBox;
