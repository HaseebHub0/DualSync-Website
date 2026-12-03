import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../../components/v3/Nav';
import Footer from '../../components/v3/Footer';
import WorkflowViz from '../../components/v3/WorkflowViz';
import { FMCG_FLOW } from '../../data/workflows';
import Icon from '../../components/v3/Icon';
import Illo from '../../components/v3/Illo';
import { Hl, Em } from '../../components/v3/Type';
import { useSEO } from '../../hooks/useSEO';
import { seoProps } from '../../data/seo';
import { CLIENT } from '../../data/siteFlags';
import { useV3Motion } from '../../hooks/useV3Motion';
import PafoodTour from '../../components/v3/PafoodTour';
import { ScreenFolder } from '../../components/v3/Showcase4';

/* Rebuilt 1:1 from the Webflow export (dualsync-export.json → pages["/pafood-case-study"]). */
const PafoodCaseStudy: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  useSEO(seoProps('/pafood-case-study'));
  useV3Motion(root);

  return (
    <div ref={root} className="sx-page">
      <section className="sx-ph">
        <Nav />
        <div className="sx-ph-ring sx-ph-ring-a" />
        <div className="sx-ph-ring sx-ph-ring-b" />
        <div className="sx-ph-inner">
          <div className="sx-ph-label">Case study · {CLIENT.legalLabel}</div>
          <h1 className="sx-ph-title">From paper and WhatsApp to <span className="sx-green">one system.</span></h1>
          <p className="sx-ph-lead">How a 2-year partnership replaced scattered order slips with an ERP, a field app and a verification desk that all speak the same language.</p>
          <div className="sx-meta">
            <div className="sx-meta-i">
              <div className="sx-meta-l">Client</div>
              <div className="sx-meta-v">{CLIENT.legalMultanFmcg}</div>
            </div>
            <div className="sx-meta-i">
              <div className="sx-meta-l">Since</div>
              <div className="sx-meta-v">2025 — ongoing</div>
            </div>
            <div className="sx-meta-i">
              <div className="sx-meta-l">Built</div>
              <div className="sx-meta-v">Android app · Web admin · KPO</div>
            </div>
            <div className="sx-meta-i">
              <div className="sx-meta-l">Stack</div>
              <div className="sx-meta-v">React Native · Node · PostgreSQL</div>
            </div>
          </div>
        </div>
      </section>
      <section className="sx-paper">
        <div className="sx-wrap sx-split">
          <div className="sx-label">The problem</div>
          <h2 className="sx-statement">Order bookers wrote orders <Hl>on paper</Hl> and sent photos over WhatsApp. Head office re-typed every one, chased the missing ones, and had no view of where salesmen were or how close they were to target.</h2>
        </div>
      </section>
      <PafoodTour />
      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">What we built</div>
          <h2 className="sx-h2">Three parts, <Em>one core.</Em></h2>
          <ScreenFolder />
          <div className="v3-bento">
            <div className="v3-cell v3-c-6 v3-r-2 v3-cell-big v3-cell-mist">
              <Illo name="route" />
              <div className="v3-cell-k">Field</div>
              <div className="v3-cell-t">Order app</div>
              <p className="v3-cell-p">An Android app for order bookers and salesmen. Works offline, syncs when signal returns, tracks routes by GPS and shows daily targets.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="monitor" /></span>
              <div className="v3-cell-k">Management</div>
              <div className="v3-cell-t">Web admin</div>
              <p className="v3-cell-p">Orders, routes, targets and team performance in one place, by region and by salesman.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-sky">
              <span className="v3-cell-ic"><Icon name="check" /></span>
              <div className="v3-cell-k">Quality</div>
              <div className="v3-cell-t">KPO desk</div>
              <p className="v3-cell-p">Every order is verified before it reaches dispatch, so bad orders stop at the door.</p>
            </div>
          </div>
          <figure className="sx-dash v3-shot sx-dash-wide">
            <div className="sx-dash-top">
              <span className="sx-dash-dot" />
              <span className="sx-dash-dot" />
              <span className="sx-dash-dot" />
              <span className="sx-dash-title">{CLIENT.salesLabel} · Admin overview</span>
            </div>
            <img src="/assets/work/pafood-overview.webp" width={1600} height={922} loading="lazy" alt={`${CLIENT.salesLabel} admin console overview with sales performance, cash flow and revenue analytics`} />
          </figure>
          <figure className="sx-dash v3-shot sx-dash-wide">
            <div className="sx-dash-top">
              <span className="sx-dash-dot" />
              <span className="sx-dash-dot" />
              <span className="sx-dash-dot" />
              <span className="sx-dash-title">{CLIENT.salesLabel} · Analytics &amp; reports</span>
            </div>
            <img src="/assets/work/pafood-analytics.webp" width={1600} height={922} loading="lazy" alt={`${CLIENT.salesLabel} analytics and reports with period filters, booker day view and sales, cash and credit cards`} />
          </figure>
        </div>
      </section>
      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">Who uses it</div>
          <h2 className="sx-h2">Four roles, <Hl>one source of truth.</Hl></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-6 v3-cell-white">
              <div className="v3-cell-k">Order bookers</div>
              <p className="v3-cell-p">See the day&rsquo;s route and target, check in at each shop using GPS, and book the order on the phone. Everything is saved on the phone first, so a dead zone never costs an order.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <div className="v3-cell-k">Salesmen</div>
              <p className="v3-cell-p">Work from the same app and the same data, so the field team and the office never argue about which version is right.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <div className="v3-cell-k">The KPO desk</div>
              <p className="v3-cell-p">Reviews each order before it reaches dispatch. A wrong shop, a missing item or an unusual discount is caught at the desk, not at the customer&rsquo;s door.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <div className="v3-cell-k">Head office</div>
              <p className="v3-cell-p">A web admin for orders, routes, targets and team performance, filtered by region, branch or salesman, with reports that can be exported.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Built for the field</div>
          <h2 className="sx-h2">Where the signal <Em>comes and goes.</Em></h2>
          <p className="v3-prose">
            Order bookers work in markets, side streets and towns where the network is unreliable, so the app follows one
            rule: the phone is the first place a record lives, and the network is just how it travels. Visits and orders
            are written on the device before any network call is attempted. Each record carries an ID created on the
            handset, and the server accepts it exactly once, so a retry can never create a duplicate order.
          </p>
          <p className="v3-prose">
            Money is handled more carefully still. If the office has already closed the day, a payment entry is never
            dropped and never re-dated: it is held with its original time and shown to the booker, until a person at the
            office releases it. The full engineering story is in{' '}
            <Link to="/journal/offline-first-field-app-no-signal" className="v3-inline-link">{CLIENT.offlineJournalLink}</Link>.
          </p>
          <WorkflowViz flow={FMCG_FLOW} />
        </div>
      </section>
      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">How we worked</div>
          <h2 className="sx-h2">A partnership, <Hl>not a handover.</Hl></h2>
          <p className="v3-prose">
            We have worked with {CLIENT.legal} since 2025, and the systems are still in daily use and still being
            improved. The pieces were built on one shared core: the ERP, the field app, the web admin and the KPO desk
            all read the same records, which is why they stay consistent when a rule changes. We start every project
            the same way: a written scope and a fixed quote in week one, clickable screens in week two, and a working
            build to try every Friday from week three.
          </p>
        </div>
      </section>
      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">What we learned</div>
          <h2 className="sx-h2">Three lessons <Em>from the field.</Em></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-4 v3-cell-white">
              <div className="v3-cell-t">An offline detector can cause an outage</div>
              <p className="v3-cell-p">A connectivity check that gave up too quickly on a weak network made the app believe it was offline, so bookers stayed &ldquo;offline&rdquo; until they signed in again. Longer timeouts fixed it.</p>
            </div>
            <div className="v3-cell v3-c-4 v3-cell-white">
              <div className="v3-cell-t">Retries must be harmless</div>
              <p className="v3-cell-p">When a retry can never duplicate an order, the app can retry forever, and a whole class of &ldquo;did it send?&rdquo; bugs disappears.</p>
            </div>
            <div className="v3-cell v3-c-4 v3-cell-white">
              <div className="v3-cell-t">Show what is not sent yet</div>
              <p className="v3-cell-p">A shop created with no signal must stay visible on the phone. Otherwise the booker cannot book the order they are standing there to take.</p>
            </div>
          </div>
          <p className="v3-prose">
            Want the same for your distribution? See the <Link to="/order-booker-app" className="v3-inline-link">order booker app</Link>,
            or <Link to="/contact" className="v3-inline-link">tell us how orders reach you today</Link>.
          </p>
        </div>
      </section>
      <section className="sx-paper">
        <div className="sx-wrap">
          <div className="sx-label">Outcomes</div>
          <div className="sx-numbers sx-numbers-top">
            <div className="sx-num">
              <div className="sx-num-mask">
                <div className="sx-num-v">3</div>
              </div>
              <div className="sx-num-l">Systems in production</div>
            </div>
            <div className="sx-num">
              <div className="sx-num-mask">
                <div className="sx-num-v">2<span className="sx-num-u">yrs</span></div>
              </div>
              <div className="sx-num-l">Continuous partnership</div>
            </div>
            {/* Two more outcome figures go here once the client confirms them:
                orders processed per month, and hours a week saved on re-typing.
                Kept off the page until then rather than shown as placeholders. */}
          </div>
        </div>
      </section>
      <section className="sx-mint">
        <div className="sx-wrap sx-quote">
          <div className="sx-quote-mark">“</div>
          <blockquote className="sx-quote-text">DualSync is our most trusted technical partner. Their ability to sync complex business logic with high-end code is why they handle our entire digital infrastructure.</blockquote>
          <div className="sx-quote-by">
            <div className="sx-quote-avatar">AA</div>
            <div>
              <div className="sx-quote-name">Abdullah Akhtar</div>
              <div className="sx-quote-role">{CLIENT.quoteRole}</div>
            </div>
          </div>
        </div>
      </section>
      <Link to="/projects" className="sx-next">
        <div className="sx-wrap sx-next-in">
          <div>
            <div className="sx-label sx-label-d">Next</div>
            <div className="sx-next-title">See all <Em>work</Em></div>
          </div>
          <div className="sx-next-arrow">→</div>
        </div>
      </Link>
      <Footer />
    </div>
  );
};

export default PafoodCaseStudy;
