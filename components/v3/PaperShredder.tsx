import React, { useState } from 'react';
import { Client, MC, MShredder } from '../bits/Micro';

type Slip = { id: string; k: string; t: string };

/** Illustrative only: the paper habits the order booker app replaces (same list as the page copy). */
const SLIPS: Slip[] = [
  { id: 'slip', k: 'Paper slip', t: 'Shop #214 · 6 items · handwriting' },
  { id: 'photo', k: 'WhatsApp photo', t: 'Blurry order, sent at 9:40 pm' },
  { id: 'retype', k: 'Re-typed at night', t: 'Office copies every slip into Excel' },
  { id: 'missing', k: 'Missing slip', t: 'Route 7 · nobody knows' },
];

/**
 * “Drag the old way into the shredder” (React Bits Shredder). Decorative
 * teaser for the section below; without JS the list simply reads as text.
 */
const PaperShredder: React.FC = () => {
  const [left, setLeft] = useState(SLIPS.length);
  const list = (
    <ul className="v3-shred-list">
      {SLIPS.map((s) => (
        <li key={s.id} className="v3-shred-slip">
          <strong>{s.k}</strong>
          <span>{s.t}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section className="v3-sec v3-shred-sec" aria-labelledby="shred-h">
      <div className="sx-wrap v3-shred">
        <div className="v3-shred-copy">
          <h2 className="sx-h2" id="shred-h">
            {left > 0 ? 'Drag the old way into the shredder.' : 'That is the whole idea.'}
          </h2>
          <p className="v3-prose">
            {left > 0
              ? 'Paper slips, photos of orders and night-time re-typing. Pull a slip down into the slot, or focus one and press Delete.'
              : 'Every order is entered once, on the phone, at the shop. Nothing to re-type, nothing to lose.'}
          </p>
          <p className="v3-shred-note">Sample slips for illustration.</p>
        </div>
        <Client fallback={list}>
          <div className="v3-shred-box">
            <MShredder
              items={SLIPS}
              renderItem={(s: Slip) => (
                <div className="v3-shred-slip">
                  <strong>{s.k}</strong>
                  <span>{s.t}</span>
                </div>
              )}
              onShred={() => setLeft((n) => n - 1)}
              width={340}
              height={420}
              color={MC.ink}
              slitColor={MC.forest}
            />
          </div>
        </Client>
      </div>
    </section>
  );
};

export default PaperShredder;
