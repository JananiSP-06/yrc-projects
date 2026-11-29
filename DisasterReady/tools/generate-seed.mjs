#!/usr/bin/env node
/**
 * Generates the backend seed files from the frontend content, so the two never drift apart.
 *   node tools/generate-seed.mjs
 * Writes:
 *   backend/src/main/resources/data.sql
 *   backend/src/main/resources/seed/emergency-kit.json
 *   backend/src/main/resources/seed/locations.json
 * data.sql only loads each seed version once (tracked in the seed_history table), so administrator edits and deletions are never undone.
 * To ship new content later, add a new versioned block (like content-v2) rather than changing an old one.
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const fe = (p) => import(join(root, 'frontend/src', p));
const { DISASTERS } = await fe('data/disasters.js');
const { content1 } = await fe('data/content1.js');
const { content2 } = await fe('data/content2.js');
const { DAILY_TIPS } = await fe('data/tips.js');
const { STAGES } = await fe('data/safetyGuide.js');
const { KIT_ITEMS } = await fe('data/kit.js');
const { AREAS_WITH_DISTRICTS } = await fe('data/areas.js');
const { OFFICIAL_LINKS } = await fe('data/resources.js');
const { AWARENESS_DAYS, dateInYear } = await fe('utils/dates.js');
const { CATEGORY_QUIZZES } = await fe('data/categoryQuizzes.js');

const CONTENT = { ...content1, ...content2 };
const SEED_VERSION = 'content-v1';
const GUARD = `WHERE NOT EXISTS (SELECT 1 FROM seed_history WHERE name = '${SEED_VERSION}')`;
const V2 = 'content-v2'; // Stage 5: category quizzes. Added on top of v1, so databases already at v1 receive it too.
const GUARD_V2 = `WHERE NOT EXISTS (SELECT 1 FROM seed_history WHERE name = '${V2}')`;
const ONLY_V1 = process.env.SEED_ONLY_V1 === '1'; // used only to test the upgrade path

// ---------- SQL helpers ----------
const esc = (s) => {
  if (/[\r\n]/.test(s)) throw new Error('Seed text may not contain line breaks: ' + s.slice(0, 60));
  return String(s).replace(/\\/g, '\\\\').replace(/'/g, "''");
};
const str = (s) => (s === null || s === undefined ? 'NULL' : `'${esc(s)}'`);
const json = (v) => str(JSON.stringify(v));
const disasterId = (slug) => `(SELECT id FROM disasters WHERE slug = ${str(slug)})`;

/** INSERT IGNORE ... SELECT from literal rows, only if this seed version has not been loaded yet. */
function insertBlock(table, columns, rows) {
  const sel = rows
    .map((r, i) => 'SELECT ' + r.map((v, j) => (i === 0 ? `${v} AS ${columns[j]}` : v)).join(', '))
    .join('\nUNION ALL ');
  return `INSERT IGNORE INTO ${table} (${columns.join(', ')})\nSELECT * FROM (\n${sel}\n) v\n${GUARD};\n`;
}

const out = [];
out.push(`-- GENERATED FILE. Do not edit by hand: change the content in frontend/src/data and run  node tools/generate-seed.mjs
-- Seed version: ${SEED_VERSION}. Loads once. Safe to run repeatedly. Explicit ids keep every row linked to its parent.
`);

// ---------- disasters ----------
out.push(insertBlock('disasters', ['name', 'slug', 'description', 'category', 'illustration_url'],
  DISASTERS.map((d) => [str(d.name), str(d.slug), str(d.summary), str(d.category.toUpperCase()), str(`svg:${d.slug}`)])));

// ---------- sections ----------
const sections = [];
let sid = 0;
const add = (slug, type, title, content, order) => sections.push([sid += 1, disasterId(slug), str(type), str(title), json(content), order]);
const SOURCE_SETS = (slug) => {
  const by = (t) => OFFICIAL_LINKS.find((l) => l.title === t);
  const set = [by('NDMA'), by('NIDM'), by('Sachet')];
  if (['floods', 'cyclones', 'landslides', 'heatwaves', 'thunderstorms-lightning', 'droughts', 'tsunamis'].includes(slug)) set.push(by('IMD'));
  if (['forest-fires', 'building-fires'].includes(slug)) set.push(by('112 India'));
  return set.map((l) => ({ title: `${l.title}: ${l.note}`, url: l.url }));
};
for (const d of DISASTERS) {
  const c = CONTENT[d.slug];
  let o = 0;
  add(d.slug, 'KEY_MESSAGE', 'Most important message', c.keyMessage, (o += 1));
  add(d.slug, 'UNDERSTAND', 'Understanding the disaster', c.understand, (o += 1));
  add(d.slug, 'WARNING_SIGNS', 'Warning signs', c.warning, (o += 1));
  c.before.forEach((g) => add(d.slug, 'BEFORE', g.title, g.items, (o += 1)));
  add(d.slug, 'DURING', 'During the disaster', c.during, (o += 1));
  c.after.forEach((g) => add(d.slug, 'AFTER', g.title, g.items, (o += 1)));
  add(d.slug, 'NEVER', 'Things you should NEVER do', c.never, (o += 1));
  add(d.slug, 'CHECKLIST', `${d.name} emergency checklist`, c.checklist, (o += 1));
  add(d.slug, 'RELATED', 'Related disaster guides', c.related, (o += 1));
  if (c.extra) add(d.slug, 'EXTRA', 'Illustrated guide', { guide: c.extra }, (o += 1));
  add(d.slug, 'SOURCES', 'Read more from official sources', SOURCE_SETS(d.slug), (o += 1));
}
out.push(insertBlock('disaster_sections', ['id', 'disaster_id', 'section_type', 'title', 'content', 'display_order'], sections));

// ---------- safety tips ----------
const tips = [];
let tid = 0;
const tip = (title, description, slug, stage) => tips.push([tid += 1, str(title), str(description), slug ? disasterId(slug) : 'NULL', str(stage)]);
const DAILY_STAGE = ['BEFORE', 'BEFORE', 'BEFORE', 'DURING', 'DURING', 'DURING', 'DURING', 'DURING', 'BEFORE', 'BEFORE', 'BEFORE', 'AFTER', 'AFTER', 'DURING', 'AFTER'];
if (DAILY_STAGE.length !== DAILY_TIPS.length) throw new Error('DAILY_STAGE must match DAILY_TIPS');
STAGES.forEach((s) => s.points.forEach(([t, d]) => tip(t, d, null, s.id.toUpperCase())));
DAILY_TIPS.forEach((t, i) => tip('Safety tip', t, null, DAILY_STAGE[i]));
for (const d of DISASTERS) {
  const c = CONTENT[d.slug];
  c.before[0].items.slice(0, 2).forEach((t) => tip(`${d.name}: before`, t, d.slug, 'BEFORE'));
  c.during.filter((s) => s.key).forEach((s) => tip(`${d.name}: during`, s.text, d.slug, 'DURING'));
  c.after[0].items.slice(0, 2).forEach((t) => tip(`${d.name}: after`, t, d.slug, 'AFTER'));
}
out.push(insertBlock('safety_tips', ['id', 'title', 'description', 'disaster_id', 'stage'], tips));

// ---------- quizzes ----------
const QUIZ_CAT = { floods: 'FLOODS', earthquakes: 'EARTHQUAKES', cyclones: 'CYCLONES', heatwaves: 'HEATWAVES', 'building-fires': 'FIRE_SAFETY', 'forest-fires': 'FIRE_SAFETY' };
const quizzes = [], questions = [], options = [];
let qzid = 0, qid = 0, oid = 0;
for (const d of DISASTERS) {
  const c = CONTENT[d.slug];
  const quizId = (qzid += 1);
  quizzes.push([quizId, str(`${d.name} quiz`), str(`Test what you know about ${d.name.toLowerCase()}.`), str(QUIZ_CAT[d.slug] || 'OTHER'), disasterId(d.slug)]);
  c.quiz.forEach((q) => {
    const questionId = (qid += 1);
    questions.push([questionId, quizId, str(q.q), str(q.why)]);
    q.options.forEach((text, i) => options.push([(oid += 1), questionId, str(text), i === q.answer ? 'TRUE' : 'FALSE']));
  });
}
out.push(insertBlock('quizzes', ['id', 'title', 'description', 'category', 'disaster_id'], quizzes));
out.push(insertBlock('questions', ['id', 'quiz_id', 'question_text', 'explanation'], questions));
out.push(insertBlock('quiz_options', ['id', 'question_id', 'option_text', 'is_correct'], options));

// ---------- awareness events ----------
const WEEKDAYS = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const events = AWARENESS_DAYS.map((e, i) => {
  const nth = e.rule.weekday !== undefined;
  return [i + 1, str(e.title), str(iso(dateInYear(e, 2026))), str(e.blurb), str(e.importance), str(e.activity), str(`svg:${e.art}`),
    str(nth ? 'ANNUAL_NTH_WEEKDAY' : 'ANNUAL_DATE'), e.rule.month + 1, nth ? 'NULL' : e.rule.day,
    nth ? str(WEEKDAYS[e.rule.weekday]) : 'NULL', nth ? e.rule.nth : 'NULL'];
});
out.push(insertBlock('awareness_events',
  ['id', 'title', 'event_date', 'description', 'importance', 'suggested_activity', 'image_url', 'recurrence', 'month_of_year', 'day_of_month', 'weekday', 'week_of_month'], events));

// ---------- emergency resources (only the official sites named in the project brief) ----------
const RES_CAT = { NDMA: 'DISASTER_MANAGEMENT', Sachet: 'ALERTS', IMD: 'WEATHER', NIDM: 'DISASTER_MANAGEMENT', '112 India': 'EMERGENCY_SERVICE' };
out.push(insertBlock('emergency_resources', ['id', 'title', 'description', 'website_url', 'category'],
  OFFICIAL_LINKS.map((l, i) => [i + 1, str(l.title), str(l.note), str(l.url), str(RES_CAT[l.title])])));

out.push(`INSERT IGNORE INTO seed_history (name) VALUES ('${SEED_VERSION}');\n`);

// ---------- v2 (Stage 5): category quizzes. No fixed ids: rows are linked by title and question text. ----------
if (!ONLY_V1) {
  const quizIdByTitle = (t) => `(SELECT id FROM quizzes WHERE title = ${str(t)} ORDER BY id DESC LIMIT 1)`;
  const block = (table, columns, rows) => {
    const sel = rows.map((r, i) => 'SELECT ' + r.map((v, j) => (i === 0 ? `${v} AS ${columns[j]}` : v)).join(', ')).join('\nUNION ALL ');
    return `INSERT INTO ${table} (${columns.join(', ')})\nSELECT * FROM (\n${sel}\n) v\n${GUARD_V2};\n`;
  };
  out.push(`-- content-v2: category quizzes (General disaster awareness, Fire safety, Other disasters)\n`);
  out.push(block('quizzes', ['title', 'description', 'category', 'disaster_id'],
    CATEGORY_QUIZZES.map((q) => [str(q.title), str(q.description), str(q.category.toUpperCase()), 'NULL'])));
  const qRows = [], oRows = [];
  for (const quiz of CATEGORY_QUIZZES) {
    for (const q of quiz.questions) {
      qRows.push([quizIdByTitle(quiz.title), str(q.q), str(q.why)]);
      const questionId = `(SELECT id FROM questions WHERE quiz_id = ${quizIdByTitle(quiz.title)} AND question_text = ${str(q.q)} ORDER BY id DESC LIMIT 1)`;
      q.options.forEach((text, i) => oRows.push([questionId, str(text), i === q.answer ? 'TRUE' : 'FALSE']));
    }
  }
  out.push(block('questions', ['quiz_id', 'question_text', 'explanation'], qRows));
  out.push(block('quiz_options', ['question_id', 'option_text', 'is_correct'], oRows));
  out.push(`INSERT IGNORE INTO seed_history (name) VALUES ('${V2}');\n`);
}

const res = join(root, 'backend/src/main/resources');
mkdirSync(join(res, 'seed'), { recursive: true });
writeFileSync(join(res, 'data.sql'), out.join('\n'));
writeFileSync(join(res, 'seed/emergency-kit.json'), JSON.stringify(KIT_ITEMS.map(({ id, name, why, art }) => ({ id, name, why, art })), null, 2) + '\n');
writeFileSync(join(res, 'seed/locations.json'), JSON.stringify(AREAS_WITH_DISTRICTS.map((a) => ({ state: a.state, hazards: a.hazards, note: a.extra, guideSlugs: a.slugs, districts: a.districts })), null, 2) + '\n');

console.log(`${ONLY_V1 ? '[v1 only] ' : ''}disasters ${DISASTERS.length}, sections ${sections.length}, tips ${tips.length}, quizzes ${quizzes.length}, questions ${questions.length}, options ${options.length}, events ${events.length}, resources ${OFFICIAL_LINKS.length}, category quizzes ${ONLY_V1 ? 0 : CATEGORY_QUIZZES.length} (${ONLY_V1 ? 0 : CATEGORY_QUIZZES.reduce((n, q) => n + q.questions.length, 0)} questions)`);
