import React from 'react';
import { Em, Hl } from './Type';

type Props = {
  /** Compact strip for hero/arc; full section for page body. */
  compact?: boolean;
  className?: string;
};

/**
 * Qualitative before → after for field orders. No invented metrics.
 */
const BeforeAfterOrders: React.FC<Props> = ({ compact = false, className = '' }) => {
  if (compact) {
    return (
      <div className={`v3-ba-compact ${className}`.trim()}>
        <div className="v3-ba-col v3-ba-before">
          <div className="v3-ba-k">Before</div>
          <div className="v3-ba-v">Paper slips</div>
          <div className="v3-ba-v">WhatsApp photos</div>
        </div>
        <div className="v3-ba-arrow" aria-hidden="true">→</div>
        <div className="v3-ba-col v3-ba-after">
          <div className="v3-ba-k">After</div>
          <div className="v3-ba-v">Orders in the app</div>
          <div className="v3-ba-v">Office sees them live</div>
        </div>
      </div>
    );
  }

  return (
    <section className={`v3-sec v3-ba-sec ${className}`.trim()} aria-labelledby="ba-orders-h">
      <div className="sx-wrap">
        <div className="sx-label">Before and after</div>
        <h2 className="sx-h2" id="ba-orders-h">
          How orders <Hl>used to arrive</Hl> — and how they arrive <Em>now.</Em>
        </h2>
        <p className="v3-prose">
          No invented percentages. Just the change in how work moves from the shop to head office.
        </p>
        <div className="v3-ba-grid">
          <div className="v3-ba-panel v3-ba-before">
            <div className="v3-ba-k">Before</div>
            <ul>
              <li>Orders on paper slips</li>
              <li>Photos and messages on WhatsApp</li>
              <li>Head office re-types every line</li>
              <li>Missing orders chased by phone</li>
            </ul>
          </div>
          <div className="v3-ba-panel v3-ba-after">
            <div className="v3-ba-k">After</div>
            <ul>
              <li>Booker enters the order on the phone</li>
              <li>Saved offline, syncs when signal returns</li>
              <li>Office sees it without re-typing</li>
              <li>A check desk can review before dispatch</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterOrders;
