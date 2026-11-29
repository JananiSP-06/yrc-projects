import { CATEGORY_QUIZZES } from '../data/categoryQuizzes';
import { SCENARIOS } from '../data/scenarios';
import { SITUATIONS } from '../data/situations';
import { ESCAPES } from '../data/escape';
import { KIT_ITEMS } from '../data/kit';
import { BADGES, LEVELS } from '../data/badges';
import { clearProgress, badgeStatus, computePoints, getProgress, levelFor, QUIZ_LIST, recordEscape, recordSafeUnsafe, recordScenario } from '../utils/progress';

describe('content quality', () => {
  it('category quizzes are valid: 5 to 10 questions, 4 options, a valid answer, an explanation', () => {
    expect(CATEGORY_QUIZZES.map((q) => q.key)).toEqual(['general', 'fire-safety', 'other-disasters']);
    CATEGORY_QUIZZES.forEach((quiz) => {
      expect(quiz.questions.length).toBeGreaterThanOrEqual(5);
      expect(quiz.questions.length).toBeLessThanOrEqual(10);
      quiz.questions.forEach((q) => {
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThan(4);
        expect(q.why.length).toBeGreaterThan(10);
      });
    });
  });

  it('every scenario has exactly one safe option, and every option explains why', () => {
    expect(SCENARIOS.length).toBeGreaterThanOrEqual(8);
    expect(new Set(SCENARIOS.map((s) => s.id)).size).toBe(SCENARIOS.length);
    SCENARIOS.forEach((s) => {
      expect(s.options).toHaveLength(4);
      expect(s.options.filter((o) => o.safe)).toHaveLength(1);
      s.options.forEach((o) => expect(o.why.length).toBeGreaterThan(10));
      expect(s.instead.length).toBeGreaterThan(10);
      expect(s.after.length).toBeGreaterThan(10);
    });
  });

  it('safe-or-unsafe has a fair mix and an explanation for each card', () => {
    expect(SITUATIONS).toHaveLength(12);
    expect(SITUATIONS.filter((s) => s.safe)).toHaveLength(6);
    SITUATIONS.forEach((s) => expect(s.why.length).toBeGreaterThan(10));
  });

  it('every escape has exactly one safe route (A, B, C)', () => {
    expect(ESCAPES).toHaveLength(3);
    ESCAPES.forEach((e) => {
      expect(e.routes.map((r) => r.id)).toEqual(['A', 'B', 'C']);
      expect(e.routes.filter((r) => r.safe)).toHaveLength(1);
    });
  });

  it('level names match the brief, in order', () => {
    expect(LEVELS.map((l) => l.name)).toEqual(['Safety Beginner', 'Preparedness Explorer', 'Emergency Expert', 'Disaster Champion']);
    expect(BADGES.length).toBe(9);
  });
});

describe('points, levels and badges', () => {
  const full = () => ({
    quizzes: Object.fromEntries(QUIZ_LIST.map((q) => [q.key, q.total])),
    scenarios: Object.fromEntries(SCENARIOS.map((s) => [s.id, { solved: true, first: true, tries: 1 }])),
    safeUnsafe: { best: SITUATIONS.length },
    escape: Object.fromEntries(ESCAPES.map((e) => [e.id, { solved: true, first: true, tries: 1 }])),
    kit: KIT_ITEMS.length,
    pledge: true,
  });

  it('a new visitor has zero points and no level', () => {
    const p = getProgress();
    const { points } = computePoints(p);
    expect(points).toBe(0);
    expect(levelFor(points).level).toBeNull();
    expect(badgeStatus(p).every((b) => !b.earned)).toBe(true);
  });

  it('doing everything perfectly earns the maximum, the top level and every badge', () => {
    const { points, max } = computePoints(full());
    expect(points).toBe(max);
    expect(max).toBe(QUIZ_LIST.length * 10 + SCENARIOS.length * 5 + 20 + ESCAPES.length * 10 + 20 + 10);
    expect(levelFor(points).level.name).toBe('Disaster Champion');
    expect(levelFor(points).next).toBeNull();
    expect(badgeStatus(full()).every((b) => b.earned)).toBe(true);
  });

  it('level boundaries are exact', () => {
    expect(levelFor(0).level).toBeNull();
    expect(levelFor(1).level.name).toBe('Safety Beginner');
    expect(levelFor(49).level.name).toBe('Safety Beginner');
    expect(levelFor(50).level.name).toBe('Preparedness Explorer');
    expect(levelFor(119).level.name).toBe('Preparedness Explorer');
    expect(levelFor(120).level.name).toBe('Emergency Expert');
    expect(levelFor(199).level.name).toBe('Emergency Expert');
    expect(levelFor(200).level.name).toBe('Disaster Champion');
    expect(levelFor(49).toNext).toBe(1);
  });

  it('a first-try scenario is worth more than a later success, and a failure alone is worth nothing', () => {
    recordScenario('flood-road', false);
    expect(computePoints(getProgress()).points).toBe(0);
    recordScenario('flood-road', true); // solved on the second try
    expect(computePoints(getProgress()).breakdown[1].points).toBe(3);
    recordScenario('cyclone-calm', true); // solved first try
    expect(computePoints(getProgress()).breakdown[1].points).toBe(8);
    recordScenario('flood-road', false); // already solved: later attempts change nothing
    expect(getProgress().scenarios['flood-road']).toMatchObject({ solved: true, first: false });
  });

  it('safe-or-unsafe keeps only the best round', () => {
    recordSafeUnsafe(7); recordSafeUnsafe(5); recordSafeUnsafe(9);
    expect(getProgress().safeUnsafe.best).toBe(9);
    expect(computePoints(getProgress()).breakdown[2].points).toBe(15);
  });

  it('escape points, the Pathfinder badge and reset', () => {
    ESCAPES.forEach((e) => recordEscape(e.id, true));
    const p = getProgress();
    expect(computePoints(p).breakdown[3].points).toBe(30);
    expect(badgeStatus(p).find((b) => b.id === 'pathfinder').earned).toBe(true);
    clearProgress();
    expect(computePoints(getProgress()).points).toBe(0);
  });

  it('quiz badges follow the 80% rule', () => {
    const p = getProgress();
    QUIZ_LIST.slice(0, 5).forEach((q) => { p.quizzes[q.key] = Math.ceil(q.total * 0.8); });
    const status = Object.fromEntries(badgeStatus(p).map((b) => [b.id, b.earned]));
    expect(status['quiz-explorer']).toBe(true);
    expect(status['quiz-champion']).toBe(false);
    expect(status['perfect-score']).toBe(false);
  });
});
