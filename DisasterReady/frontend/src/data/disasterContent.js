import { content1 } from './content1';
import { content2 } from './content2';
import { DISASTERS } from './disasters';

export const CONTENT = { ...content1, ...content2 };

/** Summary (name, category, illustration slug) merged with the full guide. */
export function getDisaster(slug) {
  const base = DISASTERS.find((d) => d.slug === slug);
  if (!base || !CONTENT[slug]) return null;
  return { ...base, ...CONTENT[slug] };
}
