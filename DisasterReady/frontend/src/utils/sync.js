import api, { getToken } from '../services/api';
import { LEVELS } from '../data/badges';
import { badgeStatus, computePoints, getProgress } from './progress';

/** Badges the browser earns itself. Quiz badges are awarded by the server from real results, so they are not sent. */
const BROWSER_BADGES = { 'scenario-star': 'Scenario Star', 'sharp-eyes': 'Sharp Eyes', pathfinder: 'Pathfinder', 'kit-complete': 'Kit Complete', 'pledge-taken': 'Pledge Taken' };

/** Names of the game badges and levels this browser has earned so far. */
export function earnedBrowserAchievements() {
  const progress = getProgress();
  const badges = badgeStatus(progress).filter((b) => b.earned && BROWSER_BADGES[b.id]).map((b) => BROWSER_BADGES[b.id]);
  const { points } = computePoints(progress);
  const levels = LEVELS.filter((l) => points >= l.min).map((l) => l.name);
  return [...badges, ...levels];
}

/** Saves this browser's game badges and levels to the signed-in account. Quietly does nothing if signed out or offline. */
export async function syncBadges() {
  if (!getToken()) return [];
  const names = earnedBrowserAchievements();
  const saved = [];
  for (const name of names) {
    try {
      await api.post('/users/achievements', { name });
      saved.push(name);
    } catch {
      /* ignore one failure; the next sync tries again */
    }
  }
  return saved;
}
