import React, { useId, useState } from 'react';
import { Client, MC, MCometDial, MScrubField, MWakeSlider } from '../bits/Micro';
import { Rupees } from './Showcase';

const Field: React.FC<{
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  suffix?: string;
}> = ({ label, hint, value, onChange, suffix }) => {
  const id = useId();
  return (
    <label htmlFor={id} className="v3-calc-f">
      <span>{label}</span>
      {hint && <span className="v3-calc-hint">{hint}</span>}
      <span className="v3-calc-input-wrap">
        <input
          id={id}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^0-9.]/g, ''))}
        />
        {suffix && <span className="v3-calc-suffix">{suffix}</span>}
      </span>
    </label>
  );
};


/** Drag-to-scrub number; the plain text field is the server/no-JS version. */
const Scrub: React.FC<{ label: string; value: string; onChange: (v: string) => void; suffix?: string; max: number; step: number }> = ({ label, value, onChange, suffix, max, step }) => (
  <Client fallback={<Field label={label} value={value} onChange={onChange} suffix={suffix} />}>
    <div className="v3-calc-f v3-calc-scrub">
      <MScrubField
        label={label}
        suffix={suffix}
        value={Number(value) || 0}
        min={0}
        max={max}
        step={step}
        size="lg"
        accent={MC.deep}
        chipColor={MC.white}
        onChange={(n) => onChange(String(Math.round(n)))}
      />
    </div>
  </Client>
);

/** Percentage as a slider whose bars swell around the thumb. */
const Pct: React.FC<{ label: string; hint?: string; value: string; onChange: (v: string) => void; max: number }> = ({ label, hint, value, onChange, max }) => (
  <Client fallback={<Field label={label} hint={hint} value={value} onChange={onChange} suffix="%" />}>
    <div className="v3-calc-f v3-calc-wake">
      <span>{label}</span>
      {hint && <span className="v3-calc-hint">{hint}</span>}
      <MWakeSlider
        value={Number(value) || 0}
        onChange={(n) => onChange(String(Math.round(n)))}
        min={0}
        max={max}
        step={1}
        height={44}
        fillColor={MC.ink}
        trackColor={MC.track}
        crestColor={MC.signal}
        showValue
        formatValue={(n) => `${Math.round(n)}%`}
        ariaLabel={label}
      />
    </div>
  </Client>
);

/** Commission rate on a dial: drag round, or flick and let it coast. */
const Dial: React.FC<{ label: string; value: string; onChange: (v: string) => void; max: number }> = ({ label, value, onChange, max }) => (
  <Client fallback={<Field label={label} value={value} onChange={onChange} suffix="%" />}>
    <div className="v3-calc-f v3-calc-dial">
      <span>{label}</span>
      <MCometDial
        value={Number(value) || 0}
        onChange={(n) => onChange(String(Math.round(n)))}
        min={0}
        max={max}
        step={1}
        unit="%"
        label="Commission"
        accent={MC.deep}
        ink={MC.ink}
        size={176}
        thickness={5}
      />
    </div>
  </Client>
);

const fmt = (n: number) => `PKR ${Math.round(n).toLocaleString('en-US')}`;

/**
 * Client-side commission sketch. Defaults are illustrations, not averages.
 * Nothing is stored or sent over the network.
 */
const CommissionCalc: React.FC = () => {
  const [orders, setOrders] = useState('600');
  const [aov, setAov] = useState('1800');
  const [commission, setCommission] = useState('25');
  const [moved, setMoved] = useState('20');
  const [ownCost, setOwnCost] = useState('15000');

  const o = Number(orders) || 0;
  const a = Number(aov) || 0;
  const c = Number(commission) || 0;
  const m = Number(moved) || 0;
  const cost = Number(ownCost) || 0;

  const monthlyCommission = o * a * (c / 100);
  const yearlyCommission = monthlyCommission * 12;
  const kept = monthlyCommission * (m / 100);
  const net = kept - cost;

  const bandRates = [
    { pct: 22, label: '22% (reported tier range)' },
    { pct: 25, label: '25% (reported average)' },
    { pct: 30, label: '30% (reported tier range)' },
    { pct: 35, label: '35% (estimate, third-party guides — not an official Foodpanda rate)' },
  ];

  return (
    <div className="v3-usage-calc" id="commission-check">
      <div className="v3-calc">
        <fieldset className="v3-calc-col">
          <legend>Your aggregator volume</legend>
          <Scrub label="Aggregator orders per month" value={orders} onChange={setOrders} suffix="orders" max={20000} step={10} />
          <Scrub label="Average order value" value={aov} onChange={setAov} suffix="PKR" max={20000} step={50} />
          <Dial label="Commission %" value={commission} onChange={setCommission} max={50} />
        </fieldset>
        <fieldset className="v3-calc-col">
          <legend>If some orders move direct</legend>
          <Pct
            label="% of orders moved to your own channel"
            hint="An assumption you choose — try 10–20%"
            value={moved}
            onChange={setMoved}
            max={100}
          />
          <Scrub label="Own-channel monthly cost" value={ownCost} onChange={setOwnCost} suffix="PKR" max={500000} step={500} />
        </fieldset>
      </div>

      <div className="v3-rest-results" aria-live="polite">
        <div className="v3-calc-out">
          <Rupees value={monthlyCommission} text={fmt(monthlyCommission)} />
          <small>Commission per month</small>
        </div>
        <div className="v3-calc-out">
          <Rupees value={yearlyCommission} text={fmt(yearlyCommission)} />
          <small>Commission per year</small>
        </div>
        <div className="v3-calc-out">
          <Rupees value={kept} text={fmt(kept)} />
          <small>Commission kept per month</small>
        </div>
        <div className="v3-calc-out">
          <Rupees value={net} text={fmt(net)} />
          <small>Net after own-channel cost{net < 0 ? ' — negative on these inputs' : ''}</small>
        </div>
      </div>

      <div className="v3-rest-bands">
        <div className="v3-rest-bands-k">Same volume at other commission rates</div>
        <ul>
          {bandRates.map((b) => {
            const month = o * a * (b.pct / 100);
            return (
              <li key={b.pct}>
                <strong>{fmt(month)}</strong>
                <span> / month at {b.label}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="v3-flow-note">
        The starting values are an illustration, not an average. How many orders move to a direct channel is an
        assumption — we suggest trying 10–20% and using your own figures. This calculation leaves out tax on
        commission, payment-gateway fees and rider costs. Nothing is stored.
      </p>
    </div>
  );
};

export default CommissionCalc;
