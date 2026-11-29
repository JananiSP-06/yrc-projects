import { DISASTERS } from '../data/disasters';
import { CONTENT } from '../data/disasterContent';
import { CATEGORY_QUIZZES } from '../data/categoryQuizzes';
import { SCENARIOS } from '../data/scenarios';
import { SITUATIONS } from '../data/situations';
import { ESCAPES } from '../data/escape';
import { KIT_ITEMS } from '../data/kit';
import { BADGES, LEVELS } from '../data/badges';

/**
 * Everything a visitor has done, kept in this browser (LocalStorage). Nothing leaves the device.
 * Quiz best scores use the key  dr.best.<quizKey>  (the same keys the quiz component writes).
 */
export const PROGRESS_KEYS = ['dr.scenarios', 'dr.safeunsafe', 'dr.escape', ...DISASTERS.map((d) => `dr.best.disaster.${d.slug}`), ...CATEGORY_QUIZZES.map((q) => `dr.best.category.${q.key}`)];

const read = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage blocked: progress stays in memory only */
  }
};

/** Every quiz that counts towards points: 10 disaster quizzes and 3 category quizzes. */
export const QUIZ_LIST = [
  ...DISASTERS.map((d) => ({ key: `disaster.${d.slug}`, title: `${d.name} quiz`, total: CONTENT[d.slug].quiz.length })),
  ...CATEGORY_QUIZZES.map((q) => ({ key: `category.${q.key}`, title: q.title, total: q.questions.length })),
];

export function getProgress() {
  const quizzes = {};
  QUIZ_LIST.forEach((q) => { quizzes[q.key] = Number(read(`dr.best.${q.key}`, 0)) || 0; });
  const kitIds = read('dr.kit', []);
  return {
    quizzes,
    scenarios: read('dr.scenarios', {}),
    safeUnsafe: read('dr.safeunsafe', { best: 0 }),
    escape: read('dr.escape', {}),
    kit: Array.isArray(kitIds) ? kitIds.filter((id) => KIT_ITEMS.some((k) => k.id === id)).length : 0,
    pledge: !!read('dr.pledge', null),
  };
}

/** Records one attempt at a scenario or escape. "first" means the very first try was the safe one. */
function recordAttempt(storeKey, id, safe) {
  const all = read(storeKey, {});
  const cur = all[id] || { solved: false, first: false, tries: 0 };
  if (!cur.solved) {
    cur.tries += 1;
    if (safe) {
      cur.solved = true;
      cur.first = cur.tries === 1;
    }
  }
  write(storeKey, { ...all, [id]: cur });
}
export const recordScenario = (id, safe) => recordAttempt('dr.scenarios', id, safe);
export const recordEscape = (id, safe) => recordAttempt('dr.escape', id, safe);

export function recordSafeUnsafe(score) {
  const cur = read('dr.safeunsafe', { best: 0 });
  if (score > (cur.best || 0)) write('dr.safeunsafe', { best: score });
}

export function clearProgress() {
  PROGRESS_KEYS.forEach((k) => {
    try { window.localStorage.removeItem(k); } catch { /* ignore */ }
  });
}

const attemptPoints = (entry, first, later) => (entry?.solved ? (entry.first ? first : later) : 0);

/** Points: quizzes 10 each, scenarios 5 (3 if not first try), Safe or Unsafe up to 20, escapes 10 (6), kit up to 20, pledge 10. */
export function computePoints(p) {
  const quiz = QUIZ_LIST.reduce((sum, q) => sum + Math.round((Math.min(p.quizzes[q.key] || 0, q.total) / q.total) * 10), 0);
  const scenarios = SCENARIOS.reduce((sum, s) => sum + attemptPoints(p.scenarios[s.id], 5, 3), 0);
  const safeUnsafe = Math.round((Math.min(p.safeUnsafe.best || 0, SITUATIONS.length) / SITUATIONS.length) * 20);
  const escape = ESCAPES.reduce((sum, e) => sum + attemptPoints(p.escape[e.id], 10, 6), 0);
  const kit = Math.round((p.kit / KIT_ITEMS.length) * 20);
  const pledge = p.pledge ? 10 : 0;
  const max = QUIZ_LIST.length * 10 + SCENARIOS.length * 5 + 20 + ESCAPES.length * 10 + 20 + 10;
  const breakdown = [
    { label: 'Quizzes', points: quiz, max: QUIZ_LIST.length * 10 },
    { label: 'What Would You Do?', points: scenarios, max: SCENARIOS.length * 5 },
    { label: 'Safe or Unsafe?', points: safeUnsafe, max: 20 },
    { label: 'Escape Challenge', points: escape, max: ESCAPES.length * 10 },
    { label: 'Emergency Kit', points: kit, max: 20 },
    { label: 'Safety Pledge', points: pledge, max: 10 },
  ];
  return { points: quiz + scenarios + safeUnsafe + escape + kit + pledge, max, breakdown };
}

/** The highest level reached (or null before any points), and what comes next. */
export function levelFor(points) {
  const reached = [...LEVELS].reverse().find((l) => points >= l.min) || null;
  const next = LEVELS.find((l) => points < l.min) || null;
  return { level: reached, next, toNext: next ? next.min - points : 0 };
}

const percent = (p, q) => (p.quizzes[q.key] || 0) / q.total;

/** Which badges are earned. Same names the backend uses for achievements. */
export function badgeStatus(p) {
  const passed = QUIZ_LIST.filter((q) => percent(p, q) >= 0.8).length;
  const earned = {
    'quiz-starter': QUIZ_LIST.some((q) => (p.quizzes[q.key] || 0) > 0),
    'perfect-score': QUIZ_LIST.some((q) => (p.quizzes[q.key] || 0) >= q.total),
    'quiz-explorer': passed >= 5,
    'quiz-champion': passed === QUIZ_LIST.length,
    'scenario-star': SCENARIOS.every((s) => p.scenarios[s.id]?.solved),
    'sharp-eyes': (p.safeUnsafe.best || 0) >= SITUATIONS.length,
    pathfinder: ESCAPES.every((e) => p.escape[e.id]?.solved),
    'kit-complete': p.kit === KIT_ITEMS.length,
    'pledge-taken': p.pledge,
  };
  return BADGES.map((b) => ({ ...b, earned: !!earned[b.id] }));
}
