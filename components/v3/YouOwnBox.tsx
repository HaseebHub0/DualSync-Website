import React from 'react';

type Props = {
  /** Optional extra line for a specific product. */
  note?: string;
  /** Show Roman Urdu heading for Pakistan-facing pages. */
  urdu?: boolean;
  className?: string;
};

const ITEMS = [
  { k: 'Code', p: 'Source in your repo. You can leave with everything.' },
  { k: 'Data', p: 'Your customers, orders and history stay yours.' },
  { k: 'Hosting', p: 'Accounts in your name — cloud or your server — we run them for you if you want.' },
] as const;

/**
 * Small ownership box for service pages. Honest: code, data, hosting.
 */
const YouOwnBox: React.FC<Props> = ({ note, urdu = false, className = '' }) => (
  <aside className={`v3-own ${className}`.trim()} aria-labelledby="you-own-h">
    <div className="v3-own-k">{urdu ? 'Aap kya own karenge' : 'What you will own'}</div>
    <h3 className="v3-own-h" id="you-own-h">
      {urdu ? 'Code, data aur hosting — aap ke naam par.' : 'Code, data and hosting — in your name.'}
    </h3>
    <ul className="v3-own-list">
      {ITEMS.map((i) => (
        <li key={i.k}>
          <strong>{i.k}</strong>
          <span>{i.p}</span>
        </li>
      ))}
    </ul>
    {note && <p className="v3-own-note">{note}</p>}
  </aside>
);

export default YouOwnBox;
