import React, { useState } from 'react';
import { track } from '../../lib/analytics';
import {
  INTL_REGIONS,
  WEEK0_CALENDAR_URL,
  WEEK0_EMAIL,
  WEEK0_WA,
} from '../../data/booking';
import { Client, MC, MRubberSegment } from '../bits/Micro';

type Variant = 'card' | 'inline' | 'cta';

type Props = {
  variant?: Variant;
  /** Extra class on the outer wrapper. */
  className?: string;
};

/**
 * Free Week 0 call offer: Pakistan → WhatsApp; UK/US/UAE/Canada/Australia → calendar
 * (or email until VITE_BOOKING_URL is set).
 */
const Week0Offer: React.FC<Props> = ({ variant = 'card', className = '' }) => {
  const [region, setRegion] = useState<'pk' | 'intl'>('pk');
  const calendarHref = WEEK0_CALENDAR_URL || WEEK0_EMAIL;
  const calendarLabel = WEEK0_CALENDAR_URL
    ? 'Book Week 0 on the calendar'
    : 'Email to book Week 0';

  return (
    <div className={`v3-week0 v3-week0-${variant} ${className}`.trim()}>
      <div className="v3-week0-k">Free · Week 0</div>
      <h3 className="v3-week0-t">A 45-minute call with the founder</h3>
      <p className="v3-week0-p">
        We ask what is breaking, who it hurts, and whether software is even the right next step.
        Sometimes the honest answer is that you do not need us yet.
      </p>

      <fieldset className="v3-week0-regions">
        <legend className="sr-only">Where are you based?</legend>
        <Client
          fallback={
        <div className="v3-week0-tabs" role="tablist" aria-label="Your region">
          <button
            type="button"
            role="tab"
            aria-selected={region === 'pk'}
            className="v3-week0-tab"
            onClick={() => setRegion('pk')}
          >
            Pakistan
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={region === 'intl'}
            className="v3-week0-tab"
            onClick={() => setRegion('intl')}
          >
            {INTL_REGIONS.join(' · ')}
          </button>
        </div>
          }
        >
          <div className="v3-week0-seg">
            <MRubberSegment
              items={[
                { value: 'pk', label: 'Pakistan' },
                { value: 'intl', label: 'Outside Pakistan' },
              ]}
              value={region}
              onChange={(v) => setRegion(v as 'pk' | 'intl')}
              aria-label="Your region"
              trackColor={MC.track}
              thumbColor={MC.ink}
              textColor={MC.muted}
              activeTextColor={MC.paper}
              size="md"
              radius={999}
            />
          </div>
        </Client>
      </fieldset>

      {region === 'pk' ? (
        <a
          href={WEEK0_WA}
          className="sx-btn-ink v3-week0-btn"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('cta_click', 'Week 0 WhatsApp Pakistan')}
        >
          WhatsApp for Week 0
          <span className="sx-btn-dot-g" />
        </a>
      ) : (
        <a
          href={calendarHref}
          className="sx-btn-ink v3-week0-btn"
          target={WEEK0_CALENDAR_URL ? '_blank' : undefined}
          rel={WEEK0_CALENDAR_URL ? 'noopener noreferrer' : undefined}
          onClick={() =>
            track(
              'cta_click',
              WEEK0_CALENDAR_URL ? 'Week 0 calendar intl' : 'Week 0 email intl',
            )
          }
        >
          {calendarLabel}
          <span className="sx-btn-dot-g" />
        </a>
      )}

      <p className="v3-week0-note">
        {region === 'pk'
          ? 'Opens WhatsApp with a Week 0 message ready to send.'
          : `${INTL_REGIONS.join(', ')}: ${
              WEEK0_CALENDAR_URL
                ? 'opens our booking calendar for your timezone.'
                : 'opens an email to book Week 0 until our public calendar link is live.'
            }`}
      </p>
    </div>
  );
};

export default Week0Offer;
