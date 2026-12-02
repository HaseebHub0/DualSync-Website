import React, { useId, useState } from 'react';
import { Client, MC, MScrubField } from '../bits/Micro';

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

/** Whole-number field the visitor can drag (React Bits ScrubField) or type into. */
const Scrub: React.FC<{
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  suffix?: string;
  max: number;
  step: number;
}> = ({ label, hint, value, onChange, suffix, max, step }) => (
  <Client fallback={<Field label={label} hint={hint} value={value} onChange={onChange} suffix={suffix} />}>
    <div className="v3-calc-f v3-calc-scrub">
      <MScrubField
        label={label}
        suffix={suffix ?? ''}
        value={Number(value) || 0}
        min={0}
        max={max}
        step={step}
        size="lg"
        accent={MC.deep}
        chipColor={MC.white}
        onChange={(n) => onChange(n > 0 ? String(Math.round(n)) : '')}
      />
      {hint && <span className="v3-calc-hint">{hint}</span>}
    </div>
  </Client>
);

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
          <Scrub
            label={isVoice ? 'Minutes per month' : 'Conversations per month'}
            hint={isVoice ? 'From your call logs or estimate' : 'From Meta Business Manager'}
            value={volume}
            onChange={setVolume}
            suffix={isVoice ? 'min' : 'conv'}
            max={100000}
            step={50}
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
          <Scrub
            label="One-time setup from your quote"
            hint="Leave blank until you have a fixed quote"
            value={setup}
            onChange={setSetup}
            max={5000000}
            step={5000}
          />
          <Scrub
            label="Monthly DualSync fee from your quote"
            hint="Allowance terms are in the quote — not guessed here"
            value={monthly}
            onChange={setMonthly}
            max={1000000}
            step={1000}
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
