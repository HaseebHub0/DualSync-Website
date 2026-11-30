import React, { useId, useState } from 'react';

type Kind = 'voice' | 'whatsapp';

type Props = {
  kind: Kind;
};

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
          placeholder="0"
          onChange={(e) => onChange(e.target.value.replace(/[^0-9.]/g, ''))}
        />
        {suffix && <span className="v3-calc-suffix">{suffix}</span>}
      </span>
    </label>
  );
};

const fmt = (n: number, currency: string) =>
  n > 0 ? `${currency} ${Math.round(n).toLocaleString('en-US')}` : '—';

/**
 * Usage-cost sketch for voice / WhatsApp. Visitor types provider rates —
 * DualSync never invents Meta, Retell or DualSync list prices here.
 */
const UsageCostCalc: React.FC<Props> = ({ kind }) => {
  const [volume, setVolume] = useState('');
  const [rate, setRate] = useState('');
  const [setup, setSetup] = useState('');
  const [monthly, setMonthly] = useState('');
  const v = Number(volume) || 0;
  const r = Number(rate) || 0;
  const s = Number(setup) || 0;
  const m = Number(monthly) || 0;
  const usage = v * r;
  const monthTotal = usage + m;
  const isVoice = kind === 'voice';

  return (
    <div className="v3-usage-calc">
      <p className="v3-prose">
        Type numbers from <strong>your</strong> provider quotes and any DualSync quote you already have.
        We do not invent Meta, Retell or DualSync rates — blank fields stay blank.
      </p>
      <div className="v3-calc">
        <fieldset className="v3-calc-col">
          <legend>{isVoice ? 'Call minutes' : 'Meta conversations'}</legend>
          <Field
            label={isVoice ? 'Minutes per month' : 'Conversations per month'}
            hint={isVoice ? 'From your call logs or estimate' : 'From Meta Business Manager'}
            value={volume}
            onChange={setVolume}
          />
          <Field
            label={isVoice ? 'Your voice provider rate' : 'Your Meta rate per conversation'}
            hint={isVoice ? 'e.g. Retell / phone — from their bill' : 'From Meta’s current pricing for your category'}
            value={rate}
            onChange={setRate}
            suffix={isVoice ? '/ min' : '/ conv'}
          />
          <div className="v3-calc-out" aria-live="polite">
            {fmt(usage, 'est.')}
            <small>{isVoice ? 'provider usage / month' : 'Meta usage / month'}</small>
          </div>
        </fieldset>
        <fieldset className="v3-calc-col">
          <legend>DualSync quote (optional)</legend>
          <Field
            label="One-time setup from your quote"
            hint="Leave blank until you have a fixed quote"
            value={setup}
            onChange={setSetup}
          />
          <Field
            label="Monthly DualSync fee from your quote"
            hint="Allowance terms are in the quote — not guessed here"
            value={monthly}
            onChange={setMonthly}
          />
          <div className="v3-calc-out" aria-live="polite">
            {fmt(monthTotal, 'est.')}
            <small>usage + DualSync monthly (if entered)</small>
          </div>
          {s > 0 && (
            <p className="v3-calc-setup-note">
              Plus one-time setup {Math.round(s).toLocaleString('en-US')} from your quote — not monthly.
            </p>
          )}
        </fieldset>
      </div>
      <p className="v3-flow-note">
        Nothing is stored. For a DualSync fixed quote after a short call, use WhatsApp or Week 0 — we still will not publish a sticker price here.
      </p>
    </div>
  );
};

export default UsageCostCalc;
