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
import YouOwnBox from '../../components/v3/YouOwnBox';
import FounderFaces from '../../components/v3/FounderFaces';
import { ErpMorph } from '../../components/v3/Showcase3';
import { OrderStory } from '../../components/v3/Story';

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
          <div className="sx-ph-label">Custom ERP software Pakistan</div>
          <h1 className="sx-ph-title">Custom ERP software development in Pakistan, <span className="sx-green">built around how you actually work.</span></h1>
          <p className="sx-ph-lead">{CLIENT.erpLead}</p>
        </div>
      </section>

      <section className="sx-paper">
        <div className="sx-wrap sx-split">
          <div className="sx-label">In short</div>
          <h2 className="sx-statement">DualSync builds <Hl>custom ERP software</Hl> for Pakistani manufacturers, distributors and retailers: inventory, warehouse, production planning, sales, finance and an offline field app for order bookers. {CLIENT.erpStatement} You own the code and the data.</h2>
        </div>
      </section>

      <OrderStory />
      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Who this is for</div>
          <h2 className="sx-h2">Manufacturing, distribution and <Hl>FMCG teams across Pakistan.</Hl></h2>
          <p className="v3-prose">
            DualSync is a founder-led studio in Rawalpindi that builds custom ERP systems for companies that outgrow spreadsheets, WhatsApp order photos and rigid templates.
            We work remotely with teams in Islamabad, Multan, Lahore, Karachi and elsewhere in Pakistan, and with clients abroad. We are not a Lahore product ERP reseller: we engineer systems around how your branches, warehouses and field staff already run.
          </p>
          <div className="v3-bento">
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Manufacturing ERP</div><p className="v3-cell-p">Procurement, stock, shop-floor production and finance for plants that need their own approvals — not a generic manufacturing pack alone.</p></div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Distribution and retail</div><p className="v3-cell-p">Multi-branch inventory, routes, credit and recoveries for distribution companies that still take orders on paper or WhatsApp.</p></div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Food and FMCG</div><p className="v3-cell-p">Batch-aware stock and field sales when offline order bookers are part of the business, as with our FMCG production work.</p></div>
          </div>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">What a custom ERP covers</div>
          <h2 className="sx-h2">ERP modules for <Hl>stock, sales and money.</Hl></h2>
          <p className="v3-prose">
            A DualSync ERP is enterprise resource planning software you own: accounting and finance, inventory and warehouse management, procurement, production, sales and an optional CRM-style desk — wired as one system, not five spreadsheets.
          </p>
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
              <div className="v3-cell-t">Finance, accounting and reporting</div>
              <p className="v3-cell-p">Receivables, payables and ledgers — accounting software that matches your books — with reports by region, branch and salesman that can be exported.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <span className="v3-cell-ic"><Icon name="phone" /></span>
              <div className="v3-cell-t">Offline-first field apps</div>
              <p className="v3-cell-p">Orders and visits are saved on the phone first and reach the server exactly once when signal returns. See the <Link to="/order-booker-app" className="v3-inline-link">order booker app</Link>.</p>
            </div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Supply chain and procurement</div><p className="v3-cell-p">Purchase requests, goods received and supplier history kept as a trail, not overwritten rows.</p></div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Production planning</div><p className="v3-cell-p">Manufacturing steps that follow your plant — not a shop-floor template you must fight.</p></div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Sales desk and CRM hooks</div><p className="v3-cell-p">Orders, credit and follow-ups in one place; WhatsApp updates on the official Cloud API when you need them.</p></div>
          </div>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Pakistan ERP landscape</div>
          <h2 className="sx-h2">Local ERP products, Odoo, SAP — or <Em>custom development.</Em></h2>
          <p className="v3-prose">
            Search for “best ERP software in Pakistan” and you will see subscription products,{' '}
            <a className="v3-inline-link" href="https://www.odoo.com/" target="_blank" rel="noopener noreferrer">Odoo</a>
            {' '}and ERPNext partners, SAP Business One and Dynamics 365 Business Central implementers, and custom ERP development companies.
            DualSync sits in the last group: we build custom ERP software Pakistan manufacturers actually run, including the offline field layer those product lists often treat as an add-on.
            Read more on{' '}
            <Link to="/services" className="v3-inline-link">our services</Link>
            {' '}and{' '}
            <Link to="/projects" className="v3-inline-link">work in production</Link>.
          </p>
          <div className="v3-bento">
            <div className="v3-cell v3-c-6 v3-cell-white">
              <div className="v3-cell-t">Local cloud ERP and accounting packs</div>
              <p className="v3-cell-p">Fit small businesses with standard accounting, inventory and invoicing. You adapt to the product. Fine when your workflow is common and you do not need to own the source.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <div className="v3-cell-t">Odoo, ERPNext, Tally and QuickBooks-class tools</div>
              <p className="v3-cell-p">Strong when a partner can configure a known platform. Watch localisation, FBR digital invoicing support and whether offline order booking is real or a brochure line.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <div className="v3-cell-t">SAP B1, Oracle NetSuite, Dynamics 365</div>
              <p className="v3-cell-p">Enterprise ERP platforms with partner implementation. Right when you have budget and processes that match. Local field apps and Pakistani tax rules are often separate projects.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <div className="v3-cell-t">Custom ERP development (DualSync)</div>
              <p className="v3-cell-p">Right when distribution rules, KPO checks or low-signal routes are the product. Fixed quote after week one; full IP transfer — you own the custom ERP system.</p>
            </div>
          </div>
          <p className="v3-flow-note">
            Honest buy-vs-build:{' '}
            <Link to="/journal/custom-erp-vs-off-the-shelf" className="v3-inline-link">custom ERP vs off-the-shelf</Link>
            {' · '}
            <Link to="/journal/manufacturing-erp-cost-factors" className="v3-inline-link">manufacturing ERP cost drivers</Link>.
          </p>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">Pakistan-specific requirements</div>
          <h2 className="sx-h2">FBR, branches and data — <Em>from week one.</Em></h2>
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
            <div className="v3-cell v3-c-6 v3-cell-white">
              <div className="v3-cell-t">Hosting: cloud ERP or on-premise</div>
              <p className="v3-cell-p">Cloud hosting or your own server. DualSync ships cloud ERP deployments you control — not a locked SaaS you rent forever.</p>
            </div>
            <div className="v3-cell v3-c-6 v3-cell-white">
              <div className="v3-cell-t">Ownership and IP</div>
              <p className="v3-cell-p">The source code, the database and the accounts are yours from day one. Full IP transfer is the default, so you are never locked in.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">ERP software cost in Pakistan</div>
          <h2 className="sx-h2">What drives the quote — <Hl>no invented price list.</Hl></h2>
          <p className="v3-prose">
            Other sites publish starting prices in PKR for custom ERP software. DualSync does not invent a sticker number.
            Cost turns on users, ERP modules (inventory, production, sales, finance), whether you need an offline field app, data migration, FBR digital invoicing as its own line, and yearly support.
            After a one-week scope you get a fixed quote. Compare any vendor over three years on our{' '}
            <Link to="/erp-software-price-pakistan" className="v3-inline-link">ERP software price in Pakistan</Link> guide.
          </p>
          <div className="v3-bento">
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Subscription ERP</div><p className="v3-cell-p">Monthly fees that grow with users and add-ons. Lower start, ongoing lock-in.</p></div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Platform + partner</div><p className="v3-cell-p">SAP Business One, Dynamics or NetSuite licences plus implementation — ask what FBR and field apps cost as extras.</p></div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Custom DualSync build</div><p className="v3-cell-p">One-time build plus yearly support, fixed after week one. You own the custom ERP solution.</p></div>
          </div>
        </div>
      </section>

      <section className="v3-sec v3-sec-paper">
        <div className="sx-wrap">
          <div className="sx-label">In production</div>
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
            <ErpMorph fallback={
              <>
            <figure className="v3-cell v3-c-6 v3-cell-white">
              <img src="/assets/work/erp-stock.webp" width={1600} height={922} loading="lazy" alt="Inventory and warehouse screens in a DualSync manufacturing ERP" />
              <div className="v3-cell-t">Inventory and warehouse management</div>
              <p className="v3-cell-p">Stock by branch with transfers and history — part of the same ERP as sales and finance.</p>
            </figure>
            <figure className="v3-cell v3-c-6 v3-cell-white">
              <img src="/assets/work/erp-analytics.webp" width={1600} height={922} loading="lazy" alt="Analytics and reports in a DualSync ERP for a Pakistani manufacturer" />
              <div className="v3-cell-t">Reports for managers</div>
              <p className="v3-cell-p">Region, branch and salesman views without exporting five different Excel files.</p>
            </figure>
              </>
            } />
          </div>
          <p className="v3-flow-note">{CLIENT.erpBuiltWith}</p>
          <Link to="/pafood-case-study" className="sx-btn-ink">Read the full case study<span className="sx-btn-dot-g" /></Link>
        </div>
      </section>

      <section className="v3-sec">
        <div className="sx-wrap">
          <div className="sx-label">Custom ERP development process</div>
          <h2 className="sx-h2">Requirement analysis to <Em>Friday builds.</Em></h2>
          <p className="v3-prose">
            DualSync’s custom ERP development process is short on ceremony and long on working software.
            Week one is business analysis and a written scope; week two is screens; from week three you try a build every Friday until the modules you need are live.
          </p>
          <div className="v3-bento">
            <div className="v3-cell v3-c-3 v3-cell-white"><div className="v3-cell-t">1. Requirement analysis</div><p className="v3-cell-p">How orders, stock and money move today — including the messy parts.</p></div>
            <div className="v3-cell v3-c-3 v3-cell-white"><div className="v3-cell-t">2. Solution blueprint</div><p className="v3-cell-p">Data model, ERP modules and integrations in writing, with a fixed quote.</p></div>
            <div className="v3-cell v3-c-3 v3-cell-white"><div className="v3-cell-t">3. Implementation</div><p className="v3-cell-p">Module-by-module delivery; first modules in use before the last are finished.</p></div>
            <div className="v3-cell v3-c-3 v3-cell-white"><div className="v3-cell-t">4. Support</div><p className="v3-cell-p">Hosting, monitoring and improvements after go-live. You can leave with the code.</p></div>
          </div>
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
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Week 1 · Listen</div><p className="v3-cell-p">We map how your business runs and give a written scope and a fixed quote for the ERP implementation.</p></div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">Week 2 · Architect</div><p className="v3-cell-p">Clickable screens and a build plan, so you see the ERP solution before code starts.</p></div>
            <div className="v3-cell v3-c-4 v3-cell-white"><div className="v3-cell-t">From week 3 · Build</div><p className="v3-cell-p">A working build every Friday, module by module. <Link to="/process" className="v3-inline-link">The full process</Link> · <Link to="/journal/weekly-friday-builds" className="v3-inline-link">why Fridays</Link>.</p></div>
          </div>
          <p className="v3-flow-note">
            Related guides:{' '}
            <Link to="/order-booker-app" className="v3-inline-link">order booker app</Link>
            {' · '}
            <Link to="/journal/offline-field-sales-apps-comparison" className="v3-inline-link">offline field sales apps</Link>
            {' · '}
            <Link to="/mobile-app-development-pakistan" className="v3-inline-link">mobile app development in Pakistan</Link>
            {' · '}
            <Link to="/ai-automations" className="v3-inline-link">AI agents and automation</Link>.
          </p>
        </div>
      </section>

      <section className="v3-sec v3-faq-sec" aria-labelledby="pk-faq-h">
        <div className="sx-wrap v3-faq-wrap">
          <div>
            <div className="sx-label">Questions from Pakistani companies</div>
            <h2 className="sx-h2" id="pk-faq-h">Before you <Em>call us.</Em></h2>
            <p className="v3-faq-lead">
              People also ask about price ranges, FBR, Tally/QuickBooks migration and custom vs SAP or Odoo — answered below.
              Still unsure? <Link to="/contact">Ask us directly</Link> or message{' '}
              <Link to="/about">the DualSync team</Link>. A founder replies within one business day.
              Cost details:{' '}
              <Link to="/erp-software-price-pakistan">ERP price guide</Link>
              {' · '}
              <Link to="/order-booker-app">order booker app</Link>
              {' · '}
              <Link to="/pafood-case-study">case study</Link>
              {' · '}
              <Link to="/journal">journal</Link>.
            </p>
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

      <section className="v3-sec">
        <div className="sx-wrap">
          <YouOwnBox />
        </div>
      </section>

      <section className="sx-cta-sec">
        <div className="sx-ring sx-ring-l" />
        <div className="sx-ring sx-ring-r" />
        <div className="sx-cta-inner">
          <div className="sx-label sx-label-ink">Rawalpindi, working across Pakistan and worldwide</div>
          <h2 className="sx-cta-title">Tell us <Em>what’s breaking.</Em></h2>
          <p className="sx-cta-p">Two questions and your email. A founder replies within one business day.</p>
          <FounderFaces className="v3-faces-on-ink" />
          <Link to="/contact" className="sx-btn-ink">Start a project<span className="sx-btn-dot-g" /></Link>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ErpPakistan;
