import React, { useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../../components/v3/Nav';
import Footer from '../../components/v3/Footer';
import FaqList from '../../components/v3/FaqList';
import { Em, Hl } from '../../components/v3/Type';
import { useSEO } from '../../hooks/useSEO';
import { PRICE_FAQ, seoProps } from '../../data/seo';
import { CLIENT } from '../../data/siteFlags';
import { useV3Motion } from '../../hooks/useV3Motion';
import { track } from '../../lib/analytics';
import FounderFaces from '../../components/v3/FounderFaces';
import YouOwnBox from '../../components/v3/YouOwnBox';
import Week0Offer from '../../components/v3/Week0Offer';

/**
 * /erp-software-price-pakistan: a cost guide with no invented prices.
 * It explains what moves the price and lets the reader compare THEIR OWN
 * quotes over three years. DualSync's own price is "a fixed quote after
 * week one" until the founder decides to publish a starting range.
 *
 * TODO(Haseeb): add DualSync's starting price in "What DualSync charges".
 * TODO: add dated, linked competitor price figures only after re-checking
 * them on the day (vendor pages change).
 */
const NUMBER = '923107951063';
const WA = `https://wa.me/${NUMBER}?text=${encodeURIComponent('ERP ke price ke baare mein baat karni hai')}`;

const DRIVERS: [string, string][] = [
  ['Users and branches', 'More people and more locations mean more setup, more training and more to support.'],
  ['Modules', 'Inventory, production, procurement, sales and finance each add scope. Buying only the ones you use keeps the quote honest.'],
  ['A field app for order bookers', 'An offline mobile app is a product of its own, not a screen in the ERP.'],
  ['Offline sync', 'Syncing without duplicates or lost orders takes real engineering. It is the difference between a demo and a field tool.'],
  ['FBR digital invoicing', 'Some vendors include it, others sell it as an add-on or through an integrator. Ask for it as its own line.'],
  ['Integrations and data migration', 'Moving your old data and connecting to your accounting, WhatsApp or other systems is often the part nobody quotes at first.'],
  ['Hosting: cloud or your own server', 'Who runs the server, who backs it up and who is called at 2 a.m.'],
  ['Support after launch', 'Ask what yearly support covers, how fast they answer, and what is extra.'],
];

const WAYS: { name: string; pay: string; fits: string; watch: string }[] = [
  { name: 'A local subscription ERP', pay: 'A monthly fee per plan or per user, plus setup.', fits: 'Standard workflows and a small team.', watch: 'Add-ons, per-user growth, and being stuck with the vendor’s way of working.' },
  { name: 'An international ERP with a partner', pay: 'Licences plus the partner’s setup and support.', fits: 'Larger companies with a standard process and a budget for a partner.', watch: 'Local needs such as FBR invoicing and field booking often cost extra.' },
  { name: 'A custom build', pay: 'A one-time build, then yearly support.', fits: 'Your own approval desk, schemes, field booking, or a wish to own the code.', watch: 'The scope. Insist on a written scope and a fixed quote before anything is built.' },
];

const Num: React.FC<{ label: string; value: string; onChange: (v: string) => void }> = ({ label, value, onChange }) => {
  const id = useId();
  return (
    <label htmlFor={id} className="v3-calc-f">
      <span>{label}</span>
      <input id={id} inputMode="decimal" value={value} placeholder="0" onChange={(e) => onChange(e.target.value.replace(/[^0-9.]/g, ''))} />
    </label>
  );
};

const money = (n: number) => `PKR ${Math.round(n).toLocaleString('en-US')}`;

const ErpPrice: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  useSEO(seoProps('/erp-software-price-pakistan'));
  useV3Motion(root);

  const [subSetup, setSubSetup] = useState('');
  const [subMonthly, setSubMonthly] = useState('');
  const [cusBuild, setCusBuild] = useState('');
  const [cusYearly, setCusYearly] = useState('');
  const n = (s: string) => Number(s) || 0;
  const subTotal = n(subSetup) + 36 * n(subMonthly);
  const cusTotal = n(cusBuild) + 3 * n(cusYearly);
  const any = subTotal > 0 || cusTotal > 0;

  return (
    <div ref={root} className="sx-page">
      <section className="sx-ph">
        <Nav />
        <div className="sx-ph-ring sx-ph-ring-a" />
        <div className="sx-ph-ring sx-ph-ring-b" />
        <div className="sx-ph-inner">
          <div className="sx-ph-label">ERP cost guide for Pakistan</div>
          <h1 className="sx-ph-title">ERP software price in Pakistan: <span className="sx-green">what an FMCG ERP really costs.</span></h1>
          <p className="sx-ph-lead">
            A builder’s guide for distributors and manufacturers: what changes the price, when a subscription is enough,
            and how to compare quotes over three years instead of the first month.
          </p>
        </div>
      </section>

      <section className="sx-paper">
        <div className="sx-wrap sx-split">
          <div className="sx-label">The short answer</div>
          <h2 className="sx-statement">There is <Hl>no single price.</Hl> A subscription ERP is charged monthly, a custom ERP is a one-time build plus yearly support, and an international ERP adds a partner’s setup. Users, modules, a field app, FBR invoicing and support decide the total.</h2>
          <p className="v3-urdu">
            Pakistan mein ERP ka ek fixed rate nahi hota — users, modules, field app aur FBR se quote badalta hai.
            Hum week one mein scope likh kar fixed quote dete hain; list price invent nahi karte.
            Neeche calculator mein aap apni quotes daal kar teen saal ka farq dekh sakte ho.
          </p>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <YouOwnBox urdu note="Custom ERP path: code aur data aap ke. Hosting aap ke account mein — hum chala sakte hain." />
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Three ways to buy</div>
          <h2 className="sx-h2">Same need, <Em>three kinds of bill.</Em></h2>
          <div className="v3-table-wrap">
            <table className="v3-table">
              <thead>
                <tr><th scope="col">Way to buy</th><th scope="col">How you pay</th><th scope="col">Fits when</th><th scope="col">Watch out for</th></tr>
              </thead>
              <tbody>
                {WAYS.map((w) => (
                  <tr key={w.name}>
                    <th scope="row">{w.name}</th><td>{w.pay}</td><td>{w.fits}</td><td>{w.watch}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="v3-flow-note">
            We do not quote other vendors’ prices here: they change, and a number without a date misleads. Ask each vendor for a written quote and use the calculator below.
            Cost drivers in plain language:{' '}
            <Link to="/journal/manufacturing-erp-cost-factors" className="v3-inline-link">manufacturing ERP cost factors</Link>
            {' · '}
            <Link to="/journal/custom-erp-vs-off-the-shelf" className="v3-inline-link">custom vs off-the-shelf</Link>.
          </p>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">What moves the price</div>
          <h2 className="sx-h2">Eight things that <Hl>change the quote.</Hl></h2>
          <div className="v3-bento">
            {DRIVERS.map(([t, p], i) => (
              <div key={t} className={`v3-cell ${i < 4 ? 'v3-c-3' : 'v3-c-3'} v3-cell-white`}>
                <div className="v3-cell-t">{t}</div>
                <p className="v3-cell-p">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">FBR digital invoicing</div>
          <h2 className="sx-h2">Ask for it as <Em>its own line.</Em></h2>
          <p className="v3-prose">
            FBR has digital invoicing rules that apply to some businesses. Whether yours is one of them is for FBR’s
            official guidance and your accountant to confirm, at <a className="v3-inline-link" href="https://www.fbr.gov.pk" target="_blank" rel="noopener noreferrer">fbr.gov.pk</a>.
            What matters for a quote: many vendors sell the integration as an add-on or through a third party, so ask
            whether it is included, who maintains it, and what it costs each year.
          </p>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper" id="calculator">
        <div className="sx-wrap">
          <div className="sx-label">Compare over three years</div>
          <h2 className="sx-h2">Put your own <Hl>quotes in.</Hl></h2>
          <p className="v3-prose">Type the numbers from the quotes you have. We add nothing and store nothing. Total over 3 years = setup or build + 36 months of subscription, or + 3 years of support.</p>
          <div className="v3-calc">
            <fieldset className="v3-calc-col">
              <legend>A subscription ERP</legend>
              <Num label="One-time setup (PKR)" value={subSetup} onChange={setSubSetup} />
              <Num label="Monthly fee (PKR)" value={subMonthly} onChange={setSubMonthly} />
              <div className="v3-calc-out" aria-live="polite">{any ? money(subTotal) : '—'}<small>over 3 years</small></div>
            </fieldset>
            <fieldset className="v3-calc-col">
              <legend>A custom build</legend>
              <Num label="One-time build (PKR)" value={cusBuild} onChange={setCusBuild} />
              <Num label="Support per year (PKR)" value={cusYearly} onChange={setCusYearly} />
              <div className="v3-calc-out" aria-live="polite">{any ? money(cusTotal) : '—'}<small>over 3 years</small></div>
            </fieldset>
          </div>
          <p className="v3-flow-note">Remember to add what each quote leaves out: FBR integration, data migration, training, extra users and hosting.</p>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">When a custom ERP is worth it</div>
          <h2 className="sx-h2">The cases where <Em>building beats renting.</Em></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-6 v3-cell-white"><div className="v3-cell-t">Your own rules</div><p className="v3-cell-p">Your own schemes, approvals and reports that a standard product forces you to work around.</p></div>
            <div className="v3-cell v3-c-6 v3-cell-white"><div className="v3-cell-t">Field booking and verification</div><p className="v3-cell-p">An offline order app and a desk that checks each order before dispatch, as in <Link to="/pafood-case-study" className="v3-inline-link">{CLIENT.salesSystem}</Link>.</p></div>
            <div className="v3-cell v3-c-6 v3-cell-white"><div className="v3-cell-t">Production orders</div><p className="v3-cell-p">Manufacturing and inventory that follow how your plant really runs.</p></div>
            <div className="v3-cell v3-c-6 v3-cell-white"><div className="v3-cell-t">Owning the code</div><p className="v3-cell-p">No vendor lock-in and no monthly fee for software you depend on. If a ready-made product is enough, we will say so.</p></div>
          </div>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">What DualSync charges</div>
          <h2 className="sx-h2">A fixed quote, <Em>before any build starts.</Em></h2>
          <p className="v3-prose">
            In week one we map how your business runs and give you a written scope and a fixed quote. You own the code and
            the data. Then clickable screens in week two and a working build every Friday from week three.
            See the <Link to="/process" className="v3-inline-link">process</Link>, or the <Link to="/erp-software-pakistan" className="v3-inline-link">ERP we run in production</Link>.
          </p>
          {/* TODO(Haseeb): starting price or range goes here, if you decide to publish one. */}
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Questions</div>
          <h2 className="sx-h2">About ERP <Em>prices.</Em></h2>
          <FaqList items={PRICE_FAQ} />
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
          <div className="sx-label sx-label-ink">ERP cost</div>
          <h2 className="sx-cta-title">Send your current process, <Em>get a fixed quote.</Em></h2>
          <p className="sx-cta-p">A written scope and a fixed quote, in week one, before any build starts.</p>
          <FounderFaces className="v3-faces-on-ink" />
          <a href={WA} className="sx-btn-ink" target="_blank" rel="noopener noreferrer" onClick={() => track('cta_click', 'ERP price WhatsApp')}>
            WhatsApp par baat karein<span className="sx-btn-dot-g" />
          </a>
          <Link to="/contact" className="v3-inline-link v3-cta-alt">or use the contact form</Link>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ErpPrice;
