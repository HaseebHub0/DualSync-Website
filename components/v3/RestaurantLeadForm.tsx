import React, { useId, useState } from 'react';
import {
  AGGREGATORS,
  BRANCHES,
  BUSINESS_TYPES,
  CITIES,
  INTERESTS,
  ORDER_VOLUME,
  restaurantsWaHref,
} from '../../data/restaurants';
import { Client, MC, MJellyRadio } from '../bits/Micro';

const TileGroup: React.FC<{
  legend: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
  name: string;
}> = ({ legend, options, value, onChange, name }) => (
  <fieldset className="v3-rest-tiles">
    <legend>{legend}</legend>
    <Client
      fallback={
    <div className="v3-rest-tile-grid" role="radiogroup" aria-label={legend}>
      {options.map((opt) => {
        const id = `${name}-${opt}`;
        return (
          <label key={opt} htmlFor={id} className={`v3-rest-tile${value === opt ? ' is-on' : ''}`}>
            <input
              id={id}
              type="radio"
              name={name}
              value={opt}
              checked={value === opt}
              onChange={() => onChange(opt)}
            />
            <span>{opt}</span>
          </label>
        );
      })}
    </div>
      }
    >
      <div className="v3-rest-jelly">
        <MJellyRadio
          items={options.map((o) => ({ value: o, label: o }))}
          value={value}
          onChange={(v) => onChange(v)}
          ariaLabel={legend}
          chipColor={MC.white}
          activeColor={MC.ink}
          textColor={MC.ink}
          activeTextColor={MC.paper}
          size="md"
          gap={8}
          radius={999}
        />
      </div>
    </Client>
  </fieldset>
);

/**
 * WhatsApp-only lead form. Does not POST to a server, sheet, or analytics CRM.
 * Opens wa.me with a prefilled message when the visitor taps Send.
 */
const RestaurantLeadForm: React.FC = () => {
  const [step, setStep] = useState<1 | 2>(1);
  const [businessType, setBusinessType] = useState('');
  const [city, setCity] = useState('');
  const [branches, setBranches] = useState('');
  const [volume, setVolume] = useState('');
  const [aggregators, setAggregators] = useState('');
  const [interest, setInterest] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const nameId = useId();
  const phoneId = useId();

  const canStep1 = Boolean(businessType && city);
  const canSend = Boolean(businessType && city && interest);

  const buildMessage = () => {
    const lines = [
      "Hi DualSync, I'd like a free commission check.",
      name.trim() ? `Name: ${name.trim()}` : null,
      `Business: ${businessType}`,
      `City: ${city}`,
      branches ? `Branches: ${branches}` : null,
      volume ? `Online orders per month: ${volume}` : null,
      aggregators ? `Aggregators: ${aggregators}` : null,
      `Interested in: ${interest}`,
      phone.trim() ? `WhatsApp: ${phone.trim()}` : null,
    ];
    return lines.filter(Boolean).join('\n');
  };

  const openWhatsApp = () => {
    if (!canSend) return;
    window.open(restaurantsWaHref(buildMessage()), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="v3-rest-form">
      {step === 1 && (
        <>
          <TileGroup legend="Business type" name="business" options={BUSINESS_TYPES} value={businessType} onChange={setBusinessType} />
          <TileGroup legend="City" name="city" options={CITIES} value={city} onChange={setCity} />
          <button type="button" className="sx-btn-ink" disabled={!canStep1} onClick={() => setStep(2)}>
            Continue<span className="sx-btn-dot-g" />
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <button type="button" className="v3-rest-back" onClick={() => setStep(1)}>
            ← Back
          </button>
          <TileGroup legend="Branches" name="branches" options={BRANCHES} value={branches} onChange={setBranches} />
          <TileGroup legend="Online orders per month" name="volume" options={ORDER_VOLUME} value={volume} onChange={setVolume} />
          <TileGroup legend="On aggregators?" name="agg" options={AGGREGATORS} value={aggregators} onChange={setAggregators} />
          <TileGroup legend="Interested in" name="interest" options={INTERESTS} value={interest} onChange={setInterest} />

          <div className="v3-rest-fields">
            <label htmlFor={nameId} className="v3-calc-f">
              <span>Your name</span>
              <input
                id={nameId}
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    openWhatsApp();
                  }
                }}
              />
            </label>
            <label htmlFor={phoneId} className="v3-calc-f">
              <span>WhatsApp number (optional)</span>
              <input
                id={phoneId}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/[^\d+\s-]/g, ''))}
                inputMode="tel"
                autoComplete="tel"
                placeholder="+92 3xx xxx xxxx"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    openWhatsApp();
                  }
                }}
              />
            </label>
          </div>

          <div className="v3-rest-preview" aria-live="polite">
            <div className="v3-rest-preview-k">WhatsApp preview</div>
            <pre>{buildMessage()}</pre>
          </div>

          <button type="button" className="sx-btn-ink" disabled={!canSend} onClick={openWhatsApp}>
            Send on WhatsApp<span className="sx-btn-dot-g" />
          </button>
        </>
      )}
    </div>
  );
};

export default RestaurantLeadForm;
