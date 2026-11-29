import api from './api';
import { DISASTERS } from '../data/disasters';
import { getDisaster } from '../data/disasterContent';
import { DAILY_TIPS } from '../data/tips';
import { OFFICIAL_LINKS } from '../data/resources';
import { KIT_ITEMS } from '../data/kit';
import { AREAS_WITH_DISTRICTS } from '../data/areas';
import { AWARENESS_DAYS, dateInYear, upcomingAwarenessDays } from '../utils/dates';

/**
 * Backend calls plus small adapters that turn API responses into the shapes the pages use.
 * The `fallback*` functions return the built-in copy that ships with the site. useApi uses them ONLY when the server
 * cannot be reached.
 */

// ---------- disasters ----------
export const toSummary = (d) => ({ id: d.id, slug: d.slug, name: d.name, category: d.category, summary: d.description });

export const fetchDisasters = async () => (await api.get('/disasters')).data.map(toSummary);
export const fallbackDisasters = () => DISASTERS;

/** Turns the API's section list into the guide shape used by the detail page. Missing sections get safe defaults. */
export function guideFromApi(detail) {
  const by = (t) => detail.sections.filter((s) => s.sectionType === t).sort((a, b) => a.displayOrder - b.displayOrder);
  const first = (t, dflt) => by(t)[0]?.content ?? dflt;
  const groups = (t) => by(t).map((s) => ({ title: s.title, items: Array.isArray(s.content) ? s.content : [] }));
  const understand = first('understand', {});
  return {
    ...toSummary(detail),
    keyMessage: typeof first('key_message', '') === 'string' ? first('key_message', '') : '',
    understand: { what: '', why: '', causes: [], effects: [], areas: [], how: [], ...understand },
    warning: { note: '', signs: [], ...first('warning_signs', {}) },
    before: groups('before'),
    during: first('during', []).map((s) => (typeof s === 'string' ? { text: s } : s)),
    after: groups('after'),
    never: first('never', []),
    checklist: first('checklist', []),
    related: first('related', []),
    extra: first('extra', {}).guide,
    sources: first('sources', []),
  };
}

export const fetchGuide = async (slug) => guideFromApi((await api.get(`/disasters/slug/${encodeURIComponent(slug)}`)).data);
export const fallbackGuide = (slug) => getDisaster(slug);

// ---------- quizzes ----------
export const fetchQuizList = async () => (await api.get('/quizzes')).data;
export const fetchQuiz = async (id) => (await api.get(`/quizzes/${id}`)).data;
export const fetchQuizForDisaster = async (slug) => {
  const list = (await api.get('/quizzes', { params: { disaster: slug } })).data;
  return list.length ? fetchQuiz(list[0].id) : null;
};
export const fetchQuizForCategory = async (category) => {
  const list = (await api.get('/quizzes', { params: { category } })).data;
  return list.length ? fetchQuiz(list[0].id) : null;
};
export const checkAnswer = async (quizId, questionId, optionId) => (await api.post(`/quizzes/${quizId}/check`, { questionId, optionId })).data;
export const submitQuiz = async (quizId, answers) => (await api.post(`/quizzes/${quizId}/submit`, { answers })).data;

// ---------- events ----------
const EVENT_TONE = { before: 'ocean', tsunamis: 'coral', landslides: 'leaf', firstaid: 'rose' };
const parseDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };

export function eventFromApi(e) {
  const art = (e.imageUrl || '').replace(/^svg:/, '') || 'before';
  return {
    id: e.id, title: e.title, short: e.title, blurb: e.description, importance: e.importance || '', activity: e.suggestedActivity || '',
    art, tone: EVENT_TONE[art] || 'ocean', date: parseDate(e.date), daysAway: e.daysAway ?? null,
  };
}
export const fetchEvents = async (year) => (await api.get('/events', { params: { year } })).data.map(eventFromApi);
export const fetchUpcoming = async (limit = 4) => (await api.get('/events/upcoming', { params: { limit } })).data.map(eventFromApi);
export const fallbackEvents = (year) => AWARENESS_DAYS.map((d) => ({ ...d, date: dateInYear(d, year), daysAway: null })).sort((a, b) => a.date - b.date);
export const fallbackUpcoming = (limit = 4) => upcomingAwarenessDays(new Date(), limit);

// ---------- tips, kit, resources ----------
export const fetchDailyTip = async () => (await api.get('/safety-tips/daily')).data;
export const fallbackDailyTip = () => {
  const now = new Date();
  const day = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
  return { title: 'Safety tip', description: DAILY_TIPS[day % DAILY_TIPS.length], stage: 'before' };
};
export const fetchTipsByStage = async (stage) => (await api.get(`/safety-tips/stage/${stage}`)).data;
export const fetchKit = async () => (await api.get('/emergency-kit/items')).data;
export const fallbackKit = () => KIT_ITEMS;
export const fetchResources = async () => (await api.get('/emergency-resources')).data;
export const fallbackResources = () => OFFICIAL_LINKS.map((l, i) => ({ id: i, title: l.title, description: l.note, websiteUrl: l.url, category: 'official' }));

// ---------- places ----------
export const fetchStates = async () => (await api.get('/locations/states')).data;
export const fallbackStates = () => AREAS_WITH_DISTRICTS.map((a) => ({ state: a.state, hazards: a.hazards, note: a.extra, guideSlugs: a.slugs, districts: a.districts }));
export const fetchHazards = async (state, district) => (await api.get(`/locations/${encodeURIComponent(state)}/${encodeURIComponent(district)}/hazards`)).data;
