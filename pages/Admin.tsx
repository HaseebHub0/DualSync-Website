import React, { useCallback, useEffect, useState } from 'react';
import Button from '../components/v2/Button';
import { useSEO } from '../hooks/useSEO';

/**
 * Admin inbox.
 *
 * This page holds no secret. The password is verified by the Netlify function
 * against a server-side env var; all this component ever stores is a
 * short-lived signed token, and it keeps it in sessionStorage so closing the
 * tab ends the session.
 */

type Reply = { body: string; sentAt: string };

type Message = {
  id: string;
  name: string;
  email: string;
  projectType: string;
  message: string;
  createdAt: string;
  read: boolean;
  source: string;
  replies?: Reply[];
  stage?: Stage;
  notes?: string;
  followUp?: string;
  phone?: string;
};

/* ── Sales pipeline ──────────────────────────────────────────────────── */
type Stage = 'new' | 'contacted' | 'call' | 'proposal' | 'won' | 'lost';
const STAGES: [Stage, string][] = [
  ['new', 'New'],
  ['contacted', 'Contacted'],
  ['call', 'Call booked'],
  ['proposal', 'Proposal sent'],
  ['won', 'Won'],
  ['lost', 'Lost'],
];
const stageLabel = (s?: Stage) => STAGES.find(([k]) => k === (s ?? 'new'))?.[1] ?? 'New';
const isOpen = (m: Message) => m.stage !== 'won' && m.stage !== 'lost';
const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD, local time
const isDue = (m: Message) => isOpen(m) && !!m.followUp && m.followUp <= today();
const inputCls =
  'w-full bg-transparent border border-rule/15 p-3 text-ink text-base focus:outline-none focus:border-primary transition-colors placeholder:text-ink/25';

/** Stage, follow-up date and private notes for one lead. */
const LeadEditor: React.FC<{ m: Message; onSave: (patch: Partial<Message>) => Promise<void> }> = ({ m, onSave }) => {
  const [stage, setStage] = useState<Stage>(m.stage ?? 'new');
  const [followUp, setFollowUp] = useState(m.followUp ?? '');
  const [notes, setNotes] = useState(m.notes ?? '');
  const [saving, setSaving] = useState(false);
  const dirty = stage !== (m.stage ?? 'new') || followUp !== (m.followUp ?? '') || notes !== (m.notes ?? '');
  return (
    <div className="mt-8 max-w-3xl grid gap-4 md:grid-cols-[1fr_1fr] border border-rule/10 rounded-2xl p-5">
      <label className="block">
        <span className="mono-label text-ink/60 block mb-2">Stage</span>
        <select value={stage} onChange={(e) => setStage(e.target.value as Stage)} className={inputCls}>
          {STAGES.map(([k, l]) => (
            <option key={k} value={k}>{l}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mono-label text-ink/60 block mb-2">Next follow-up</span>
        <input type="date" value={followUp} onChange={(e) => setFollowUp(e.target.value)} className={inputCls} />
      </label>
      <label className="block md:col-span-2">
        <span className="mono-label text-ink/60 block mb-2">Private notes</span>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Budget, decision maker, what was promised, next step…"
          className={`${inputCls} resize-y`}
        />
      </label>
      <div className="md:col-span-2">
        <Button
          size="sm"
          arrow={false}
          disabled={!dirty || saving}
          onClick={async () => {
            setSaving(true);
            await onSave({ stage, followUp, notes });
            setSaving(false);
          }}
        >
          {saving ? 'Saving…' : dirty ? 'Save lead' : 'Saved'}
        </Button>
      </div>
    </div>
  );
};

/** Log a lead that came in by WhatsApp, phone, referral or LinkedIn. */
const AddLead: React.FC<{ token: string; onDone: () => void }> = ({ token, onDone }) => {
  const [f, setF] = useState({ name: '', email: '', phone: '', projectType: '', source: 'whatsapp', message: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));
  return (
    <form
      className="mt-8 grid gap-4 md:grid-cols-3 border border-rule/10 rounded-2xl p-5"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setErr('');
        const res = await fetch(`${API}?a=add`, {
          method: 'POST',
          headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
          body: JSON.stringify(f),
        });
        setBusy(false);
        if (!res.ok) return setErr((await res.json().catch(() => ({}))).error ?? 'Could not add the lead.');
        onDone();
      }}
    >
      <input required placeholder="Name *" value={f.name} onChange={set('name')} className={inputCls} />
      <input type="email" placeholder="Email" value={f.email} onChange={set('email')} className={inputCls} />
      <input placeholder="Phone / WhatsApp" value={f.phone} onChange={set('phone')} className={inputCls} />
      <input placeholder="What they need (e.g. ERP)" value={f.projectType} onChange={set('projectType')} className={inputCls} />
      <select value={f.source} onChange={set('source')} className={inputCls}>
        {['whatsapp', 'email', 'referral', 'linkedin', 'other'].map((s) => (
          <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>
        ))}
      </select>
      <div />
      <textarea rows={3} placeholder="What they said" value={f.message} onChange={set('message')} className={`${inputCls} md:col-span-3 resize-y`} />
      <div className="md:col-span-3 flex items-center gap-5">
        <Button type="submit" size="sm" arrow={false} disabled={busy}>{busy ? 'Adding…' : 'Add lead'}</Button>
        {err && <span role="alert" className="text-red-400 text-sm">{err}</span>}
      </div>
    </form>
  );
};

/** Per-message reply composer state, keyed by message id. */
type ReplyState = {
  body: string;
  status: 'idle' | 'sending' | 'sent' | 'error';
  error?: string;
};

const API = '/api/messages';
const TOKEN_KEY = 'ds-admin-token';

const fmt = (iso: string) =>
  new Date(iso).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });


type DayStats = { day: string; pageviews: Record<string, number>; events: Record<string, number> };

/** Site analytics (first-party, cookie-free): totals for 7 and 30 days. */
const StatsPanel: React.FC<{ token: string }> = ({ token }) => {
  const [days, setDays] = useState<DayStats[] | null>(null);
  const [err, setErr] = useState('');
  useEffect(() => {
    fetch(`${API}?a=stats`, { headers: { authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('Could not load stats.'))))
      .then((d) => setDays(d.days))
      .catch((e) => setErr(e.message));
  }, [token]);
  if (err) return <p className="text-ink/50 text-sm mt-8">{err}</p>;
  if (!days) return null;
  const sum = (list: DayStats[], pick: (d: DayStats) => Record<string, number>, prefix = '') =>
    list.reduce((n, d) => n + Object.entries(pick(d)).filter(([k]) => k.startsWith(prefix)).reduce((m, [, v]) => m + v, 0), 0);
  const week = days.slice(0, 7);
  const tops = Object.entries(
    days.reduce<Record<string, number>>((acc, d) => {
      for (const [p, v] of Object.entries(d.pageviews)) acc[p] = (acc[p] ?? 0) + v;
      return acc;
    }, {}),
  ).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const tiles: [string, number, number][] = [
    ['Page views', sum(week, (d) => d.pageviews), sum(days, (d) => d.pageviews)],
    ['CTA clicks', sum(week, (d) => d.events, 'cta_click'), sum(days, (d) => d.events, 'cta_click')],
    ['Form submissions', sum(week, (d) => d.events, 'form_submit'), sum(days, (d) => d.events, 'form_submit')],
    ['Outbound clicks', sum(week, (d) => d.events, 'outbound_click'), sum(days, (d) => d.events, 'outbound_click')],
  ];
  return (
    <div className="mt-10 pb-10 border-b border-rule/10">
      <div className="mono-label text-ink/60 mb-4">Site analytics · cookie-free</div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {tiles.map(([label, w, m]) => (
          <div key={label} className="border border-rule/10 rounded-2xl p-5">
            <div className="text-ink/50 text-sm">{label}</div>
            <div className="text-ink text-3xl font-bold mt-2">{w}</div>
            <div className="text-ink/40 text-xs mt-1">7 days · {m} in 30 days</div>
          </div>
        ))}
      </div>
      {tops.length > 0 && (
        <div className="mt-6 text-sm text-ink/70">
          <span className="text-ink/40">Top pages (30 days): </span>
          {tops.map(([p, v]) => `${p} (${v})`).join(' · ')}
        </div>
      )}
    </div>
  );
};

type Filter = 'all' | 'unread' | 'due' | 'open' | 'won' | 'lost';
const FILTERS: [Filter, (m: Message) => boolean][] = [
  ['all', () => true],
  ['unread', (m) => !m.read],
  ['due', isDue],
  ['open', isOpen],
  ['won', (m) => m.stage === 'won'],
  ['lost', (m) => m.stage === 'lost'],
];

const Admin: React.FC = () => {
  useSEO({
    title: 'Inbox | DualSync',
    description: 'Private message inbox.',
    canonical: '/admin',
    noindex: true,
  });

  const [token, setToken] = useState<string | null>(() => sessionStorage.getItem(TOKEN_KEY));
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [needCode, setNeedCode] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [adding, setAdding] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [replies, setReplies] = useState<Record<string, ReplyState>>({});

  const setReply = (id: string, patch: Partial<ReplyState>) =>
    setReplies((prev) => ({
      ...prev,
      [id]: { body: '', status: 'idle', ...prev[id], ...patch },
    }));

  const signOut = useCallback(() => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setMessages([]);
  }, []);

  const load = useCallback(
    async (t: string) => {
      setStatus('loading');
      setError('');
      try {
        const res = await fetch(API, { headers: { authorization: `Bearer ${t}` } });
        if (res.status === 401) {
          signOut();
          setError('Session expired. Sign in again.');
          setStatus('idle');
          return;
        }
        if (!res.ok) throw new Error((await res.json()).error ?? 'Could not load messages.');
        const data = await res.json();
        setMessages(data.messages ?? []);
        setStatus('idle');
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Could not load messages.');
        setStatus('error');
      }
    },
    [signOut]
  );

  useEffect(() => {
    if (token) load(token);
  }, [token, load]);

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setError('');
    try {
      const res = await fetch(`${API}?a=login`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ password, code }),
      });
      const data = await res.json();
      if (data.needCode) setNeedCode(true);
      if (!res.ok) throw new Error(data.error ?? 'Sign in failed.');
      sessionStorage.setItem(TOKEN_KEY, data.token);
      setPassword('');
      setCode('');
      setToken(data.token);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed.');
      setStatus('error');
    }
  };

  const sendReply = async (id: string) => {
    const draft = replies[id]?.body?.trim();
    if (!token || !draft) return;
    setReply(id, { status: 'sending', error: undefined });
    try {
      const res = await fetch(`${API}?a=reply`, {
        method: 'POST',
        headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
        body: JSON.stringify({ id, body: draft }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Could not send the reply.');
      setReply(id, { status: 'sent', body: '' });
      load(token);
    } catch (err) {
      setReply(id, {
        status: 'error',
        error: err instanceof Error ? err.message : 'Could not send the reply.',
      });
    }
  };

  const mutate = async (id: string, method: 'PATCH' | 'DELETE', body?: unknown) => {
    if (!token) return;
    await fetch(`${API}?id=${encodeURIComponent(id)}`, {
      method,
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    load(token);
  };

  /* ── Locked ─────────────────────────────────────────────────────────── */
  if (!token) {
    return (
      <section className="min-h-screen flex items-center justify-center px-6 pt-28 pb-20">
        <form onSubmit={signIn} className="w-full max-w-sm">
          <div className="mono-label text-accent mb-6">Restricted</div>
          <h1 className="font-display font-black tracking-tighter text-ink text-4xl mb-8">
            Inbox
          </h1>
          <label htmlFor="pw" className="mono-label text-ink/60 block mb-3">
            Admin password
          </label>
          <input
            id="pw"
            type="password"
            autoFocus
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-transparent border-b border-rule/20 h-14 text-ink text-base focus:outline-none focus:border-primary transition-colors mb-8"
          />
          {needCode && (
            <>
              <label htmlFor="otp" className="mono-label text-ink/60 block mb-3">
                Authenticator code
              </label>
              <input
                id="otp"
                inputMode="numeric"
                pattern="[0-9]{6}"
                maxLength={6}
                autoComplete="one-time-code"
                autoFocus
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                className="w-full bg-transparent border-b border-rule/20 h-14 text-ink text-base tracking-[0.4em] focus:outline-none focus:border-primary transition-colors mb-8"
              />
            </>
          )}
          <Button type="submit" disabled={status === 'loading'} arrow={false} className="w-full [&>*]:w-full">
            {status === 'loading' ? 'Checking…' : 'Sign in'}
          </Button>
          {error && (
            <p role="alert" className="text-red-400 text-sm mt-6 border-l-2 border-red-400/50 pl-4">
              {error}
            </p>
          )}
        </form>
      </section>
    );
  }

  /* ── Inbox ──────────────────────────────────────────────────────────── */
  const shown = messages.filter(FILTERS.find(([k]) => k === filter)![1]);
  const unread = messages.filter((m) => !m.read).length;
  const due = messages.filter(isDue).length;

  return (
    <section className="min-h-screen px-6 sm:px-10 pt-28 md:pt-32 pb-24">
      <div className="max-w-[70rem] mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 border-b border-rule/10">
          <div>
            <div className="mono-label text-accent mb-4">Inbox</div>
            <h1 className="font-display font-black tracking-tighter text-ink text-3xl md:text-5xl">
              {messages.length} message{messages.length === 1 ? '' : 's'}
              {unread > 0 && <span className="text-accent"> · {unread} new</span>}
              {due > 0 && <span className="text-red-400"> · {due} follow-up{due === 1 ? '' : 's'} due</span>}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <button onClick={() => setAdding((a) => !a)} className="mono-label text-accent hover:text-ink transition-colors">
              {adding ? 'Cancel' : '+ Add lead'}
            </button>
            {FILTERS.map(([f]) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`mono-label transition-colors ${
                  filter === f ? 'text-accent' : 'text-ink/40 hover:text-ink'
                }`}
              >
                {f}
              </button>
            ))}
            <button onClick={() => load(token)} className="mono-label text-ink/40 hover:text-accent transition-colors">
              Refresh
            </button>
            <button onClick={signOut} className="mono-label text-ink/40 hover:text-accent transition-colors">
              Sign out
            </button>
          </div>
        </div>

        {adding && (
          <AddLead
            token={token}
            onDone={() => {
              setAdding(false);
              load(token);
            }}
          />
        )}

        <StatsPanel token={token} />

        {messages.length > 0 && (
          <div className="mt-8 grid grid-cols-3 md:grid-cols-6 gap-3">
            {STAGES.map(([k, l]) => (
              <div key={k} className="border border-rule/10 rounded-xl px-4 py-3">
                <div className="text-ink/50 text-xs">{l}</div>
                <div className="text-ink text-2xl font-bold">{messages.filter((m) => (m.stage ?? 'new') === k).length}</div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <p role="alert" className="text-red-400 text-sm mt-6 border-l-2 border-red-400/50 pl-4">
            {error}
          </p>
        )}

        {status === 'loading' && <p className="mono-label text-ink/40 mt-10">Loading…</p>}

        {status !== 'loading' && shown.length === 0 && (
          <p className="text-ink/50 mt-16">
            {filter === 'all' ? 'No messages yet.' : 'Nothing here.'}
          </p>
        )}

        <div className="mt-2">
          {shown.map((m) => {
            const open = openId === m.id;
            return (
              <article key={m.id} className="border-b border-rule/10">
                <button
                  onClick={() => {
                    setOpenId(open ? null : m.id);
                    if (!m.read && !open) mutate(m.id, 'PATCH', { read: true });
                  }}
                  aria-expanded={open}
                  className="w-full text-left py-6 flex items-start gap-4 group"
                >
                  <span
                    aria-hidden="true"
                    className={`mt-2 size-2 shrink-0 rounded-full ${m.read ? 'bg-rule/20' : 'bg-primary'}`}
                  />
                  <span className="min-w-0 flex-grow">
                    <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className={`font-display tracking-tight text-lg md:text-xl ${m.read ? 'text-ink/70' : 'text-ink font-bold'} group-hover:text-accent transition-colors`}>
                        {m.name}
                      </span>
                      <span className="mono-label text-ink/50">{m.email}{m.phone ? `${m.email ? ' · ' : ''}${m.phone}` : ''}</span>
                    </span>
                    <span className="flex flex-wrap gap-x-4 mt-2">
                      <span className={`mono-label ${m.stage === 'won' ? 'text-accent' : m.stage === 'lost' ? 'text-ink/40' : 'text-ink'}`}>
                        {stageLabel(m.stage)}
                      </span>
                      {m.followUp && isOpen(m) && (
                        <span className={`mono-label ${isDue(m) ? 'text-red-400' : 'text-ink/50'}`}>Follow up {m.followUp}</span>
                      )}
                      {m.source !== 'contact' && <span className="mono-label text-ink/40">via {m.source}</span>}
                      <span className="mono-label text-accent">{m.projectType}</span>
                      <span className="mono-label text-ink/40">{fmt(m.createdAt)}</span>
                      {m.replies && m.replies.length > 0 && (
                        <span className="mono-label text-accent/80 flex items-center gap-1">
                          <span aria-hidden="true" className="material-symbols-outlined text-sm">reply</span>
                          Replied{m.replies.length > 1 ? ` ×${m.replies.length}` : ''}
                        </span>
                      )}
                    </span>
                    {!open && (
                      <span className="block text-ink/50 text-sm mt-3 line-clamp-1">{m.message}</span>
                    )}
                  </span>
                </button>

                {open && (
                  <div className="pb-8 pl-6 md:pl-10">
                    <p className="text-ink/75 text-base leading-relaxed whitespace-pre-wrap max-w-3xl">
                      {m.message}
                    </p>

                    <LeadEditor
                      key={`${m.id}-${m.stage}-${m.followUp}-${m.notes}`}
                      m={m}
                      onSave={(patch) => mutate(m.id, 'PATCH', patch)}
                    />

                    {/* Replies already sent */}
                    {m.replies && m.replies.length > 0 && (
                      <div className="mt-8 max-w-3xl border-l-2 border-primary/40 pl-5">
                        {m.replies.map((rep) => (
                          <div key={rep.sentAt} className="mb-5 last:mb-0">
                            <div className="mono-label text-accent mb-2">
                              You replied · {fmt(rep.sentAt)}
                            </div>
                            <p className="text-ink/60 text-sm leading-relaxed whitespace-pre-wrap">
                              {rep.body}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Composer (only when we have an email address) */}
                    {m.email && (
                    <div className="mt-8 max-w-3xl">
                      <label htmlFor={`reply-${m.id}`} className="mono-label text-ink/60 block mb-3">
                        Reply to {m.email}
                      </label>
                      <textarea
                        id={`reply-${m.id}`}
                        rows={5}
                        value={replies[m.id]?.body ?? ''}
                        onChange={(e) => setReply(m.id, { body: e.target.value, status: 'idle' })}
                        placeholder="Write your reply…"
                        className="w-full bg-transparent border border-rule/15 p-4 text-ink text-base leading-relaxed focus:outline-none focus:border-primary transition-colors resize-y placeholder:text-ink/25"
                      />

                      <div className="flex flex-wrap items-center gap-5 mt-4">
                        <Button
                          onClick={() => sendReply(m.id)}
                          disabled={
                            !replies[m.id]?.body?.trim() || replies[m.id]?.status === 'sending'
                          }
                          size="sm"
                          arrow={false}
                        >
                          {replies[m.id]?.status === 'sending' ? 'Sending…' : 'Send reply'}
                        </Button>

                        {/* Status */}
                        {replies[m.id]?.status === 'sent' && (
                          <span role="status" className="mono-label text-accent flex items-center gap-2">
                            <span aria-hidden="true" className="material-symbols-outlined text-base">check_circle</span>
                            Sent to {m.email}
                          </span>
                        )}
                        {replies[m.id]?.status === 'error' && (
                          <span role="alert" className="mono-label text-red-400 normal-case tracking-normal">
                            {replies[m.id]?.error}
                          </span>
                        )}

                        <a
                          href={`mailto:${m.email}?subject=${encodeURIComponent('Re: your message to DualSync')}`}
                          className="mono-label text-ink/50 hover:text-accent transition-colors"
                        >
                          Open in mail app
                        </a>
                      </div>
                    </div>
                    )}
                    {m.phone && (
                      <a
                        href={`https://wa.me/${m.phone.replace(/\D/g, '').replace(/^0/, '92')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mono-label text-accent hover:text-ink transition-colors inline-block mt-6"
                      >
                        Open WhatsApp chat with {m.phone}
                      </a>
                    )}

                    <div className="flex flex-wrap gap-6 mt-8 pt-6 border-t border-rule/10">
                      <button
                        onClick={() => mutate(m.id, 'PATCH', { read: !m.read })}
                        className="mono-label text-ink/50 hover:text-accent transition-colors"
                      >
                        Mark {m.read ? 'unread' : 'read'}
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('Delete this message permanently?')) mutate(m.id, 'DELETE');
                        }}
                        className="mono-label text-ink/50 hover:text-red-400 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Admin;
