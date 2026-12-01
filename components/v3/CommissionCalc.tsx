import React, { useId, useState } from 'react';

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
          <Field label="Aggregator orders per month" value={orders} onChange={setOrders} />
          <Field label="Average order value" value={aov} onChange={setAov} suffix="PKR" />
          <Field label="Commission %" value={commission} onChange={setCommission} suffix="%" />
        </fieldset>
        <fieldset className="v3-calc-col">
          <legend>If some orders move direct</legend>
          <Field
            label="% of orders moved to your own channel"
            hint="An assumption you choose — try 10–20%"
            value={moved}
            onChange={setMoved}
            suffix="%"
          />
          <Field label="Own-channel monthly cost" value={ownCost} onChange={setOwnCost} suffix="PKR" />
        </fieldset>
      </div>

      <div className="v3-rest-results" aria-live="polite">
        <div className="v3-calc-out">
          {fmt(monthlyCommission)}
          <small>Commission per month</small>
        </div>
        <div className="v3-calc-out">
          {fmt(yearlyCommission)}
          <small>Commission per year</small>
        </div>
        <div className="v3-calc-out">
          {fmt(kept)}
          <small>Commission kept per month</small>
        </div>
        <div className="v3-calc-out">
          {fmt(net)}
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
