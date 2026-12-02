import React, { useEffect, useRef, useState } from 'react';
import type { Workflow, WorkflowTone } from '../../data/workflows';
import { BitsSplit } from '../bits/DualSyncBits';
import { Client, MC, MRubberSegment, MSquishSwitch, Tip } from '../bits/Micro';

/**
 * Explanatory workflow animation. One record ("packet") travels stage by
 * stage; the active stage is highlighted and explained.
 *
 * - Every stage's text is in the server-rendered HTML (crawlable, readable
 *   without JS). On wide screens the per-stage text is visually replaced by
 *   one detail card; on phones the list itself is the layout.
 * - Auto-advances only while on screen (IntersectionObserver) and never under
 *   prefers-reduced-motion. A visible Pause control satisfies WCAG 2.2.2.
 * - Only transform/opacity/colour transitions; no canvas, no rAF loop.
 */

const TONE_LABEL: Record<WorkflowTone, string> = {
  field: 'In the field',
  offline: 'Offline',
  sync: 'Syncing',
  ai: 'AI step',
  human: 'Human check',
  system: 'System',
};

const STEP_MS = 2800;

type Props = {
  flow: Workflow;
  /** Heading level for the workflow title (the surrounding section owns the h2). */
  as?: 'h2' | 'h3';
  /** Hide the title/lead when the parent section already says it. */
  bare?: boolean;
  className?: string;
};

const WorkflowViz: React.FC<Props> = ({ flow, as: H = 'h3', bare = false, className }) => {
  const n = flow.stages.length;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      setReduced(mq.matches);
      if (mq.matches) setPlaying(false);
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible || reduced) return;
    // Hold a little longer on the last stage before looping.
    const delay = active === n - 1 ? STEP_MS * 1.6 : STEP_MS;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % n), delay);
    return () => window.clearTimeout(t);
  }, [playing, visible, reduced, active, n]);

  const go = (i: number) => {
    setActive((i + n) % n);
    setPlaying(false);
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      go(i + 1);
      (root.current?.querySelectorAll<HTMLButtonElement>('.v3-wf-node')[(i + 1) % n])?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      go(i - 1);
      (root.current?.querySelectorAll<HTMLButtonElement>('.v3-wf-node')[(i - 1 + n) % n])?.focus();
    }
  };

  const playBtn = (
    <button
      type="button"
      className="v3-wf-btn v3-wf-play"
      onClick={() => setPlaying((p) => !p)}
      aria-pressed={!playing}
      disabled={reduced}
    >
      {playing && !reduced ? 'Pause' : 'Play'}
    </button>
  );
  const s = flow.stages[active];
  const style = { '--n': n, '--a': active } as React.CSSProperties;

  return (
    <div ref={root} className={`v3-wf${className ? ` ${className}` : ''}`} style={style} data-flow={flow.id}>
      {!bare && (
        <div className="v3-wf-head">
          <span className="v3-wf-label">{flow.label}</span>
          <H className="v3-wf-title">{flow.title}</H>
          <p className="v3-wf-lead">{flow.lead}</p>
        </div>
      )}

      <div className="v3-wf-body">
        <div className="v3-wf-railbox">
          <span className="v3-wf-line" aria-hidden="true">
            <span className="v3-wf-fill" />
            <span className="v3-wf-packet" />
          </span>
          <ol className="v3-wf-rail" aria-label={`${flow.label}: ${n} stages`}>
            {flow.stages.map((st, i) => {
              const state = i === active ? ' is-on' : i < active ? ' is-done' : '';
              return (
                <li key={st.k} className={`v3-wf-item v3-wf-t-${st.tone}${state}`}>
                  {st.group && (i === 0 || flow.stages[i - 1].group !== st.group) && (
                    <span className="v3-wf-group">{st.group}</span>
                  )}
                  <button
                    type="button"
                    className="v3-wf-node"
                    aria-current={i === active ? 'step' : undefined}
                    onClick={() => go(i)}
                    onKeyDown={(e) => onKey(e, i)}
                  >
                    <span className="v3-wf-dot" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <span className="v3-wf-k">{st.k}</span>
                  </button>
                  <div className="v3-wf-text">
                    <span className="v3-wf-t">{st.t}</span>
                    <span className="v3-wf-p">{st.p}</span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Visual duplicate of the active stage for wide screens; the list above carries the text for AT and crawlers. */}
        <div className="v3-wf-detail" aria-hidden="true">
          <div className="v3-wf-detail-top">
            <span className="v3-wf-step">
              Step {active + 1} of {n}
              {s.group ? ` · ${s.group}` : ''}
            </span>
            <span className={`v3-wf-tone v3-wf-tone-${s.tone}`}>{TONE_LABEL[s.tone]}</span>
          </div>
          <div className="v3-wf-detail-body" key={active}>
            <BitsSplit text={s.t} tag="p" className="v3-wf-detail-t" trigger="load" />
            <p className="v3-wf-detail-p">{s.p}</p>
            <div className="v3-wf-chip">
              <span className="v3-wf-chip-dot" />
              {s.packet}
            </div>
          </div>
        </div>
      </div>

      <div className="v3-wf-foot">
        <div className="v3-wf-ctrl">
          <Tip content="Previous stage" shortcut="←">
            <button type="button" className="v3-wf-btn" onClick={() => go(active - 1)} aria-label="Previous stage">
              ←
            </button>
          </Tip>
          <Client fallback={playBtn}>
            <span className="v3-wf-auto">
              <MSquishSwitch
                checked={playing && !reduced}
                onChange={(c) => setPlaying(c)}
                disabled={reduced}
                ariaLabel="Auto-play stages"
                trackColor={MC.track}
                trackOnColor={MC.ink}
                thumbColor={MC.white}
                thumbOnColor={MC.signal}
                width={44}
                height={26}
              />
              <span className="v3-wf-auto-l" aria-hidden="true">Auto-play</span>
            </span>
          </Client>
          <Tip content="Next stage" shortcut="→">
            <button type="button" className="v3-wf-btn" onClick={() => go(active + 1)} aria-label="Next stage">
              →
            </button>
          </Tip>
        </div>
        <p className="v3-wf-note">{flow.note}</p>
      </div>
    </div>
  );
};

/** Several workflows behind one set of tabs (used on the home page). */
export const WorkflowTabs: React.FC<{ flows: Workflow[] }> = ({ flows }) => {
  const [i, setI] = useState(0);
  const nativeTabs = (
    <div className="v3-wf-tablist" role="radiogroup" aria-label="Workflows">
      {flows.map((f, k) => (
        <button
          key={f.id}
          type="button"
          role="radio"
          aria-checked={k === i}
          className="v3-wf-tab"
          onClick={() => setI(k)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
  return (
    <div className="v3-wf-tabs">
      <Client fallback={nativeTabs}>
        <div className="v3-wf-seg">
          <MRubberSegment
            items={flows.map((f) => ({ value: f.id, label: f.label }))}
            value={flows[i].id}
            onChange={(_, k) => setI(k)}
            aria-label="Workflows"
            trackColor={MC.track}
            thumbColor={MC.ink}
            textColor={MC.muted}
            activeTextColor={MC.paper}
            size="md"
            radius={999}
          />
        </div>
      </Client>
      <div>
        <WorkflowViz key={flows[i].id} flow={flows[i]} />
      </div>
    </div>
  );
};

export default WorkflowViz;
