import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../../components/v3/Nav';
import Footer from '../../components/v3/Footer';
import Icon from '../../components/v3/Icon';
import Illo from '../../components/v3/Illo';
import TeamLinks from '../../components/v3/TeamLinks';
import { Hl, Em, Note } from '../../components/v3/Type';
import { useSEO } from '../../hooks/useSEO';
import { seoProps } from '../../data/seo';
import { useV3Motion } from '../../hooks/useV3Motion';
import { TEAM } from '../../data/team';
import { CrewGrid } from '../../components/v3/Showcase3';
import { HoloPortrait } from '../../components/v3/Showcase4';

const About: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  useSEO(seoProps('/about'));
  useV3Motion(root);

  const { haseeb, siddique, zahid, sajid, kiran } = TEAM;

  return (
    <div ref={root} className="sx-page">
      <section className="sx-ph">
        <Nav />
        <div className="sx-ph-ring sx-ph-ring-a" />
        <div className="sx-ph-ring sx-ph-ring-b" />
        <div className="sx-ph-inner">
          <div className="sx-ph-label">The team</div>
          <h1 className="sx-ph-title">
            Founder-led. <span className="sx-green">Brand to systems.</span>
          </h1>
          <p className="sx-ph-lead">
            You talk to the people doing the work — engineering, brand, 3D and social — from the first call to launch
            day. One roof for the stack a business actually runs on.
          </p>
        </div>
      </section>

      <section className="sx-paper">
        <div className="sx-wrap sx-founders">
          <div className="sx-founder sx-reveal">
            <HoloPortrait src="/assets/haseeb-v2-720.webp" alt={haseeb.name} fallback={<div className="sx-founder-img sx-fimg-has" role="img" aria-label={haseeb.name} />} />
            <div className="sx-founder-name">{haseeb.name}</div>
            <div className="sx-founder-role">{haseeb.role}</div>
            <p className="sx-founder-p">{haseeb.blurb}</p>
            <TeamLinks links={haseeb.links} name={haseeb.name} />
          </div>
          <div className="sx-founder sx-founder-low sx-reveal">
            <HoloPortrait src="/assets/zahid-720.webp" alt={zahid.name} fallback={<div className="sx-founder-img sx-fimg-zah" role="img" aria-label={zahid.name} />} />
            <div className="sx-founder-name">{zahid.name}</div>
            <div className="sx-founder-role">{zahid.role}</div>
            <p className="sx-founder-p">{zahid.blurb}</p>
            <TeamLinks links={zahid.links} name={zahid.name} />
          </div>
        </div>

        <div className="sx-wrap sx-crew">
          <div className="sx-label">With</div>
          <CrewGrid fallback={
          <div className="sx-crew-row v3-crew-three">
            {(
              [
                { member: siddique, face: 'sx-cimg-sid' },
                { member: sajid, face: 'sx-cimg-saj' },
                { member: kiran, face: 'sx-cimg-kir' },
              ] as const
            ).map(({ member, face }) => (
              <div key={member.id} className="sx-crew-i sx-reveal">
                <div className={`sx-crew-img ${face}`} role="img" aria-label={member.name} />
                <div>
                  <div className="sx-crew-name">{member.name}</div>
                  <div className="sx-crew-role">{member.role}</div>
                  {member.blurb && <p className="sx-crew-bio">{member.blurb}</p>}
                  <TeamLinks links={member.links} name={member.name} />
                </div>
              </div>
            ))}
          </div>
          } />
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">How we work</div>
          <h2 className="sx-h2">
            Five <Hl>principles.</Hl>
            <Note>Written down, kept</Note>
          </h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-5 v3-cell-mist">
              <span className="v3-cell-ic">
                <Icon name="spark" />
              </span>
              <div className="v3-cell-t">AI-accelerated, human-decided.</div>
              <p className="v3-cell-p">We use AI to move fast and people to decide what is right.</p>
            </div>
            <div className="v3-cell v3-c-7 v3-r-2 v3-cell-big v3-cell-white">
              <Illo name="stack" />
              <div className="v3-cell-t">Data layers that hold.</div>
              <p className="v3-cell-p">The schema comes first, because everything else sits on it.</p>
            </div>
            <div className="v3-cell v3-c-5 v3-cell-sky">
              <span className="v3-cell-ic">
                <Icon name="person" />
              </span>
              <div className="v3-cell-t">You talk to the builder.</div>
              <p className="v3-cell-p">No relay, no lost context, no account managers.</p>
            </div>
            <div className="v3-cell v3-c-5">
              <span className="v3-cell-ic">
                <Icon name="calendar" />
              </span>
              <div className="v3-cell-t">Weekly and clickable.</div>
              <p className="v3-cell-p">A working build every Friday, not a status report.</p>
            </div>
            <div className="v3-cell v3-c-7 v3-cell-mist">
              <span className="v3-cell-ic">
                <Icon name="globe" />
              </span>
              <div className="v3-cell-t">Remote, and deliberate about it.</div>
              <p className="v3-cell-p">
                Based in Rawalpindi, working with clients worldwide since 2025. Long stretches of deep work, short sharp
                calls, everything written down.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sx-cta-sec">
        <div className="sx-ring sx-ring-l" />
        <div className="sx-ring sx-ring-r" />
        <div className="sx-cta-inner">
          <div className="sx-label sx-label-ink">Meet us</div>
          <h2 className="sx-cta-title">
            Talk to the people who <Em>build it.</Em>
          </h2>
          <p className="sx-cta-p">Tell us what you need built. A founder replies within one business day.</p>
          <Link to="/contact" className="sx-btn-ink">
            Start a project<span className="sx-btn-dot-g">→</span>
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default About;
