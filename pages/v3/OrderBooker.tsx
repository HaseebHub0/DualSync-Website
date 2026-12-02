import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../../components/v3/Nav';
import Footer from '../../components/v3/Footer';
import WorkflowViz from '../../components/v3/WorkflowViz';
import { FMCG_FLOW } from '../../data/workflows';
import FaqList from '../../components/v3/FaqList';
import Icon from '../../components/v3/Icon';
import { Em, Hl } from '../../components/v3/Type';
import { useSEO } from '../../hooks/useSEO';
import { ORDER_FAQ, seoProps } from '../../data/seo';
import { CLIENT } from '../../data/siteFlags';
import { useV3Motion } from '../../hooks/useV3Motion';
import { track } from '../../lib/analytics';
import BeforeAfterOrders from '../../components/v3/BeforeAfterOrders';
import YouOwnBox from '../../components/v3/YouOwnBox';
import FounderFaces from '../../components/v3/FounderFaces';
import Week0Offer from '../../components/v3/Week0Offer';
import PaperShredder from '../../components/v3/PaperShredder';
import { OrderStory } from '../../components/v3/Story';

/**
 * /order-booker-app: the landing page for field-sales / order booking, and the
 * page WhatsApp ads should send people to. Every fact here is something the
 * PaFood system really does (see /pafood-case-study and the offline-first
 * journal post). No prices, no invented results.
 */
const NUMBER = '923107951063';
const BASE_TEXT = 'Hi DualSync, I would like to talk about an order booker app.';

/** WhatsApp link that carries the ad source (utm_source / utm_campaign) in the message, so you can tell which ad it came from. */
function waHref() {
  let tag = '';
  if (typeof window !== 'undefined') {
    const q = new URLSearchParams(window.location.search);
    const parts = [q.get('utm_source'), q.get('utm_campaign')].filter(Boolean);
    if (parts.length) tag = ` [${parts.join(' / ').slice(0, 60)}]`;
  }
  return `https://wa.me/${NUMBER}?text=${encodeURIComponent(BASE_TEXT + tag)}`;
}

const Cta: React.FC<{ where: string; className?: string; children?: React.ReactNode }> = ({ where, className, children }) => (
  <a
    href={`https://wa.me/${NUMBER}?text=${encodeURIComponent(BASE_TEXT)}`}
    className={className ?? 'sx-btn-ink'}
    target="_blank"
    rel="noopener noreferrer"
    onClick={(e) => {
      e.currentTarget.href = waHref();
      track('cta_click', `Order booker WhatsApp: ${where}`);
    }}
  >
    {children ?? 'Chat on WhatsApp'}
    <span className="sx-btn-dot-g" />
  </a>
);

const STEPS = [
  { k: 'Route', t: 'The day starts with a route', p: 'The booker sees the shops to visit today, and the target for the day.' },
  { k: 'Shop', t: 'Check in at the shop', p: 'Check-in is allowed near the shop, using GPS, even with no signal.' },
  { k: 'Order', t: 'Book the order on the phone', p: 'The order is saved on the phone first, so a dead zone never loses it.' },
  { k: 'Review', t: 'The office checks it', p: 'A verification desk (KPO) reviews each order before it reaches dispatch.' },
  { k: 'Payment', t: 'Payments and day close', p: 'Money entries are never dropped or re-dated. If the office has closed the day, they are held and shown, not lost.' },
];

const OrderBooker: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  useSEO(seoProps('/order-booker-app'));
  useV3Motion(root);

  return (
    <div ref={root} className="sx-page v3-has-sticky">
      <section className="sx-ph">
        <Nav />
        <div className="sx-ph-ring sx-ph-ring-a" />
        <div className="sx-ph-ring sx-ph-ring-b" />
        <div className="sx-ph-inner">
          <div className="sx-ph-label">Order booking software for FMCG distributors</div>
          <h1 className="sx-ph-title">Order booker app built for <span className="sx-green">how your distribution actually works.</span></h1>
          <p className="sx-ph-lead">
            For distributors and FMCG companies whose order bookers still write orders on paper or send them on WhatsApp.
            Works offline, syncs when the signal returns, and you own the code. A founder replies within one business day.
          </p>
          <div className="v3-offer-cta">
            <Cta where="top" />
            <Link to="/contact" className="v3-inline-link">or send us a short note</Link>
          </div>
        </div>
      </section>

      <section className="sx-paper">
        <div className="sx-wrap sx-split">
          <div className="sx-label">The problem</div>
          <h2 className="sx-statement">Orders on <Hl>paper and WhatsApp photos.</Hl> Head office re-types every one, chases the missing ones, and cannot see where the bookers are or how close they are to target.</h2>
        </div>
      </section>

      <PaperShredder />

      <BeforeAfterOrders />

      <OrderStory />
      <section className="v3-sec">
        <div className="sx-wrap">
          <YouOwnBox />
        </div>
      </section>

      <section className="v3-sec v3-leak-ob" aria-labelledby="leak-ob-h">
        <div className="sx-wrap">
          <div className="sx-label">Sales Leak Check</div>
          <h2 className="sx-h2" id="leak-ob-h">Find your leaks in <Em>about a minute.</Em></h2>
          <p className="v3-prose">
            Five questions on orders, stock, routes and cash. You get a plain label — Low leak, Some leaks, or High leak — and the top fixes. No email required.
          </p>
          <div className="v3-offer-cta">
            <Link
              to="/leak-check"
              className="sx-btn-ink"
              onClick={() => track('cta_click', 'Order booker: Leak Check CTA')}
            >
              Take the Sales Leak Check
              <span className="sx-btn-dot-g" />
            </Link>
          </div>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">How it works</div>
          <h2 className="sx-h2">From route to day close, <Em>in five steps.</Em></h2>
          <ol className="v3-steps" aria-label="How the app is used">
            {STEPS.map((s, i) => (
              <li key={s.k}>
                <span className="v3-flow-k">{s.k}</span>
                <span className="v3-flow-t">{s.t}</span>
                <span className="v3-step-p">{s.p}</span>
              </li>
            ))}
          </ol>
          <div className="v3-mid-cta"><Cta where="middle" /></div>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">Offline first</div>
          <h2 className="sx-h2">Works where the <Hl>signal does not.</Hl></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-4 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="phone" /></span>
              <div className="v3-cell-t">Write first, send later</div>
              <p className="v3-cell-p">Every visit and order lives on the phone first. A crash, a flat battery or a week without signal all end the same way: it arrives when the phone reconnects.</p>
            </div>
            <div className="v3-cell v3-c-4 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="check" /></span>
              <div className="v3-cell-t">Delivered exactly once</div>
              <p className="v3-cell-p">A retry can never create a duplicate order, so the app can safely retry until it gets through.</p>
            </div>
            <div className="v3-cell v3-c-4 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="clock" /></span>
              <div className="v3-cell-t">The booker still sees their work</div>
              <p className="v3-cell-p">Shops and orders created with no signal show as not yet synced, so nothing seems to vanish.</p>
            </div>
          </div>
          <WorkflowViz flow={FMCG_FLOW} />
          <p className="v3-flow-note">The engineering behind it: <Link to="/journal/offline-first-field-app-no-signal" className="v3-inline-link">{CLIENT.offlineJournalLink}</Link>.</p>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">What it looks like</div>
          <h2 className="sx-h2">Admin and reports <Em>in production.</Em></h2>
          <p className="v3-prose">
            Real screens from the {CLIENT.salesLabel} sales system running at {CLIENT.legalInMultan}.
          </p>
          <div className="v3-demo-shots">
            <figure className="sx-dash v3-shot">
              <div className="sx-dash-top">
                <span className="sx-dash-dot" />
                <span className="sx-dash-dot" />
                <span className="sx-dash-dot" />
                <span className="sx-dash-title">{CLIENT.salesLabel} · Admin overview</span>
              </div>
              <img src="/assets/work/pafood-overview.webp" width={1600} height={922} loading="lazy" alt={`${CLIENT.salesLabel} admin console overview`} />
            </figure>
            <figure className="sx-dash v3-shot">
              <div className="sx-dash-top">
                <span className="sx-dash-dot" />
                <span className="sx-dash-dot" />
                <span className="sx-dash-dot" />
                <span className="sx-dash-title">{CLIENT.salesLabel} · Analytics</span>
              </div>
              <img src="/assets/work/pafood-analytics.webp" width={1600} height={922} loading="lazy" alt={`${CLIENT.salesLabel} analytics and reports`} />
            </figure>
            <figure className="sx-dash v3-shot">
              <div className="sx-dash-top">
                <span className="sx-dash-dot" />
                <span className="sx-dash-dot" />
                <span className="sx-dash-dot" />
                <span className="sx-dash-title">{CLIENT.erpDashTitle}</span>
              </div>
              <img src="/assets/work/erp-dashboard.webp" width={1600} height={922} loading="lazy" alt={CLIENT.erpDashAlt} />
            </figure>
          </div>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">What the office gets</div>
          <h2 className="sx-h2">One place to see <Em>the whole field.</Em></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="monitor" /></span>
              <div className="v3-cell-t">Web admin</div>
              <p className="v3-cell-p">Orders, routes, targets and team performance, by region and by salesman.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="person" /></span>
              <div className="v3-cell-t">An order check before dispatch</div>
              <p className="v3-cell-p">A verification desk reviews every order, so wrong orders stop at the door instead of at the customer.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Custom or a monthly app?</div>
          <h2 className="sx-h2">An honest <Hl>comparison.</Hl></h2>
          <div className="v3-table-wrap">
            <table className="v3-table">
              <thead>
                <tr>
                  <th scope="col"> </th>
                  <th scope="col">Ready-made monthly app</th>
                  <th scope="col">Cloud CRM mobile (Salesforce, etc.)</th>
                  <th scope="col">Custom build (DualSync)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Best when</th>
                  <td>A small distributor with a standard workflow.</td>
                  <td>Reps live inside a cloud CRM with steady 4G/Wi-Fi.</td>
                  <td>You need offline-first reliability, a KPO check, your own rules, or an ERP link.</td>
                </tr>
                <tr>
                  <th scope="row">Offline signal</th>
                  <td>Varies; often caches catalogues but limits custom offline rules.</td>
                  <td>Weak in dead zones; built around live API calls.</td>
                  <td>Saves visits, orders and payments on the phone first; syncs idempotently.</td>
                </tr>
                <tr>
                  <th scope="row">How it fits</th>
                  <td>You adapt your work to the vendor’s screens.</td>
                  <td>Heavy CRM configuration for basic route orders.</td>
                  <td>Built around how your distribution and KPO desk already run.</td>
                </tr>
                <tr>
                  <th scope="row">You pay</th>
                  <td>A monthly fee per user for as long as you use it.</td>
                  <td>Per-seat CRM licenses plus setup costs.</td>
                  <td>A one-time build plus support. Fixed quote after a 1-week scope.</td>
                </tr>
                <tr>
                  <th scope="row">The code</th>
                  <td>Belongs to the vendor.</td>
                  <td>Belongs to the CRM vendor.</td>
                  <td>Belongs to you, along with your data.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="v3-flow-note">
            If a ready-made app is enough for you, we will say so. Full comparison:{' '}
            <Link to="/journal/offline-field-sales-apps-comparison" className="v3-inline-link">offline field sales apps for distributors</Link>
            {' · '}
            <Link to="/erp-software-price-pakistan" className="v3-inline-link">what an ERP and its apps cost</Link>.
          </p>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">Proof</div>
          <h2 className="sx-h2">Running at <Hl>{CLIENT.proofH2}</Hl></h2>
          <p className="v3-prose">{CLIENT.proofBody}</p>
          <p className="v3-prose"><Link to="/pafood-case-study" className="v3-inline-link">{CLIENT.proofLink}</Link></p>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">How a project runs</div>
          <h2 className="sx-h2">A fixed quote <Em>before we build.</Em></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Week 1</div><p className="v3-cell-p">We map how your distribution runs and give a written scope and a fixed quote.</p></div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Week 2</div><p className="v3-cell-p">Clickable screens and a build plan, so you see it before it is built.</p></div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">From week 3</div><p className="v3-cell-p">A working build to try every Friday. <Link to="/process" className="v3-inline-link">The full process</Link>.</p></div>
          </div>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Questions</div>
          <h2 className="sx-h2">Before you <Em>message us.</Em></h2>
          <FaqList items={ORDER_FAQ} />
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
          <div className="sx-label sx-label-ink">Order booker app</div>
          <h2 className="sx-cta-title">Tell us how orders reach you <Em>today.</Em></h2>
          <p className="sx-cta-p">Send one WhatsApp message. We will tell you honestly whether a custom app is worth it for you.</p>
          <FounderFaces className="v3-faces-on-ink" />
          <Cta where="bottom" />
        </div>
      </section>
      <Footer />

      <div className="v3-sticky-cta">
        <Cta where="sticky" className="v3-sticky-btn">Chat on WhatsApp</Cta>
      </div>
    </div>
  );
};

export default OrderBooker;
