import React, { useEffect, useRef, useState } from 'react';
import Nav from '../../components/v3/Nav';
import Footer from '../../components/v3/Footer';
import FounderFaces from '../../components/v3/FounderFaces';
import Week0Offer from '../../components/v3/Week0Offer';
import { useSEO } from '../../hooks/useSEO';
import { seoProps } from '../../data/seo';
import { useV3Motion } from '../../hooks/useV3Motion';
import { track } from '../../lib/analytics';
import { Client, MC, MFuseButton, MGlideSelect, MStatusMark, MSwipeToast } from '../../components/bits/Micro';
import { FounderId } from '../../components/v3/Showcase5';

const SERVICES = ['AI agents', 'Voice AI', 'Custom SaaS', 'ERP / CRM', 'Web or mobile', 'Something else'];

type FormState = { name: string; email: string; projectType: string; message: string };
type Status = 'idle' | 'sending' | 'success' | 'error';

const EMPTY: FormState = { name: '', email: '', projectType: 'AI agents', message: '' };

/* Rebuilt 1:1 from the Webflow export (dualsync-export.json → pages["/contact"]). */
const Contact: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [status, setStatus] = useState<Status>('idle');
  const [honeypot, setHoneypot] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  // Remounting the fuse button resets it (used when the form is not valid yet).
  const [fuseKey, setFuseKey] = useState(0);

  const set =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  // Posts to our own Netlify function (netlify/functions/messages.mts), which
  // stores the message in Netlify Blobs and shows it in the /admin inbox.
  // `company` is a honeypot: bots fill it, people never see it.
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...form, company: honeypot, source: 'contact' }),
      });
      const result = await res.json().catch(() => null);
      if (!res.ok || !result?.ok) throw new Error(result?.error || 'Submission rejected');
      setForm(EMPTY);
      setStatus('success');
      track('form_submit', form.projectType);
    } catch (err) {
      console.error('Contact submission failed:', err);
      setStatus('error');
    }
  };

  useEffect(() => {
    if (status === 'success') doneRef.current?.focus();
  }, [status]);
  useSEO(seoProps('/contact'));
  useV3Motion(root);

  return (
    <div ref={root} className="sx-page">
      <section className="sx-ph sx-ph-contact">
        <Nav />
        <div className="sx-ph-ring sx-ph-ring-a" />
        <div className="sx-ph-ring sx-ph-ring-b" />
        <div className="sx-contact-grid">
          <div>
            <div className="sx-ph-label">Contact</div>
            <h1 className="sx-ph-title sx-contact-title">Two questions and <span className="sx-green">your email.</span></h1>
            <FounderFaces className="v3-faces-contact" />
            <div className="sx-promise">
              <div className="sx-promise-row"><span className="sx-pulse" />A founder reads this, not a chatbot</div>
              <div className="sx-promise-row"><span className="sx-promise-k">Reply within</span>1 business day</div>
              <div className="sx-promise-row"><span className="sx-promise-k">Based in</span>Rawalpindi · working worldwide</div>
              <div className="sx-promise-row"><span className="sx-promise-k">Or email</span><a href="mailto:contact@dualsyncagency.com" className="v3-promise-link">contact@dualsyncagency.com</a></div>
              <div className="sx-promise-row"><span className="sx-promise-k">WhatsApp</span><a href="https://wa.me/923107951063?text=Hi%20DualSync%2C%20I%27d%20like%20to%20discuss%20a%20project." className="v3-promise-link" target="_blank" rel="noopener noreferrer">+92 310 7951063</a></div>
            </div>
          </div>
          <div className="sx-form">
            {status !== 'success' && (
            <form ref={formRef} name="project-enquiry" onSubmit={onSubmit} aria-busy={status === 'sending'}>
              <label htmlFor="name" className="sx-flabel">Your name</label>
              <input className="sx-input" maxLength={256} name="Name" placeholder="Ali Raza" type="text" id="name" required autoComplete="name" value={form.name} onChange={set('name')} />
              <label htmlFor="Email" className="sx-flabel">Email</label>
              <input className="sx-input" maxLength={256} name="Email" placeholder="ali@company.com" type="email" id="Email" required autoComplete="email" value={form.email} onChange={set('email')} />
              <label htmlFor="Service" className="sx-flabel" id="Service-l">What do you need built?</label>
              <Client
                fallback={
                  <select id="Service" name="Service" className="sx-input" required value={form.projectType} onChange={set('projectType')}>
                    {SERVICES.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                }
              >
                <div className="v3-glide">
                  <MGlideSelect
                    options={SERVICES}
                    value={form.projectType}
                    onChange={(v) => setForm((f) => ({ ...f, projectType: v }))}
                    ariaLabel="What do you need built?"
                    accentColor={MC.ink}
                    surfaceColor={MC.white}
                    highlightColor={MC.track}
                    textColor={MC.ink}
                    size="lg"
                    radius={14}
                  />
                  <input type="hidden" name="Service" value={form.projectType} />
                </div>
              </Client>
              <label htmlFor="Message" className="sx-flabel">What is breaking?</label>
              <textarea required placeholder="A few sentences is enough. What happens today, and what should happen instead?" maxLength={5000} id="Message" name="Message" className="sx-input sx-textarea" value={form.message} onChange={set('message')} />
              {/* Honeypot: hidden from people and screen readers, filled by bots. */}
              <div style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }} aria-hidden="true">
                <label htmlFor="company">Company</label>
                <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
              </div>
              <div className="v3-submit-row">
                {status === 'sending' ? (
                  <input type="submit" className="sx-submit" value="Sending…" disabled />
                ) : (
                  <Client fallback={<input type="submit" className="sx-submit" value="Send it" />}>
                    <span className="v3-fuse">
                      <MFuseButton
                        key={fuseKey}
                        label="Send it"
                        undoLabel="Undo"
                        doneLabel="Sending"
                        icon={<svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z" /></svg>}
                        commitOn="fuseEnd"
                        undoWindow={3000}
                        size="lg"
                        radius={999}
                        background={MC.ink}
                        color={MC.paper}
                        fuseColor={MC.signal}
                        onPhaseChange={(ph) => {
                          const f = formRef.current;
                          if (ph === 'armed' && f && !f.checkValidity()) {
                            f.reportValidity();
                            setFuseKey((k) => k + 1);
                          }
                        }}
                        onCommit={() => formRef.current?.requestSubmit()}
                      />
                    </span>
                  </Client>
                )}
                {status === 'sending' && (
                  <Client fallback={null}>
                    <span className="v3-submit-mark" aria-hidden="true">
                      <MStatusMark status="running" size={22} color={MC.ink} />
                    </span>
                  </Client>
                )}
              </div>
            </form>
            )}
            {status === 'success' && (
              <div className="sx-form-done" role="status" tabIndex={-1} ref={doneRef}>
                <Client fallback={<div>Sent. A founder will reply within one business day.</div>}>
                  <MStatusMark status="done" label="Sent. A founder will reply within one business day." size={26} fontSize={18} color={MC.ink} doneColor={MC.deep} />
                </Client>
              </div>
            )}
            {status === 'error' && (
              <Client
                fallback={
                  <div className="sx-form-fail" role="alert">
                    <div>The message did not send. Check your connection and try again, or email contact@dualsyncagency.com.</div>
                  </div>
                }
              >
                <MSwipeToast
                  open
                  title="Message not sent"
                  description="Check your connection and try again, or email contact@dualsyncagency.com."
                  actionLabel="Try again"
                  onAction={() => formRef.current?.requestSubmit()}
                  onClose={() => setStatus((st) => (st === 'error' ? 'idle' : st))}
                  background={MC.forest}
                  color={MC.paper}
                  fuseColor={MC.signal}
                  duration={9000}
                />
              </Client>
            )}
          </div>
        </div>
      </section>
      <section className="v3-sec v3-sec-paper" id="week-0" aria-labelledby="week0-contact-h">
        <div className="sx-wrap">
          <div className="sx-label">Or book Week 0</div>
          <h2 className="sx-h2" id="week0-contact-h">Free founder call — <span className="v3-em">Pakistan on WhatsApp, abroad on calendar.</span></h2>
          <Week0Offer />
        </div>
      </section>
      <FounderId />
      <Footer />
    </div>
  );
};

export default Contact;
