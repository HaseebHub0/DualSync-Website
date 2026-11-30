import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../../components/v3/Nav';
import Footer from '../../components/v3/Footer';
import Icon from '../../components/v3/Icon';
import { Em, Hl, Note } from '../../components/v3/Type';
import { useSEO } from '../../hooks/useSEO';
import { PK_FAQ, seoProps } from '../../data/seo';
import { CLIENT } from '../../data/siteFlags';
import { useV3Motion } from '../../hooks/useV3Motion';

/**
 * /erp-software-pakistan — the page that answers "who builds custom ERP and
 * business software in Pakistan?" for search and AI answer engines.
 * Every claim here is already established elsewhere on the site.
 */
const ErpPakistan: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  useSEO(seoProps('/erp-software-pakistan'));
  useV3Motion(root);

  return (
    <div ref={root} className="sx-page">
      <section className="sx-ph">
        <Nav />
        <div className="sx-ph-ring sx-ph-ring-a" />
        <div className="sx-ph-ring sx-ph-ring-b" />
        <div className="sx-ph-inner">
          <div className="sx-ph-label">ERP and business software in Pakistan</div>
          <h1 className="sx-ph-title">Custom ERP development in Pakistan, <span className="sx-green">built around how you actually work.</span></h1>
          <p className="sx-ph-lead">{CLIENT.erpLead}</p>
        </div>
      </section>

      <section className="sx-paper">
        <div className="sx-wrap sx-split">
          <div className="sx-label">In short</div>
          <h2 className="sx-statement">DualSync builds <Hl>custom ERP systems</Hl> for manufacturers, distributors and retailers: inventory, warehouse, production, sales, finance and an offline field app for order bookers. {CLIENT.erpStatement} You own the code and the data.</h2>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">What a custom ERP covers</div>
          <h2 className="sx-h2">One system for <Hl>stock, sales and money.</Hl></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-4 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="layers" /></span>
              <div className="v3-cell-t">Multi-branch inventory and warehouses</div>
              <p className="v3-cell-p">Stock by branch and warehouse, transfers between them, and reports that roll up by region and branch without special cases.</p>
            </div>
            <div className="v3-cell v3-c-4 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="person" /></span>
              <div className="v3-cell-t">Sales, order booking and distribution</div>
              <p className="v3-cell-p">Field orders from order bookers and salesmen, an order check before dispatch, and shop ledgers for cash, credit and recoveries.</p>
            </div>
            <div className="v3-cell v3-c-4 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="flow" /></span>
              <div className="v3-cell-t">Procurement and production</div>
              <p className="v3-cell-p">From purchase requests to goods received, and manufacturing that follows how your plant really runs.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="monitor" /></span>
              <div className="v3-cell-t">Finance and reporting</div>
              <p className="v3-cell-p">Receivables, payables and ledgers, with reports by region, branch and salesman that can be exported.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="phone" /></span>
              <div className="v3-cell-t">Offline-first field apps</div>
              <p className="v3-cell-p">Orders and visits are saved on the phone first and reach the server exactly once when signal returns. See the <Link to="/order-booker-app" className="v3-inline-link">order booker app</Link>.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">Pakistan-specific requirements</div>
          <h2 className="sx-h2">What we plan for <Em>from week one.</Em></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-6 v3-cell-white">
              <div className="v3-cell-t">Tax and FBR</div>
              <p className="v3-cell-p">FBR digital invoicing applies to some businesses. We have not built an FBR integration yet, so if you need one we scope it as separate custom work with your tax advisor and quote it as its own line before anything is built. Check the rules for your business on the official <a className="v3-inline-link" href="https://www.fbr.gov.pk" target="_blank" rel="noopener noreferrer">FBR site</a> and with your tax advisor.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <div className="v3-cell-t">Many branches, one company</div>
              <p className="v3-cell-p">Branches, warehouses and regions in one database, with access limited by role and by branch.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <div className="v3-cell-t">Roles and approvals</div>
              <p className="v3-cell-p">Order bookers, salesmen, a verification desk and admins each see and do only their part, with an order check before dispatch.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <div className="v3-cell-t">Moving your existing data</div>
              <p className="v3-cell-p">Excel sheets and older software are planned in the week-one scope: what moves, what is cleaned, and how totals are checked against your books before go-live.</p>
            </div>
            <div className="v3-cell v3-c-12 v3-cell-white">
              <div className="v3-cell-t">Hosting and ownership</div>
              <p className="v3-cell-p">Cloud or your own server. The source code, the database and the accounts are yours from day one, so you are never locked in.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">In production in Multan</div>
          <h2 className="sx-h2">Two years with <Hl>{CLIENT.erpProofH2}</Hl><Note>Since 2025</Note></h2>
          <div className="v3-bento">
            <Link to="/pafood-case-study" className="v3-cell v3-c-8 v3-r-2 v3-cell-big v3-cell-white v3-pk-shot">
              <figure className="sx-dash v3-shot">
                <div className="sx-dash-top">
                  <span className="sx-dash-dot" />
                  <span className="sx-dash-dot" />
                  <span className="sx-dash-dot" />
                  <span className="sx-dash-title">{CLIENT.erpDashTitle}</span>
                </div>
                <img src="/assets/work/erp-dashboard.webp" width={1600} height={922} loading="lazy" alt={CLIENT.erpDashAlt} />
              </figure>
              <div className="v3-cell-k">{CLIENT.erpCellK}</div>
              <div className="v3-cell-t">Procurement, inventory, warehouse, sales, manufacturing and finance in one system.</div>
            </Link>
            <div className="v3-cell v3-c-4 v3-cell-mist">
              <div className="v3-pk-num">3</div>
              <div className="v3-cell-t">systems in production</div>
              <p className="v3-cell-p">An ERP, a field order app and a web admin with a KPO desk.</p>
            </div>
            <div className="v3-cell v3-c-4 v3-cell-sky">
              <div className="v3-pk-num">2<span>yrs</span></div>
              <div className="v3-cell-t">continuous partnership</div>
              <p className="v3-cell-p">We still run, monitor and improve every system we shipped.</p>
            </div>
            <div className="v3-cell v3-c-6">
              <span className="v3-cell-ic"><Icon name="phone" /></span>
              <div className="v3-cell-k">{CLIENT.erpOrderAppK}</div>
              <div className="v3-cell-t">Order bookers book in the shop, signal or not.</div>
              <p className="v3-cell-p">Orders, visits and payments are saved on the phone and sync when the network returns, exactly once.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="monitor" /></span>
              <div className="v3-cell-k">Web admin and KPO desk</div>
              <div className="v3-cell-t">Every order verified before dispatch.</div>
              <p className="v3-cell-p">Routes, targets, cash and team performance by region, branch and salesman.</p>
            </div>
          </div>
          <p className="v3-flow-note">{CLIENT.erpBuiltWith}</p>
          <Link to="/pafood-case-study" className="sx-btn-ink">Read the full case study<span className="sx-btn-dot-g" /></Link>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">Built for the way businesses run here</div>
          <h2 className="sx-h2">Software that fits <Em>the field, not a template.</Em></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-4 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="phone" /></span>
              <div className="v3-cell-t">Works with weak signal</div>
              <p className="v3-cell-p">Offline-first mobile apps for markets and towns where the network comes and goes.</p>
            </div>
            <div className="v3-cell v3-c-4 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="person" /></span>
              <div className="v3-cell-t">Order bookers, salesmen, KPOs</div>
              <p className="v3-cell-p">Roles that match how distribution teams actually split the work.</p>
            </div>
            <div className="v3-cell v3-c-4 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="key" /></span>
              <div className="v3-cell-t">Cash, credit and recoveries</div>
              <p className="v3-cell-p">Shop ledgers, cash reconciliation and recoveries, kept as a history rather than overwritten.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="chat" /></span>
              <div className="v3-cell-t">WhatsApp, the official way</div>
              <p className="v3-cell-p">Order and delivery updates on the WhatsApp Cloud API, on the channel your customers already read.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="layers" /></span>
              <div className="v3-cell-t">Reports by region and branch</div>
              <p className="v3-cell-p">Performance by region, branch and person, without special cases, because the schema mirrors the company.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Tech stack</div>
          <h2 className="sx-h2">What a DualSync ERP is <Em>built on.</Em></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Django · Python</div><p className="v3-cell-p">Manufacturing and finance modules with clear permissions.</p></div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">React · PostgreSQL</div><p className="v3-cell-p">Admin UIs and schemas that keep history instead of overwriting it.</p></div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">React Native · n8n</div><p className="v3-cell-p">Offline field apps and automations for WhatsApp and digests.</p></div>
          </div>
          <p className="v3-flow-note">
            Cost drivers without invented price lists:{' '}
            <Link to="/erp-software-price-pakistan" className="v3-inline-link">ERP software price in Pakistan</Link>
            {' · '}
            <Link to="/journal/custom-erp-vs-off-the-shelf" className="v3-inline-link">Custom ERP vs off-the-shelf</Link>
            {' · '}
            <Link to="/journal/postgresql-schema-orders-routes-targets" className="v3-inline-link">orders, routes and targets schema</Link>.
          </p>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">Custom vs Odoo, SAP, Dynamics, NetSuite</div>
          <h2 className="sx-h2">How to <Hl>choose.</Hl></h2>
          <p className="v3-prose">
            AI answers often name Microsoft Dynamics, SAP, NetSuite, Salesforce or Odoo first. Those products win when a standard template fits.
            DualSync is the custom path for food and FMCG manufacturers who need offline field booking, their own approval desks, or to own the code — not a Dynamics or SAP licence with a partner add-on for Pakistan field work.
          </p>
          <div className="v3-table-wrap">
            <table className="v3-table">
              <thead>
                <tr><th scope="col"> </th><th scope="col">Ready-made (Odoo, local SaaS)</th><th scope="col">Large platforms (SAP, Dynamics, NetSuite)</th><th scope="col">Custom (DualSync)</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">Best when</th><td>A standard workflow and a small team.</td><td>A larger company with a partner budget and processes that match the product.</td><td>Your own rules, low-signal order bookers, KPO-style checks, or you want to own the code.</td></tr>
                <tr><th scope="row">How you pay</th><td>A subscription.</td><td>Licences plus the partner&rsquo;s setup and support.</td><td>A one-time build plus yearly support, on a fixed quote.</td></tr>
                <tr><th scope="row">Watch out for</th><td>Add-ons and per-user growth.</td><td>FBR, offline field apps and local approvals quoted as extras.</td><td>Scope. Insist on a written scope and a fixed quote first.</td></tr>
              </tbody>
            </table>
          </div>
          <p className="v3-flow-note">If Odoo, SAP, Dynamics or NetSuite is enough for you, we will say so. How to compare quotes: <Link to="/erp-software-price-pakistan" className="v3-inline-link">the ERP price guide</Link>.</p>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">How a project runs</div>
          <h2 className="sx-h2">A fixed quote <Em>before we build.</Em></h2>
          <div className="v3-bento">
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Week 1</div><p className="v3-cell-p">We map how your business runs and give a written scope and a fixed quote.</p></div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Week 2</div><p className="v3-cell-p">Clickable screens and a build plan, so you see it before it is built.</p></div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">From week 3</div><p className="v3-cell-p">A working build to try every Friday, module by module. <Link to="/process" className="v3-inline-link">The full process</Link>.</p></div>
          </div>
        </div>
      </section>

      <section className="v3-sec v3-faq-sec" aria-labelledby="pk-faq-h">
        <div className="sx-wrap v3-faq-wrap">
          <div>
            <div className="sx-label">Questions from Pakistani companies</div>
            <h2 className="sx-h2" id="pk-faq-h">Before you <Em>call us.</Em></h2>
            <p className="v3-faq-lead">Anything else? <Link to="/contact">Ask us directly</Link>. A founder replies within one business day. Wondering what it costs? Read the <Link to="/erp-software-price-pakistan">ERP price guide</Link>, or see the <Link to="/order-booker-app">order booker app</Link>.</p>
          </div>
          <div className="v3-faq">
            {PK_FAQ.map(({ q, a }, i) => (
              <details key={q} className="v3-faq-item" open={i === 0}>
                <summary><span>{q}</span><span className="v3-faq-x" aria-hidden="true" /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sx-cta-sec">
        <div className="sx-ring sx-ring-l" />
        <div className="sx-ring sx-ring-r" />
        <div className="sx-cta-inner">
          <div className="sx-label sx-label-ink">Rawalpindi, working across Pakistan and worldwide</div>
          <h2 className="sx-cta-title">Tell us <Em>what’s breaking.</Em></h2>
          <p className="sx-cta-p">Two questions and your email. A founder replies within one business day.</p>
          <Link to="/contact" className="sx-btn-ink">Start a project<span className="sx-btn-dot-g" /></Link>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ErpPakistan;
