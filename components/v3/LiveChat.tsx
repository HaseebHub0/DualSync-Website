import React, { useEffect, useId, useRef, useState } from 'react';
import { track } from '../../lib/analytics';
import { Client, MC, MSlingButton, MThoughtLine } from '../bits/Micro';

type Msg = { role: 'user' | 'assistant'; text: string };

/**
 * A live chat with the AI assistant (POST /api/chat, same origin, so the CSP
 * stays 'self'). Used as a demo on the offer pages and inside the floating
 * chat widget. Messages live only in this component; nothing is stored in the
 * browser. Client-only: render it after mount.
 */
const LiveChat: React.FC<{
  persona: 'dualsync' | 'shop';
  intro: string;
  starters: string[];
  label: string; // for analytics
  className?: string;
}> = ({ persona, intro, starters, label, className }) => {
  const [msgs, setMsgs] = useState<Msg[]>([{ role: 'assistant', text: intro }]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    // Scroll inside the chat only, never the whole page.
    const el = endRef.current?.parentElement;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, busy]);

  const send = async (raw: string) => {
    const t = raw.trim().slice(0, 1000);
    if (!t || busy) return;
    const next: Msg[] = [...msgs, { role: 'user', text: t }];
    setMsgs(next);
    setText('');
    setError('');
    setBusy(true);
    if (next.filter((m) => m.role === 'user').length === 1) track('cta_click', `Live chat started: ${label}`);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        // The intro line is ours, not the visitor's: skip it so the model starts from their first message.
        body: JSON.stringify({ persona, messages: next.slice(1) }),
      });
      const data = (await res.json().catch(() => ({}))) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) throw new Error(data.error || 'Something went wrong. Please try again.');
      setMsgs([...next, { role: 'assistant', text: data.reply }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={`v3-lc${className ? ` ${className}` : ''}`}>
      <div className="v3-lc-log" role="log" aria-live="polite" aria-label="Conversation">
        {msgs.map((m, i) => (
          <div key={i} className={`v3-lc-msg v3-lc-${m.role}`}>
            {m.text}
          </div>
        ))}
        {busy && (
          <div className="v3-lc-msg v3-lc-assistant v3-lc-typing">
            <Client fallback={<span aria-label="Typing">…</span>}>
              <MThoughtLine label="Thinking" working fontSize={14} color={MC.muted} glyphColor={MC.deep} shimmer collapsible={false} />
            </Client>
          </div>
        )}
        <div ref={endRef} />
      </div>
      {msgs.length === 1 && (
        <div className="v3-lc-starters">
          {starters.map((s) => (
            <button key={s} type="button" className="v3-lc-chip" onClick={() => void send(s)}>
              {s}
            </button>
          ))}
        </div>
      )}
      {error && <div className="v3-lc-err" role="alert">{error}</div>}
      <form
        className="v3-lc-form"
        onSubmit={(e) => {
          e.preventDefault();
          void send(text);
        }}
      >
        <label htmlFor={`${id}-t`} className="sr-only">Your message</label>
        <input
          id={`${id}-t`}
          className="v3-lc-input"
          value={text}
          maxLength={1000}
          placeholder="Type your message…"
          autoComplete="off"
          onChange={(e) => setText(e.target.value)}
        />
        <Client fallback={<button type="submit" className="v3-lc-send" disabled={busy || !text.trim()}>Send</button>}>
          <span className="v3-lc-sling">
            <MSlingButton
              onSend={() => void send(text)}
              disabled={busy || !text.trim()}
              ariaLabel="Send message"
              tapSends
              padColor={MC.ink}
              iconColor={MC.paper}
              accentColor={MC.signal}
              wellColor={MC.track}
              bandColor={MC.deep}
              size={44}
            />
          </span>
        </Client>
      </form>
      <div className="v3-lc-note">AI assistant. Replies can be wrong, so please do not share passwords or card numbers.</div>
    </div>
  );
};

export default LiveChat;
