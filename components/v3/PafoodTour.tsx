import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Em } from './Type';
import { CLIENT, SHOW_CLIENT_NAME } from '../../data/siteFlags';

type Shot = { file: string; phone?: boolean; text: string };

const STAGES: { name: string; line: string; shots: Shot[] }[] = [
  {
    name: 'Booker',
    line: 'The order booker picks the shop, adds products and submits the order from the phone.',
    shots: [
      { file: 'booker-home', phone: true, text: 'Booker’s day: new order, shops and money so far' },
      { file: 'booker-shops', phone: true, text: 'Shop list with call and order buttons' },
      { file: 'booker-new-order', phone: true, text: 'New order with quantities, discount and net payable' },
    ],
  },
  {
    name: 'Office',
    line: 'The office sees the order, approves it and generates the bill.',
    shots: [
      { file: 'kpo-dashboard', text: 'Branch dashboard for the office desk' },
      { file: 'order-approvals', text: 'Orders waiting for approval or load assignment' },
    ],
  },
  {
    name: 'Delivery',
    line: 'The load is assigned and the salesman sees what is ready to deliver.',
    shots: [
      { file: 'assign-load', text: 'Assigning the load to the booker’s salesman' },
      { file: 'deliveries', phone: true, text: 'Salesman’s deliveries ready to go' },
    ],
  },
  {
    name: 'Cash',
    line: 'Cash and credit are recorded, then checked at the office.',
    shots: [
      { file: 'credits', phone: true, text: 'Outstanding credit invoices' },
      { file: 'verify-cash', text: 'Verifying cash received against the notes counted' },
      { file: 'booker-ledger', text: 'Booker ledger with supply, cash and balance' },
    ],
  },
];

/** Recorded walkthrough and real screens. Hidden when the client may not be named, since the screens carry their brand. */
const PafoodTour: React.FC = () => {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash === '#workflow-film') document.getElementById('workflow-film')?.scrollIntoView();
  }, [hash]);

  if (!SHOW_CLIENT_NAME) return null;

  return (
    <section className="v3-sec v3-tour" id="workflow-film" aria-labelledby="tour-h">
      <div className="sx-wrap">
        <div className="sx-label">Watch the workflow</div>
        <h2 className="sx-h2" id="tour-h">One order, from the shop <Em>to the cash.</Em></h2>
        <video
          className="v3-tour-film"
          src="/assets/Videos/pafood-workflow.mp4"
          poster="/assets/work/pafood/film-poster.webp"
          width={1920}
          height={1080}
          controls
          playsInline
          preload="none"
          aria-label={`${CLIENT.salesLabel} workflow, three minutes: order booking, office approval, delivery and cash verification`}
        />
        <p className="v3-story-note">Three minutes. The screens and video use demo data.</p>
        {STAGES.map((stage) => (
          <div className="v3-tour-stage" key={stage.name}>
            <h3>{stage.name}</h3>
            <p>{stage.line}</p>
            <div className="v3-tour-shots">
              {stage.shots.map((s) => (
                <figure key={s.file} className={s.phone ? 'is-phone' : 'is-desk'}>
                  <a href={`/assets/work/pafood/${s.file}.webp`} target="_blank" rel="noopener">
                    <img
                      src={`/assets/work/pafood/${s.file}.webp`}
                      width={s.phone ? 520 : 1400}
                      height={s.phone ? 1125 : 875}
                      loading="lazy"
                      alt={`${CLIENT.salesLabel}: ${s.text}`}
                    />
                  </a>
                  <figcaption>{s.text}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PafoodTour;
