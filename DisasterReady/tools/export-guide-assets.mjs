#!/usr/bin/env node
/**
 * Step 1 of 2 for the downloadable PDF guides.
 * Renders the site's cartoon illustrations to SVG and the guide text to JSON, into tools/.build/
 *   node tools/export-guide-assets.mjs
 * Step 2:  python3 tools/build_guide_pdfs.py   (needs: pip install reportlab cairosvg)
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const fe = join(root, 'frontend');
const build = join(root, 'tools/.build');
rmSync(build, { recursive: true, force: true });
mkdirSync(join(build, 'svg'), { recursive: true });

const entry = join(fe, '.guide-export.entry.jsx');
const bundle = join(fe, '.guide-export.tmp.mjs');
writeFileSync(entry, `
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { writeFileSync } from 'node:fs';
import DisasterArt from './src/components/illustrations/DisasterArt.jsx';
import KitItemArt from './src/components/illustrations/KitItemArt.jsx';
import StageArt from './src/components/illustrations/StageArt.jsx';
import { GuideStep, GUIDE_KEYS } from './src/components/illustrations/Guides.jsx';
import { DISASTERS } from './src/data/disasters.js';
import { CONTENT } from './src/data/disasterContent.js';
import { KIT_ITEMS } from './src/data/kit.js';
import { STAGES } from './src/data/safetyGuide.js';
const out = ${JSON.stringify(build)};
const svg = (name, el, w, h) => writeFileSync(out + '/svg/' + name + '.svg', renderToStaticMarkup(el).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" '));
DISASTERS.forEach((d) => svg('disaster-' + d.slug, <DisasterArt slug={d.slug} />, 960, 720));
['dch', 'sdr'].forEach((set) => GUIDE_KEYS(set).forEach((k) => svg(set + '-' + k, <GuideStep set={set} step={k} />, 640, 480)));
KIT_ITEMS.forEach((k) => svg('kit-' + k.id, <KitItemArt name={k.art} />, 256, 256));
['before', 'during', 'after'].forEach((s) => svg('stage-' + s, <StageArt stage={s} />, 640, 480));
writeFileSync(out + '/guides.json', JSON.stringify({ disasters: DISASTERS, content: CONTENT, kit: KIT_ITEMS, stages: STAGES.map(({ id, title, intro, points }) => ({ id, title, intro, points })) }, null, 1));
`);
try {
  execFileSync(join(fe, 'node_modules/.bin/esbuild'), [entry, '--bundle', '--platform=node', '--format=esm', `--outfile=${bundle}`, '--jsx=automatic', '--external:react', '--external:react-dom', '--log-level=error'], { stdio: 'inherit' });
  execFileSync('node', [bundle], { cwd: fe, stdio: 'inherit' });
  console.log('Assets written to tools/.build');
} finally {
  rmSync(entry, { force: true });
  rmSync(bundle, { force: true });
}
