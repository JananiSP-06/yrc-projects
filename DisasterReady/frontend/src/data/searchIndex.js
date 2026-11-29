import { DISASTERS } from './disasters';
import { CONTENT } from './disasterContent';
import { KIT_ITEMS } from './kit';
import { MYTHS } from './myths';
import { DAILY_TIPS } from './tips';
import { OFFICIAL_LINKS } from './resources';
import { NAV_ITEMS } from './navigation';

/** Client-side search index. From Stage 6 this can be swapped for a backend search endpoint. */
export const SEARCH_INDEX = [
  ...DISASTERS.map((d) => ({ type: 'Disaster guides', title: d.name, text: d.summary, to: `/explore/${d.slug}` })),
  ...DISASTERS.flatMap((d) =>
    CONTENT[d.slug].during.map((s) => ({ type: 'Safety tips', title: `${d.name}: during`, text: s.text, to: `/explore/${d.slug}#during` }))
  ),
  ...DAILY_TIPS.map((t) => ({ type: 'Safety tips', title: 'Daily safety tip', text: t, to: '/' })),
  ...KIT_ITEMS.map((k) => ({ type: 'Emergency kit', title: k.name, text: k.why, to: '/emergency-kit' })),
  ...MYTHS.map((m) => ({ type: 'Myth vs Fact', title: m.myth, text: m.fact, to: '/myth-vs-fact' })),
  ...OFFICIAL_LINKS.map((l) => ({ type: 'Official resources', title: l.title, text: l.note, to: '/emergency-help' })),
  ...NAV_ITEMS.map((n) => ({ type: 'Pages', title: n.label, text: '', to: n.to })),
];

export function search(query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return SEARCH_INDEX.filter((e) => {
    const hay = `${e.title} ${e.text}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  });
}
