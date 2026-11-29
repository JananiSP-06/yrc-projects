import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import IconArt from '../../components/illustrations/IconArt';
import Callout from '../../components/ui/Callout';
import { Loading } from '../../components/ui/DataState';
import { useAuth } from '../../context/AuthContext';
import useApi from '../../hooks/useApi';
import api from '../../services/api';
import CrudPanel from './CrudPanel';
import { cn } from '../../utils/cn';

const opts = (list) => list.map((v) => (Array.isArray(v) ? { value: v[0], label: v[1] } : { value: v, label: v }));
const DISASTER_CATS = opts(['water', 'weather', 'geological', 'fire']);
const SECTION_TYPES = opts(['key_message', 'understand', 'warning_signs', 'before', 'during', 'after', 'never', 'checklist', 'related', 'extra', 'sources']);
const STAGES = opts(['before', 'during', 'after']);
const QUIZ_CATS = opts(['general', 'floods', 'earthquakes', 'cyclones', 'heatwaves', 'fire_safety', 'other']);
const RES_CATS = opts(['alerts', 'weather', 'disaster_management', 'first_aid', 'evacuation', 'emergency_service']);
const RECUR = opts([['annual_date', 'Every year on the same date'], ['annual_nth_weekday', 'Every year on the Nth weekday of a month'], ['one_time', 'One time only']]);
const WEEKDAYS = opts(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']);
const num = (v) => (v === '' || v === undefined || v === null ? undefined : Number(v));
const text = (v) => (v === '' || v === undefined ? undefined : v);

/* ---------- Disasters and their sections ---------- */
function SectionsPanel({ disaster }) {
  return (
    <CrudPanel
      title={`Sections of ${disaster.name}`}
      deps={[disaster.id]}
      load={() => api.get(`/disasters/${disaster.id}`).then((r) => r.data.sections)}
      fields={[
        { name: 'sectionType', label: 'Section type', type: 'select', options: SECTION_TYPES },
        { name: 'title', label: 'Title' },
        { name: 'displayOrder', label: 'Display order', type: 'number' },
        { name: 'content', label: 'Content (JSON)', type: 'json', help: 'Text for key_message, a list of strings for before/after/never/checklist/related, a list of {"text","key"} for during. See docs/API.md.' },
      ]}
      blank={{ sectionType: 'before', title: '', displayOrder: 0, content: '[]' }}
      toForm={(s) => ({ sectionType: s.sectionType, title: s.title, displayOrder: s.displayOrder, content: JSON.stringify(s.content, null, 2) })}
      toPayload={(f) => {
        let content;
        try { content = JSON.parse(f.content); } catch { throw new Error('Content must be valid JSON.'); }
        return { sectionType: f.sectionType, title: f.title, displayOrder: num(f.displayOrder) ?? 0, content };
      }}
      onCreate={(b) => api.post(`/admin/disasters/${disaster.id}/sections`, b)}
      onUpdate={(s, b) => api.put(`/admin/sections/${s.id}`, b)}
      onDelete={(s) => api.delete(`/admin/sections/${s.id}`)}
      rowTitle={(s) => `${s.displayOrder}. ${s.title}`}
      rowSub={(s) => s.sectionType}
    />
  );
}

function DisastersPanel() {
  return (
    <CrudPanel
      title="Disasters"
      load={() => api.get('/disasters').then((r) => r.data)}
      fields={[
        { name: 'name', label: 'Name' },
        { name: 'slug', label: 'Slug', help: 'Lower-case letters, digits and hyphens, for example "floods".' },
        { name: 'category', label: 'Category', type: 'select', options: DISASTER_CATS },
        { name: 'illustrationUrl', label: 'Illustration', help: 'For example svg:floods. A new disaster without built-in art shows a generic picture.' },
        { name: 'description', label: 'Short description', type: 'textarea' },
      ]}
      blank={{ name: '', slug: '', category: 'water', illustrationUrl: 'svg:floods', description: '' }}
      toForm={(d) => ({ name: d.name, slug: d.slug, category: d.category, illustrationUrl: d.illustrationUrl, description: d.description })}
      toPayload={(f) => ({ ...f })}
      onCreate={(b) => api.post('/admin/disasters', b)}
      onUpdate={(d, b) => api.put(`/admin/disasters/${d.id}`, b)}
      onDelete={(d) => api.delete(`/admin/disasters/${d.id}`)}
      rowTitle={(d) => d.name}
      rowSub={(d) => `${d.category} · /${d.slug}`}
      expand={{ label: 'Guide sections', render: (d) => <SectionsPanel disaster={d} /> }}
    />
  );
}

/* ---------- Safety tips ---------- */
function TipsPanel({ disasters }) {
  const dOpts = [{ value: '', label: 'General tip (no disaster)' }, ...disasters.map((d) => ({ value: String(d.id), label: d.name }))];
  return (
    <CrudPanel
      title="Safety tips"
      load={() => api.get('/safety-tips').then((r) => r.data)}
      fields={[
        { name: 'title', label: 'Title' },
        { name: 'stage', label: 'Stage', type: 'select', options: STAGES },
        { name: 'disasterId', label: 'Disaster', type: 'select', options: dOpts },
        { name: 'description', label: 'Tip', type: 'textarea' },
      ]}
      blank={{ title: '', stage: 'before', disasterId: '', description: '' }}
      toForm={(t) => ({ title: t.title, stage: t.stage, disasterId: t.disasterId ? String(t.disasterId) : '', description: t.description })}
      toPayload={(f) => ({ title: f.title, stage: f.stage, description: f.description, disasterId: num(f.disasterId) })}
      onCreate={(b) => api.post('/admin/safety-tips', b)}
      onUpdate={(t, b) => api.put(`/admin/safety-tips/${t.id}`, b)}
      onDelete={(t) => api.delete(`/admin/safety-tips/${t.id}`)}
      rowTitle={(t) => t.title}
      rowSub={(t) => `${t.stage} · ${t.description}`}
    />
  );
}

/* ---------- Quizzes and questions ---------- */
const QUESTION_FIELDS = [
  { name: 'questionText', label: 'Question', type: 'textarea', rows: 2 },
  { name: 'o1', label: 'Option 1' }, { name: 'o2', label: 'Option 2' }, { name: 'o3', label: 'Option 3 (optional)' }, { name: 'o4', label: 'Option 4 (optional)' },
  { name: 'correct', label: 'Correct option', type: 'select', options: opts([['1', 'Option 1'], ['2', 'Option 2'], ['3', 'Option 3'], ['4', 'Option 4']]) },
  { name: 'explanation', label: 'Explanation shown after answering', type: 'textarea' },
];
const QUESTION_BLANK = { questionText: '', o1: '', o2: '', o3: '', o4: '', correct: '1', explanation: '' };
const questionBody = (f) => {
  const options = [f.o1, f.o2, f.o3, f.o4].map((t, i) => ({ optionText: (t || '').trim(), correct: String(i + 1) === f.correct })).filter((o) => o.optionText);
  if (!options.some((o) => o.correct)) throw new Error('The correct option must have text.');
  return { questionText: f.questionText, explanation: f.explanation, options };
};

function QuestionsPanel({ quiz }) {
  return (
    <CrudPanel
      title={`Questions in ${quiz.title}`}
      deps={[quiz.id]}
      load={() => api.get(`/admin/quizzes/${quiz.id}`).then((r) => r.data.questions)}
      fields={QUESTION_FIELDS}
      blank={QUESTION_BLANK}
      toForm={(q) => ({ questionText: q.text, explanation: q.explanation, o1: q.options[0]?.text || '', o2: q.options[1]?.text || '', o3: q.options[2]?.text || '', o4: q.options[3]?.text || '', correct: String(Math.max(0, q.options.findIndex((o) => o.correct)) + 1) })}
      toPayload={questionBody}
      onCreate={(b) => api.post(`/admin/quizzes/${quiz.id}/questions`, b)}
      onUpdate={(q, b) => api.put(`/admin/questions/${q.id}`, b)}
      onDelete={(q) => api.delete(`/admin/questions/${q.id}`)}
      rowTitle={(q) => q.text}
      rowSub={(q) => `Correct: ${q.options.find((o) => o.correct)?.text ?? 'none'}`}
    />
  );
}

function QuizzesPanel({ disasters }) {
  const dOpts = [{ value: '', label: 'No disaster (general quiz)' }, ...disasters.map((d) => ({ value: d.slug, label: d.name }))];
  return (
    <CrudPanel
      title="Quizzes"
      load={() => api.get('/quizzes').then((r) => r.data)}
      fields={[
        { name: 'title', label: 'Title' },
        { name: 'category', label: 'Category', type: 'select', options: QUIZ_CATS },
        { name: 'disasterSlug', label: 'Linked disaster', type: 'select', options: dOpts },
        { name: 'description', label: 'Description', type: 'textarea', rows: 2 },
        ...QUESTION_FIELDS.map((f) => ({ ...f, createOnly: true, label: f.name === 'questionText' ? 'First question' : f.label })),
      ]}
      blank={{ title: '', category: 'general', disasterSlug: '', description: '', ...QUESTION_BLANK }}
      toForm={(q) => ({ title: q.title, category: q.category, disasterSlug: q.disasterSlug || '', description: q.description || '' })}
      toPayload={(f, isNew) => {
        const meta = { title: f.title, category: f.category, disasterSlug: text(f.disasterSlug), description: text(f.description) };
        return isNew ? { ...meta, questions: [questionBody(f)] } : meta;
      }}
      onCreate={(b) => api.post('/admin/quizzes', b)}
      onUpdate={(q, b) => api.put(`/admin/quizzes/${q.id}`, b)}
      onDelete={(q) => api.delete(`/admin/quizzes/${q.id}`)}
      rowTitle={(q) => q.title}
      rowSub={(q) => `${q.category} · ${q.questionCount} questions`}
      expand={{ label: 'Questions', render: (q) => <QuestionsPanel quiz={q} /> }}
    />
  );
}

/* ---------- Awareness events ---------- */
function EventsPanel() {
  const year = new Date().getFullYear();
  return (
    <CrudPanel
      title={`Awareness events (${year})`}
      load={() => api.get('/events', { params: { year } }).then((r) => r.data)}
      fields={[
        { name: 'title', label: 'Title' },
        { name: 'recurrence', label: 'Repeats', type: 'select', options: RECUR },
        { name: 'eventDate', label: 'Date (one example date)', type: 'date' },
        { name: 'monthOfYear', label: 'Month (1 to 12)', type: 'number' },
        { name: 'dayOfMonth', label: 'Day of month (for "same date")', type: 'number' },
        { name: 'weekday', label: 'Weekday (for "Nth weekday")', type: 'select', options: [{ value: '', label: '-' }, ...WEEKDAYS] },
        { name: 'weekOfMonth', label: 'Which one (1 to 5)', type: 'number' },
        { name: 'imageUrl', label: 'Illustration', help: 'For example svg:before, svg:tsunamis, svg:landslides, svg:firstaid.' },
        { name: 'description', label: 'Short explanation', type: 'textarea', rows: 2 },
        { name: 'importance', label: 'Why it matters', type: 'textarea', rows: 2 },
        { name: 'suggestedActivity', label: 'Suggested activity', type: 'textarea', rows: 2 },
      ]}
      blank={{ title: '', recurrence: 'annual_date', eventDate: '', monthOfYear: '', dayOfMonth: '', weekday: '', weekOfMonth: '', imageUrl: 'svg:before', description: '', importance: '', suggestedActivity: '' }}
      toForm={(e) => {
        const [y, m, d] = e.date.split('-').map(Number);
        const dow = new Date(y, m - 1, d).getDay();
        return {
          title: e.title, recurrence: e.recurrence, eventDate: e.date, monthOfYear: String(m), dayOfMonth: String(d),
          weekday: e.recurrence === 'annual_nth_weekday' ? ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'][dow] : '',
          weekOfMonth: e.recurrence === 'annual_nth_weekday' ? String(Math.ceil(d / 7)) : '',
          imageUrl: e.imageUrl || '', description: e.description || '', importance: e.importance || '', suggestedActivity: e.suggestedActivity || '',
        };
      }}
      toPayload={(f) => {
        const body = { title: f.title, recurrence: f.recurrence, eventDate: f.eventDate, description: f.description, importance: text(f.importance), suggestedActivity: text(f.suggestedActivity), imageUrl: text(f.imageUrl) };
        if (f.recurrence === 'annual_date') { body.monthOfYear = num(f.monthOfYear); body.dayOfMonth = num(f.dayOfMonth); }
        if (f.recurrence === 'annual_nth_weekday') { body.monthOfYear = num(f.monthOfYear); body.weekday = text(f.weekday); body.weekOfMonth = num(f.weekOfMonth); }
        return body;
      }}
      onCreate={(b) => api.post('/admin/events', b)}
      onUpdate={(e, b) => api.put(`/admin/events/${e.id}`, b)}
      onDelete={(e) => api.delete(`/admin/events/${e.id}`)}
      rowTitle={(e) => e.title}
      rowSub={(e) => `${e.date} · ${e.recurrence}`}
    />
  );
}

/* ---------- Emergency resources ---------- */
function ResourcesPanel() {
  return (
    <CrudPanel
      title="Emergency resources"
      load={() => api.get('/emergency-resources').then((r) => r.data)}
      fields={[
        { name: 'title', label: 'Title' },
        { name: 'category', label: 'Category', type: 'select', options: RES_CATS },
        { name: 'websiteUrl', label: 'Website address', help: 'Must start with https:// (or http://). Only add official sources.' },
        { name: 'description', label: 'Description', type: 'textarea', rows: 2 },
      ]}
      blank={{ title: '', category: 'alerts', websiteUrl: 'https://', description: '' }}
      toForm={(r) => ({ title: r.title, category: r.category, websiteUrl: r.websiteUrl, description: r.description })}
      toPayload={(f) => ({ ...f })}
      onCreate={(b) => api.post('/admin/emergency-resources', b)}
      onUpdate={(r, b) => api.put(`/admin/emergency-resources/${r.id}`, b)}
      onDelete={(r) => api.delete(`/admin/emergency-resources/${r.id}`)}
      rowTitle={(r) => r.title}
      rowSub={(r) => `${r.category} · ${r.websiteUrl}`}
    />
  );
}

const TABS = [['disasters', 'Disasters'], ['tips', 'Safety tips'], ['quizzes', 'Quizzes'], ['events', 'Events'], ['resources', 'Resources']];

export default function Admin() {
  const { user, ready, isAdmin } = useAuth();
  const [tab, setTab] = useState('disasters');
  const { data: disasters } = useApi(() => (isAdmin ? api.get('/disasters').then((r) => r.data) : Promise.resolve([])), [isAdmin]);

  let body;
  if (!ready) body = <Loading />;
  else if (!user) body = <Callout tone="tip" title="Please sign in">The admin area is only for administrators. <Link to="/login" className="font-semibold text-ocean-deep underline underline-offset-4">Sign in</Link> with an administrator account.</Callout>;
  else if (!isAdmin) body = <Callout tone="danger" title="Not allowed">Your account is not an administrator, so you cannot open this area.</Callout>;
  else body = (
    <>
      <div role="tablist" aria-label="Admin sections" className="mb-6 flex flex-wrap gap-2">
        {TABS.map(([k, label]) => (
          <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={cn('min-h-[44px] rounded-full border-2 px-4 font-heading font-semibold', tab === k ? 'border-ink/30 bg-ocean' : 'border-ink/15 bg-white hover:bg-ocean-light')}>{label}</button>
        ))}
      </div>
      <div role="tabpanel">
        {tab === 'disasters' && <DisastersPanel />}
        {tab === 'tips' && <TipsPanel disasters={disasters || []} />}
        {tab === 'quizzes' && <QuizzesPanel disasters={disasters || []} />}
        {tab === 'events' && <EventsPanel />}
        {tab === 'resources' && <ResourcesPanel />}
      </div>
    </>
  );

  return (
    <>
      <PageHeader title="Admin" intro="Add and edit disasters, guide sections, safety tips, quizzes, events and resources. Changes appear on the site straight away." tone="bg-coral-light" art={<IconArt name="kit" className="h-full w-full" />} />
      <section className="section"><div className="container-page">{body}</div></section>
    </>
  );
}
