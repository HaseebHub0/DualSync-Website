/**
 * Sales Leak Check quiz: questions, scoring and plain-English fixes.
 * Answers stay in the browser; nothing is posted to a server.
 */

export type LeakLevel = 'Low leak' | 'Some leaks' | 'High leak';

export type LeakOption = {
  id: string;
  label: string;
  /** Short label for the WhatsApp summary. */
  short: string;
  /** 0 = tight, 3 = high leak. Ignored for context-only questions. */
  score: number;
};

export type LeakQuestion = {
  id: string;
  prompt: string;
  /** Context-only questions (e.g. team size) do not affect the leak label. */
  scored: boolean;
  area?: string;
  fix?: string;
  options: LeakOption[];
};

export const LEAK_QUESTIONS: LeakQuestion[] = [
  {
    id: 'orders',
    prompt: 'How do orders reach your office?',
    scored: true,
    area: 'Orders',
    fix: 'Orders are re-typed from photos → book orders in an app that syncs to head office, even offline.',
    options: [
      { id: 'paper', label: 'Paper slips', short: 'Paper slips', score: 3 },
      { id: 'wa', label: 'WhatsApp photos or messages', short: 'WhatsApp photos', score: 3 },
      { id: 'phone', label: 'Phone calls', short: 'Phone calls', score: 2 },
      { id: 'app', label: 'An app', short: 'An app', score: 0 },
    ],
  },
  {
    id: 'stock',
    prompt: "How do you know today's stock?",
    scored: true,
    area: 'Stock',
    fix: 'Stock is counted late or guessed → sell from one live stock view the whole team trusts.',
    options: [
      { id: 'manual', label: 'Counted manually', short: 'Counted manually', score: 3 },
      { id: 'excel', label: 'Excel', short: 'Excel', score: 2 },
      { id: 'wrong', label: 'Software but often wrong', short: 'Software often wrong', score: 2 },
      { id: 'live', label: 'Real-time system', short: 'Real-time system', score: 0 },
    ],
  },
  {
    id: 'routes',
    prompt: "How are salesmen's visits and routes tracked?",
    scored: true,
    area: 'Routes',
    fix: 'Visits and routes are invisible → track check-ins with GPS so you see the day as it happens.',
    options: [
      { id: 'none', label: 'Not tracked', short: 'Not tracked', score: 3 },
      { id: 'calls', label: 'Calls and WhatsApp', short: 'Calls and WhatsApp', score: 2 },
      { id: 'part', label: 'Partly tracked', short: 'Partly tracked', score: 1 },
      { id: 'gps', label: 'Fully tracked with GPS', short: 'Fully tracked with GPS', score: 0 },
    ],
  },
  {
    id: 'cash',
    prompt: 'How is cash collection recorded?',
    scored: true,
    area: 'Cash',
    fix: 'Cash is written down later → record collection at the shop so nothing goes missing between the field and the office.',
    options: [
      { id: 'register', label: 'Paper register', short: 'Paper register', score: 3 },
      { id: 'excel', label: 'Excel later', short: 'Excel later', score: 2 },
      { id: 'late', label: 'Software, entered late', short: 'Software, entered late', score: 1 },
      { id: 'shop', label: 'Recorded at the shop', short: 'Recorded at the shop', score: 0 },
    ],
  },
  {
    id: 'team',
    prompt: 'How many order bookers / salesmen do you have?',
    scored: false,
    options: [
      { id: '1-5', label: '1–5', short: '1–5', score: 0 },
      { id: '6-20', label: '6–20', short: '6–20', score: 0 },
      { id: '21-50', label: '21–50', short: '21–50', score: 0 },
      { id: '50+', label: '50+', short: '50+', score: 0 },
    ],
  },
];

export type LeakAnswerMap = Record<string, string>;

export type LeakAreaResult = { area: string; fix: string; score: number };

export type LeakResult = {
  level: LeakLevel;
  areas: LeakAreaResult[];
  waMessage: string;
};

const SCORE_OF = (q: LeakQuestion, optionId: string) =>
  q.options.find((o) => o.id === optionId)?.score ?? 0;

const SHORT_OF = (q: LeakQuestion, optionId: string) =>
  q.options.find((o) => o.id === optionId)?.short ?? optionId;

/** Score Q1–Q4 only; pick top leak areas (score ≥ 1), up to 3. */
export function scoreLeakCheck(answers: LeakAnswerMap): LeakResult {
  const scored = LEAK_QUESTIONS.filter((q) => q.scored);
  let total = 0;
  const areas: LeakAreaResult[] = [];

  for (const q of scored) {
    const optionId = answers[q.id];
    if (!optionId || !q.area || !q.fix) continue;
    const score = SCORE_OF(q, optionId);
    total += score;
    if (score >= 1) areas.push({ area: q.area, fix: q.fix, score });
  }

  areas.sort((a, b) => b.score - a.score);
  const top = areas.slice(0, 3);

  let level: LeakLevel = 'Low leak';
  if (total >= 8) level = 'High leak';
  else if (total >= 4) level = 'Some leaks';

  const orders = SHORT_OF(LEAK_QUESTIONS[0], answers.orders ?? '');
  const stock = SHORT_OF(LEAK_QUESTIONS[1], answers.stock ?? '');
  const routes = SHORT_OF(LEAK_QUESTIONS[2], answers.routes ?? '');
  const cash = SHORT_OF(LEAK_QUESTIONS[3], answers.cash ?? '');
  const team = SHORT_OF(LEAK_QUESTIONS[4], answers.team ?? '');

  const waMessage =
    `Hi DualSync, I did the Leak Check. Orders: ${orders}. Stock: ${stock}. Routes: ${routes}. Cash: ${cash}. Team: ${team}. Result: ${level}.`;

  return { level, areas: top, waMessage };
}

export const leakWaHref = (message: string) =>
  `https://wa.me/923107951063?text=${encodeURIComponent(message)}`;
