/** Awareness-day date helpers. Rules (not hard-coded years) so dates never go stale. */

const nthWeekday = (year, monthIndex, weekday, n) => {
  const first = new Date(year, monthIndex, 1);
  const offset = (weekday - first.getDay() + 7) % 7;
  return new Date(year, monthIndex, 1 + offset + (n - 1) * 7);
};

export const AWARENESS_DAYS = [
  { id: 'iddrr', title: 'International Day for Disaster Risk Reduction', short: 'Disaster Risk Reduction Day', rule: { month: 9, day: 13 }, tone: 'ocean', blurb: 'A day to talk about reducing disaster risk in our homes, schools and neighbourhoods.', art: 'before', importance: 'It reminds everyone that preparing ahead reduces harm when a disaster strikes.', activity: 'Hold a class or family discussion: what are the hazards near us, and what can we do about them?' },
  { id: 'tsunami', title: 'World Tsunami Awareness Day', short: 'Tsunami Awareness Day', rule: { month: 10, day: 5 }, tone: 'coral', blurb: 'Learn the natural warning signs of a tsunami and how to move to higher ground.', art: 'tsunamis', importance: 'Tsunamis can come with little time to act, so knowing the natural signs saves lives.', activity: 'Walk a safe route to higher ground with your family or class, and talk about the natural warning signs.' },
  { id: 'environment', title: 'World Environment Day', short: 'World Environment Day', rule: { month: 5, day: 5 }, tone: 'leaf', blurb: 'Healthy forests, rivers and coasts help protect us from many hazards.', art: 'landslides', importance: 'Trees, wetlands and clean rivers help hold soil, soak up rain and cool the air.', activity: 'Plant a native sapling, or clean up a drain or pond edge with your school or neighbours.' },
  { id: 'first-aid', title: 'World First Aid Day', short: 'World First Aid Day', rule: { month: 8, weekday: 6, nth: 2 }, tone: 'rose', blurb: 'Learn basic first aid. Quick, calm help can save a life.', art: 'firstaid', importance: 'Quick first aid in the first minutes can make a big difference before help arrives.', activity: 'Join a first aid session run by a recognised organisation, and check that your first aid kit is complete.' },
];

export function dateInYear(day, year) {
  const { month, day: d, weekday, nth } = day.rule;
  return weekday !== undefined ? nthWeekday(year, month, weekday, nth) : new Date(year, month, d);
}

const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/** Next occurrence of each day (today counts), sorted soonest first. */
export function upcomingAwarenessDays(from = new Date(), limit = 4) {
  const today = startOfDay(from);
  return AWARENESS_DAYS.map((day) => {
    let date = dateInYear(day, today.getFullYear());
    if (date < today) date = dateInYear(day, today.getFullYear() + 1);
    const daysAway = Math.round((date - today) / 86400000);
    return { ...day, date, daysAway };
  })
    .sort((a, b) => a.date - b.date)
    .slice(0, limit);
}

export const formatDate = (d) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
export const daysAwayLabel = (n) => (n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : `In ${n} days`);

/** yyyy-mm-dd from the LOCAL date parts. (toISOString would shift the day for people east of UTC, such as India.) */
export const isoDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
