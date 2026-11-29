import { DISASTERS } from './disasters';

/** Illustrated PDF guides. The files live in public/guides (built by tools/build_guide_pdfs.py). */
export const GUIDE_FILES = [
  ...DISASTERS.map((d) => ({ slug: d.slug, title: `${d.name} safety guide`, file: `/guides/${d.slug}.pdf`, pages: 4 })),
  { slug: 'emergency-kit-checklist', title: 'Emergency Kit checklist', file: '/guides/emergency-kit-checklist.pdf', pages: 1 },
  { slug: 'before-during-after', title: 'Before, During and After', file: '/guides/before-during-after.pdf', pages: 2 },
];

export const guideFor = (slug) => GUIDE_FILES.find((g) => g.slug === slug);
