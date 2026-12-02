import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../../components/v3/Nav';
import Footer from '../../components/v3/Footer';
import { Em, Hl } from '../../components/v3/Type';
import { useSEO } from '../../hooks/useSEO';
import { seoProps } from '../../data/seo';
import {
  LEAK_QUESTIONS,
  leakWaHref,
  scoreLeakCheck,
  type LeakAnswerMap,
} from '../../data/leakCheck';
import { track } from '../../lib/analytics';
import { Client, MC, MHoldButton, MJellyRadio, MSloshGauge } from '../../components/bits/Micro';

/**
 * /leak-check — five one-question screens, scored in the browser only.
 * No answers leave the device except what the visitor chooses to send on WhatsApp.
 */
const LeakCheck: React.FC = () => {
  useSEO(seoProps('/leak-check'));
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<LeakAnswerMap>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  const total = LEAK_QUESTIONS.length;
  const done = step >= total;
  const q = !done ? LEAK_QUESTIONS[step] : null;
  const result = done ? scoreLeakCheck(answers) : null;
  const progress = done ? 100 : Math.round((step / total) * 100);

  useEffect(() => {
    headingRef.current?.focus();
  }, [step, done]);

  const pick = (optionId: string) => {
    if (!q) return;
    const next = { ...answers, [q.id]: optionId };
    setAnswers(next);
    track('cta_click', `Leak Check: ${q.id}=${optionId}`);
    window.setTimeout(() => setStep((s) => s + 1), 320);
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
  };

  return (
    <div className="sx-page v3-leak">
      <section className="sx-ph v3-leak-ph">
        <Nav />
        <div className="sx-ph-inner v3-leak-inner">
          <div className="sx-ph-label">Sales Leak Check</div>
          <h1 className="sx-ph-title">
            Where are your orders <Em>leaking?</Em>
          </h1>
          <p className="sx-ph-lead">
            Five questions. About a minute. No email, no signup — your answers stay on this device until you choose to send them on WhatsApp.
          </p>
        </div>
      </section>

      <section className="v3-sec v3-leak-sec" aria-labelledby="leak-step-heading">
        <div className="sx-wrap v3-leak-wrap">
          <div
            className="v3-leak-progress"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            aria-label={done ? 'Quiz complete' : `Question ${step + 1} of ${total}`}
          >
            <div className="v3-leak-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <Client fallback={null}>
            <div className="v3-leak-tank">
              <MSloshGauge
                value={progress}
                ariaLabel={done ? 'Check complete' : `Question ${step + 1} of ${total}`}
                liquidColor={MC.signal}
                glassColor={MC.forest}
                width={64}
                height={150}
                radius={18}
                ticks={4}
              />
            </div>
          </Client>

          {!done && q && (
            <div className="v3-leak-card">
              <p className="v3-leak-step">Question {step + 1} of {total}</p>
              <h2
                id="leak-step-heading"
                className="v3-leak-q"
                ref={headingRef}
                tabIndex={-1}
              >
                {q.prompt}
              </h2>
              <Client
                fallback={
                <div
                  className="v3-leak-options"
                  role="radiogroup"
                  aria-labelledby="leak-step-heading"
                >
                  {q.options.map((opt) => {
                    const selected = answers[q.id] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        className={`v3-leak-opt${selected ? ' is-on' : ''}`}
                        onClick={() => pick(opt.id)}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                }
              >
                <div className="v3-leak-jelly">
                  <MJellyRadio
                    key={q.id}
                    items={q.options.map((opt) => ({ value: opt.id, label: opt.label }))}
                    value={answers[q.id] ?? ''}
                    onChange={(v) => pick(v)}
                    ariaLabel={q.prompt}
                    chipColor={MC.white}
                    activeColor={MC.ink}
                    textColor={MC.ink}
                    activeTextColor={MC.paper}
                    size="lg"
                    gap={10}
                    radius={999}
                  />
                </div>
              </Client>
              {step > 0 && (
                <button
                  type="button"
                  className="v3-leak-back"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                >
                  Back
                </button>
              )}
            </div>
          )}

          {done && result && (
            <div className="v3-leak-result">
              <p className="v3-leak-step">Your result</p>
              <h2
                id="leak-step-heading"
                className="v3-leak-level"
                ref={headingRef}
                tabIndex={-1}
              >
                <Hl>{result.level}</Hl>
              </h2>
              <p className="v3-leak-level-note">
                A plain reading of how orders, stock, routes and cash move today — not a score or a money estimate.
              </p>

              {result.areas.length > 0 ? (
                <ul className="v3-leak-areas">
                  {result.areas.map((a) => (
                    <li key={a.area}>
                      <strong>{a.area}</strong>
                      <span>{a.fix}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="v3-leak-tight">
                  Your answers look tight on the four leak areas we checked. If something still feels messy in the field, tell us on WhatsApp — we will say so honestly.
                </p>
              )}

              <div className="v3-leak-ctas">
                <a
                  className="sx-btn-ink"
                  href={leakWaHref(result.waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('cta_click', 'Leak Check: WhatsApp result')}
                >
                  Get my free Sales Leak Check on WhatsApp
                  <span className="sx-btn-dot-g" />
                </a>
                <Link
                  to="/order-booker-app"
                  className="v3-leak-secondary"
                  onClick={() => track('cta_click', 'Leak Check: order booker')}
                >
                  See how the order booker app works
                </Link>
              </div>

              <Client
                fallback={
                  <button type="button" className="v3-leak-back" onClick={restart}>
                    Retake the check
                  </button>
                }
              >
                <div className="v3-leak-hold">
                  <MHoldButton
                    onHold={() => window.setTimeout(restart, 450)}
                    doneLabel="Starting over"
                    backgroundColor={MC.track}
                    fillColor={MC.ink}
                    textColor={MC.ink}
                    fillTextColor={MC.paper}
                    size="md"
                    radius={999}
                    holdTime={1200}
                    resetAfter={900}
                    glow={false}
                  >
                    Hold to retake the check
                  </MHoldButton>
                </div>
              </Client>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default LeakCheck;
