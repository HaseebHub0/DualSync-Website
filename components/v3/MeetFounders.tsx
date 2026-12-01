import React from 'react';
import { Link } from 'react-router-dom';
import { Em } from './Type';
import { SHOW_FOUNDER_VIDEO } from '../../data/siteFlags';

/**
 * Honest “meet the founders” strip. Video slot stays hidden until
 * SHOW_FOUNDER_VIDEO is flipped and a real 60s embed URL is set.
 */
const MeetFounders: React.FC = () => (
  <section className="v3-sec v3-founders-sec" aria-labelledby="meet-founders-h">
    <div className="sx-wrap">
      <div className="sx-label">The people you talk to</div>
      <h2 className="sx-h2" id="meet-founders-h">
        Meet the <Em>founders.</Em>
      </h2>
      <p className="v3-founders-lead">
        Muhammad Haseeb, the founder, scopes and ships the work with a small team — brand, 3D, social and backend — and no account-manager handoff.
      </p>

      <div className="v3-founders-row">
        <article className="v3-founder-card">
          <div className="sx-founder-img sx-fimg-has v3-founder-avatar" role="img" aria-label="Muhammad Haseeb" />
          <h3 className="v3-founder-name">Muhammad Haseeb</h3>
          <p className="v3-founder-role">Founder &amp; CEO</p>
        </article>
        <article className="v3-founder-card">
          <div className="sx-founder-img sx-fimg-sid v3-founder-avatar" role="img" aria-label="Muhammad Siddique" />
          <h3 className="v3-founder-name">Muhammad Siddique</h3>
          <p className="v3-founder-role">Backend developer</p>
        </article>
      </div>

      {SHOW_FOUNDER_VIDEO && (
        <div className="v3-founder-video">
          {/* Replace src when the 60s intro is ready. Keep labelled honestly. */}
          <div className="v3-founder-video-frame">
            <iframe
              title="Meet DualSync founders — 60 second intro"
              src=""
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <p className="v3-founder-video-cap">60-second intro — who builds your system.</p>
        </div>
      )}

      <p className="v3-founders-more">
        <Link to="/about" className="v3-inline-link">More about the team</Link>
      </p>
    </div>
  </section>
);

export default MeetFounders;
