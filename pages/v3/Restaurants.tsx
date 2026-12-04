import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../../components/v3/Nav';
import Footer from '../../components/v3/Footer';
import FaqList from '../../components/v3/FaqList';
import Week0Offer from '../../components/v3/Week0Offer';
import YouOwnBox from '../../components/v3/YouOwnBox';
import CommissionCalc from '../../components/v3/CommissionCalc';
import RestaurantLeadForm from '../../components/v3/RestaurantLeadForm';
import TeamLinks from '../../components/v3/TeamLinks';
import { Em, Hl } from '../../components/v3/Type';
import { useSEO } from '../../hooks/useSEO';
import { seoProps } from '../../data/seo';
import { useV3Motion } from '../../hooks/useV3Motion';
import { CLIENT, SHOW_CRAFT_PORTFOLIO, SHOW_PRICES } from '../../data/siteFlags';
import { TEAM } from '../../data/team';
import { track } from '../../lib/analytics';
import {
  COMMISSION_WA,
  PACKAGES,
  RESTAURANT_FAQ,
  WA_DISPLAY,
  restaurantsWaHref,
} from '../../data/restaurants';
import { BitsAurora, BitsBlurLine, BitsRise, BitsSpecularLink } from '../../components/bits/DualSyncBits';


const ECO = [
  {
    layer: 'Look',
    member: TEAM.zahid,
    deliverable: 'Identity, menu design, packaging and in-store print',
    roleOverride: 'Senior graphic and brand designer, 10+ years',
  },
  {
    layer: 'Crave',
    member: TEAM.sajid,
    deliverable: '3D dish and product renders, motion menus, launch reels',
  },
  {
    layer: 'Order',
    member: TEAM.haseeb,
    whoLabel: 'Muhammad Haseeb and Muhammad Siddique',
    roleOverride: 'Founder, full-stack, and backend',
    deliverable: 'Own website, app, POS / KDS, and WhatsApp ordering built to order',
    links: TEAM.haseeb.links,
  },
  {
    layer: 'Return',
    member: TEAM.kiran,
    whoLabel: 'Kiran',
    deliverable: 'Content calendar, Meta ads, loyalty pushes, repeat-order campaigns',
  },
] as const;

/**
 * Restaurant / café / bakery vertical. Demo store is placeholder until built.
 * No server-side lead storage. Prices gated by SHOW_PRICES.
 */
const Restaurants: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  useSEO(seoProps('/restaurants'));
  useV3Motion(root);

  return (
    <div ref={root} className="sx-page v3-rest-page">
      <section className="sx-ph v3-rest-hero">
        <BitsAurora className="v3-bits-aurora v3-bits-aurora-rest" />
        <Nav />
        <div className="sx-ph-ring sx-ph-ring-a" />
        <div className="sx-ph-ring sx-ph-ring-b" />
        <div className="v3-rest-hero-grid">
          <div className="v3-rest-hero-copy">
            <div className="sx-ph-label">For restaurants, cafés, bakeries and food brands</div>
            <h1 className="sx-ph-title v3-rest-hero-title">
              Own your brand. <span className="sx-green">Own your orders.</span>
            </h1>
            <BitsBlurLine
              className="sx-ph-lead v3-bits-blur-line"
              text="Brand identity, 3D food visuals, your own ordering website, app and POS, and the social team that brings customers back. One team in Rawalpindi, working across Pakistan."
            />
            <div className="v3-offer-cta">
              <BitsSpecularLink
                href="#lead"
                size="lg"
                onClick={() => track('cta_click', 'Restaurants: commission check hero')}
              >
                Get a free commission check
              </BitsSpecularLink>
              <a href="#proof" className="v3-inline-link v3-rest-hero-sec">
                See the demo store <span className="v3-demo-tag">Demo</span>
              </a>
            </div>
            <ul className="v3-promise-pills" aria-label="Our promises">
              <li>Fixed quote in week 1</li>
              <li>Working build every Friday</li>
              <li>You own the code</li>
            </ul>
          </div>
          <div className="v3-rest-hero-visual">
            <div className="v3-rest-device">
              <span className="v3-demo-tag v3-rest-device-badge">Demo</span>
              <div className="v3-rest-device-chrome" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <img
                src="/images/restaurants/demo-store.png"
                width={720}
                height={480}
                alt="Demo restaurant ordering screen, labelled Demo"
                loading="eager"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const fallback = e.currentTarget.nextElementSibling;
                  if (fallback instanceof HTMLElement) fallback.hidden = false;
                }}
              />
              <div className="v3-rest-demo-ph" hidden>
                <span className="v3-demo-tag">Demo</span>
                <p>Demo restaurant ordering screen — asset placeholder until the demo store ships.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sx-paper v3-rest-commission">
        <div className="sx-wrap">
          <div className="v3-rest-comm-head">
            <div className="sx-label">The commission problem</div>
            <h2 className="sx-statement">
              You pay for the same customer <Hl>again and again.</Hl>
            </h2>
            <p className="v3-prose">
              Foodpanda&apos;s CEO told Dawn in 2025 the average commission is about 25%. That&apos;s fair for a new
              customer. On the tenth order from the same family, it&apos;s rent.
            </p>
            <ul className="v3-rest-sources">
              <li>
                Reported average ~25%, varies with volume:{' '}
                <a href="https://www.dawn.com/news/1941812" target="_blank" rel="noopener noreferrer">
                  Dawn, 14 Sep 2025
                </a>
              </li>
              <li>
                Earlier four-tier range of about 22–30%, with single-branch restaurants often in the highest tier:{' '}
                <a href="https://www.dawn.com/news/1652493" target="_blank" rel="noopener noreferrer">
                  Dawn, 17 Oct 2021
                </a>
              </li>
              <li>
                Foodpanda does not publish a single public rate; the exact package is shown at sign-up:{' '}
                <a
                  href="https://partner.foodpanda.pk/en?countryIsoCode=PK&language=en_US"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  partner.foodpanda.pk
                </a>
              </li>
            </ul>
          </div>

          <BitsRise className="v3-rest-compare-rise">
            <div className="v3-rest-compare" role="group" aria-label="Commission comparison for a PKR 1,000 order">
              <article className="v3-rest-compare-col v3-rest-compare-agg v3-tile-lift">
                <div className="v3-rest-compare-k">Aggregator order</div>
                <div className="v3-rest-compare-sub">Reported 25%</div>
                <dl>
                  <div>
                    <dt>Commission to the platform</dt>
                    <dd>PKR 250</dd>
                  </div>
                  <div>
                    <dt>Left for the restaurant</dt>
                    <dd>PKR 750</dd>
                  </div>
                </dl>
              </article>
              <article className="v3-rest-compare-col v3-rest-compare-own v3-tile-lift">
                <div className="v3-rest-compare-k">Direct on your site</div>
                <div className="v3-rest-compare-sub">No DualSync commission</div>
                <dl>
                  <div>
                    <dt>Commission to the platform</dt>
                    <dd>PKR 0 from DualSync</dd>
                  </div>
                  <div>
                    <dt>Left for the restaurant</dt>
                    <dd>PKR 1,000, minus any payment-provider fee</dd>
                  </div>
                </dl>
              </article>
            </div>
          </BitsRise>
          <p className="v3-rest-compare-cap">
            Illustration only, using the 25% average reported to Dawn in 2025. Your rate is set in your own aggregator
            agreement. Payment providers charge their own fees on card or wallet payments. DualSync does not take a
            per-order commission.
          </p>

          <div className="v3-rest-calc-panel">
            <div className="sx-label">Commission check</div>
            <h2 className="sx-h2">
              Run it with <Em>your numbers.</Em>
            </h2>
            <CommissionCalc />
          </div>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper v3-rest-lead" id="lead">
        <div className="sx-wrap v3-rest-lead-inner">
          <div className="sx-label">Free commission check</div>
          <h2 className="sx-h2">
            Get a free <Em>commission check.</Em>
          </h2>
          <p className="v3-prose">
            Answer a few questions. We&apos;ll open WhatsApp with a message ready to send. Nothing is saved on our
            server.
          </p>
          <RestaurantLeadForm />
          <div className="v3-offer-cta v3-rest-lead-cta">
            <a
              href={COMMISSION_WA}
              className="sx-btn-ink"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('cta_click', 'Restaurants: WA after form')}
            >
              Message on WhatsApp<span className="sx-btn-dot-g" />
            </a>
          </div>
        </div>
      </section>

      <section className="sx-dark v3-rest-eco">
        <div className="sx-wrap">
          <div className="v3-rest-eco-head">
            <div className="sx-label sx-label-ink">The ecosystem</div>
            <h2 className="sx-h2 v3-rest-eco-title">
              One roof. Four crafts. <Em>Zero handoffs.</Em>
            </h2>
            <p className="v3-rest-eco-line">
              You talk to the people doing the work. One WhatsApp group from kickoff to launch day.
            </p>
          </div>
          <div className="v3-rest-eco-rail" role="list">
            {ECO.map((c, i) => {
              const who = 'whoLabel' in c && c.whoLabel ? c.whoLabel : c.member.name;
              const role = 'roleOverride' in c && c.roleOverride ? c.roleOverride : c.member.role;
              const links = 'links' in c && c.links ? c.links : c.member.links;
              return (
                <React.Fragment key={c.layer}>
                  {i > 0 && <div className="v3-rest-eco-join" aria-hidden="true" />}
                  <article className="v3-rest-eco-card" role="listitem">
                    <div
                      className={`v3-rest-eco-face ${
                        c.member.id === 'zahid'
                          ? 'sx-cimg-zah'
                          : c.member.id === 'sajid'
                            ? 'sx-cimg-saj'
                            : c.member.id === 'kiran'
                              ? 'sx-cimg-kir'
                              : 'sx-cimg-has'
                      }`}
                      role="img"
                      aria-label={who}
                    />
                    <div className="v3-rest-eco-layer">{c.layer}</div>
                    <h3 className="v3-rest-eco-who">{who}</h3>
                    <div className="v3-rest-eco-role">{role}</div>
                    <p>{c.deliverable}</p>
                    <TeamLinks links={links} name={who} className="v3-team-links-on-dark" />
                  </article>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </section>

      <section className="v3-sec v3-rest-packs-sec" id="packages">
        <div className="sx-wrap">
          <div className="sx-label">Packages</div>
          <h2 className="sx-h2">
            Launch, Growth, <Em>Empire.</Em>
          </h2>
          <p className="v3-prose">
            Timelines are estimates, confirmed in your quote. Ad spend, hardware, domain, payment-gateway and app-store
            fees are billed separately.
          </p>
          <div className="v3-rest-packs">
            {PACKAGES.map((p) => (
              <article key={p.name} className="v3-rest-pack">
                <div className="v3-rest-pack-k">{p.name}</div>
                <h3 className="v3-rest-pack-h">{p.forWho}</h3>
                {SHOW_PRICES && (
                  <div className="v3-rest-price">
                    <span className="v3-demo-tag">Estimate</span>
                    <div>{p.oneTime}</div>
                    <div>{p.monthly}</div>
                  </div>
                )}
                <ul>
                  {p.includes.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <p className="v3-rest-pack-time">{p.timeline}</p>
                {!SHOW_PRICES && (
                  <p className="v3-flow-note">Fixed quote after week one, before any build starts.</p>
                )}
                <a
                  href={restaurantsWaHref(`Hi DualSync, I'd like a fixed quote for the ${p.name} restaurant package.`)}
                  className="sx-btn-ink"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('cta_click', `Restaurants package: ${p.name}`)}
                >
                  Get a fixed quote<span className="sx-btn-dot-g" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <YouOwnBox note="Ordering site, app and data stay in your accounts. We can run hosting for you if you want." />
        </div>
      </section>

      <section className="v3-sec v3-sec-paper" id="proof">
        <div className="sx-wrap">
          <div className="sx-label">Proof</div>
          <h2 className="sx-h2">
            What we can show you <Em>today.</Em>
          </h2>
          <p className="v3-prose">
            Our first restaurant case studies are in progress. We would rather say that plainly than invent a track
            record.
          </p>
          <div className="v3-bento">
            <div className="v3-cell v3-c-6 v3-cell-white v3-tile-lift">
              <div className="v3-cell-t">Engineering proof</div>
              <p className="v3-cell-p">
                PaFood: a 7-module FMCG sales system with offline booking and sync. {CLIENT.erp} for {CLIENT.legal}.{' '}
                <Link to="/pafood-case-study" className="v3-inline-link">
                  {CLIENT.proofLink}
                </Link>
              </p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-mist v3-tile-lift">
              <div className="v3-cell-t">
                Demo store <span className="v3-demo-tag">Demo</span>
              </div>
              <p className="v3-cell-p">
                A designed demo restaurant, labelled Demo on every screen, that you can walk through. A clickable demo
                store is in progress, and will be marked Demo on every screen.
              </p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-sky v3-tile-lift">
              <div className="v3-cell-t">Craft portfolio</div>
              <p className="v3-cell-p">
                {SHOW_CRAFT_PORTFOLIO ? (
                  <>
                    Branding by{' '}
                    <a
                      href={TEAM.zahid.links.behance}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="v3-inline-link"
                    >
                      Zahid on Behance
                    </a>
                    . 3D by{' '}
                    <a
                      href={TEAM.sajid.links.behance}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="v3-inline-link"
                    >
                      Sajid on Behance
                    </a>
                    .
                  </>
                ) : (
                  'Brand identity, packaging and menus by Zahid Rahim. 3D renders and motion by Sajid Rahim.'
                )}
              </p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white v3-tile-lift">
              <div className="v3-cell-t">Pilot offer</div>
              <p className="v3-cell-p">
                We are taking a small number of first restaurant, café or bakery projects at a reduced build price, in
                exchange for a written case study and permission to share results. No pressure and no deadline. If that
                is useful, say so on WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Questions</div>
          <h2 className="sx-h2">
            Questions people ask <Em>first.</Em>
          </h2>
          <FaqList items={RESTAURANT_FAQ} />
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <Week0Offer />
        </div>
      </section>

      <section className="sx-cta-sec">
        <div className="sx-ring sx-ring-l" />
        <div className="sx-ring sx-ring-r" />
        <div className="sx-cta-inner">
          <div className="sx-label sx-label-ink">Restaurants</div>
          <h2 className="sx-cta-title">
            Find out what commission <Em>costs you.</Em>
          </h2>
          <p className="sx-cta-p">
            A 45-minute call with the founder, or a message on WhatsApp. We will work from your numbers, not a pitch
            deck.
          </p>
          <p className="sx-cta-p">
            WhatsApp {WA_DISPLAY} ·{' '}
            <a href="mailto:contact@dualsyncagency.com" className="v3-inline-link v3-cta-alt">
              contact@dualsyncagency.com
            </a>
          </p>
          <a
            href={COMMISSION_WA}
            className="sx-btn-ink"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('cta_click', 'Restaurants final WhatsApp')}
          >
            Message on WhatsApp<span className="sx-btn-dot-g" />
          </a>
          <a href="mailto:contact@dualsyncagency.com" className="v3-inline-link v3-cta-alt">
            Email us
          </a>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Restaurants;
