import React, { useEffect, useRef, useState } from 'react';
import { track } from '../../lib/analytics';
import { Client, MC, MCallChip, MSquishSwitch } from '../bits/Micro';

type CallLike = { end: () => Promise<void>; mute: () => void; unmute: () => void };
type Phase = 'idle' | 'connecting' | 'live' | 'ended' | 'error';

/** Longest demo call. The agent also has its own limit in the Retell dashboard. */
const MAX_SECONDS = 120;

/**
 * A live voice call with the demo receptionist, in the browser. The visitor
 * allows the microphone and talks; audio goes to Retell AI (api.retellai.com).
 * The Retell SDK is loaded only when the visitor presses Start, so it costs
 * nothing on the page until then. The key below is Retell's PUBLIC key: it can
 * only start calls for allowed domains and cannot read or change anything.
 */
const VoiceDemo: React.FC<{ agentId: string; label: string }> = ({ agentId, label }) => {
  const key = import.meta.env.VITE_RETELL_PUBLIC_KEY as string | undefined;
  const [phase, setPhase] = useState<Phase>('idle');
  const [muted, setMuted] = useState(false);
  const [secs, setSecs] = useState(0);
  const [error, setError] = useState('');
  const call = useRef<CallLike | null>(null);

  useEffect(() => {
    if (phase !== 'live') return;
    setSecs(0);
    const t = window.setInterval(() => setSecs((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (phase === 'live' && secs >= MAX_SECONDS) void stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secs, phase]);

  useEffect(() => () => void call.current?.end().catch(() => undefined), []);

  const stop = async () => {
    try {
      await call.current?.end();
    } catch {
      /* already ended */
    }
    setPhase('ended');
  };

  const start = async () => {
    if (!key) return;
    setError('');
    setMuted(false);
    setPhase('connecting');
    track('cta_click', `Voice demo started: ${label}`);
    try {
      const { RetellClient } = await import('retell-client-js-sdk');
      const client = new RetellClient({ key });
      const session = client.createWebCall({
        agent_id: agentId,
        hooks: {
          onStatus: (s) => {
            if (s === 'live') setPhase('live');
            if (s === 'ended') setPhase((p) => (p === 'error' ? p : 'ended'));
          },
          onEnd: () => setPhase((p) => (p === 'error' ? p : 'ended')),
          onError: (e) => {
            const msg = /permission|denied|notallowed/i.test(e.message)
              ? 'The microphone is blocked. Allow it in your browser and try again.'
              : 'The call could not connect. Please try again, or message us on WhatsApp.';
            setError(msg);
            setPhase('error');
          },
        },
      });
      call.current = session;
    } catch {
      setError('The call could not start. Please try again, or message us on WhatsApp.');
      setPhase('error');
    }
  };

  if (!key) {
    return <div className="v3-voice"><p className="v3-voice-note">The live call demo is not switched on yet. Message us on WhatsApp and we will play you a demo.</p></div>;
  }

  const busy = phase === 'connecting' || phase === 'live';
  const toggleMute = () => {
    if (muted) call.current?.unmute();
    else call.current?.mute();
    setMuted(!muted);
  };
  return (
    <div className="v3-voice">
      <div className={`v3-voice-orb${phase === 'live' ? ' v3-voice-live' : ''}`} aria-hidden="true" />
      {phase !== 'idle' && (
        <Client fallback={null}>
          <div className="v3-voice-chip" aria-hidden="true">
            <MCallChip
              icon="terminal"
              name="Retell call"
              argument="demo clinic agent"
              status={phase === 'ended' ? 'done' : phase === 'error' ? 'error' : 'running'}
              expectedMs={120000}
              showTimer
              color={MC.paper}
              surfaceColor="rgba(246,248,247,0.08)"
              progressColor={MC.signal}
              doneColor={MC.signal}
              errorColor="#f97316"
              onRetry={() => void start()}
            />
          </div>
        </Client>
      )}
      <div className="v3-voice-status" role="status" aria-live="polite">
        {phase === 'idle' && 'Ready. Press start and say hello.'}
        {phase === 'connecting' && 'Connecting… allow the microphone if your browser asks.'}
        {phase === 'live' && `Live call · ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`}
        {phase === 'ended' && 'Call ended. You can start another.'}
        {phase === 'error' && error}
      </div>
      <div className="v3-voice-actions">
        {!busy ? (
          <button type="button" className="v3-voice-btn" onClick={() => void start()}>
            {phase === 'idle' ? 'Start demo call' : 'Start again'}
          </button>
        ) : (
          <>
            <button type="button" className="v3-voice-btn v3-voice-end" onClick={() => void stop()}>End call</button>
            {phase === 'live' && (
              <Client
                fallback={
                  <button type="button" className="v3-voice-btn v3-voice-ghost" aria-pressed={muted} onClick={toggleMute}>
                    {muted ? 'Unmute' : 'Mute'}
                  </button>
                }
              >
                <span className="v3-voice-mute">
                  <MSquishSwitch
                    checked={muted}
                    onChange={toggleMute}
                    ariaLabel="Mute microphone"
                    trackColor="rgba(246,248,247,0.18)"
                    trackOnColor={MC.signal}
                    thumbColor={MC.paper}
                    thumbOnColor={MC.ink}
                    width={44}
                    height={26}
                  />
                  <span aria-hidden="true">Mute</span>
                </span>
              </Client>
            )}
          </>
        )}
      </div>
      <p className="v3-voice-note">
        This is a demo with a made-up clinic. Your voice goes to Retell AI, which runs the call and may keep a recording and transcript. Calls last about two minutes at most. Please do not share personal details.
      </p>
    </div>
  );
};

export default VoiceDemo;
