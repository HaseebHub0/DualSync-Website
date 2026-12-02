import React from 'react';
import { Link } from 'react-router-dom';
import { Em } from './Type';
import { SHOW_FOUNDER_VIDEO } from '../../data/siteFlags';
import { TEAM } from '../../data/team';
import { TiltPhoto } from './Showcase2';

/**
 * People strip: founder + brand lead. Zahid is not a cofounder.
 * Video slot stays hidden until SHOW_FOUNDER_VIDEO is flipped.
 */
const MeetFounders: React.FC = () => {
  const { haseeb, zahid } = TEAM;

  return (
    <section className="v3-sec v3-founders-sec" aria-labelledby="meet-founders-h">
      <div className="sx-wrap">
        <div className="sx-label">The people you talk to</div>
        <h2 className="sx-h2" id="meet-founders-h">
          Meet the <Em>team.</Em>
        </h2>
        <p className="v3-founders-lead">
          Muhammad Haseeb, the founder, scopes and ships the systems. Zahid Rahim leads brand and graphic design —
          identity, packaging and print — so look and product land under one roof.
        </p>

        <div className="v3-founders-row">
          <article className="v3-founder-card">
            <TiltPhoto src="/assets/haseeb-v2-720.webp" alt={haseeb.name} fallback={<div className="sx-founder-img sx-fimg-has v3-founder-avatar" role="img" aria-label={haseeb.name} />} />
            <h3 className="v3-founder-name">{haseeb.name}</h3>
            <p className="v3-founder-role">{haseeb.role}</p>
          </article>
          <article className="v3-founder-card">
            <TiltPhoto src="/assets/zahid-720.webp" alt={zahid.name} fallback={<div className="sx-founder-img sx-fimg-zah v3-founder-avatar" role="img" aria-label={zahid.name} />} />
            <h3 className="v3-founder-name">{zahid.name}</h3>
            <p className="v3-founder-role">{zahid.role}</p>
          </article>
        </div>

        {SHOW_FOUNDER_VIDEO && (
          <div className="v3-founder-video">
            <div className="v3-founder-video-frame">
              <iframe
                title="Meet DualSync — 60 second intro"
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
          <Link to="/about" className="v3-inline-link">
            More about the team
          </Link>
        </p>
      </div>
    </section>
  );
};

export default MeetFounders;
