import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader';
import RemoteQuiz from '../components/ui/RemoteQuiz';
import useApi from '../hooks/useApi';
import { fetchQuizList } from '../services/content';
import IconArt from '../components/illustrations/IconArt';
import { CATEGORY_QUIZZES } from '../data/categoryQuizzes';
import { CONTENT } from '../data/disasterContent';
import { DISASTERS } from '../data/disasters';
import { cn } from '../utils/cn';

const byKey = (k) => CATEGORY_QUIZZES.find((q) => q.key === k);
const disasterQuiz = (slug, label) => ({ key: slug, label, title: `${label} quiz`, questions: CONTENT[slug].quiz, slug, scoreKey: `disaster.${slug}`, tone: 'bg-ocean-light' });

/** The seven quiz categories from the brief. */
const CATEGORIES = [
  { key: 'general', label: 'General disaster awareness', title: byKey('general').title, questions: byKey('general').questions, apiCategory: 'general', scoreKey: 'category.general', tone: 'bg-sun-light' },
  disasterQuiz('floods', 'Floods'),
  disasterQuiz('earthquakes', 'Earthquakes'),
  disasterQuiz('cyclones', 'Cyclones'),
  disasterQuiz('heatwaves', 'Heatwaves'),
  { key: 'fire-safety', label: 'Fire safety', title: byKey('fire-safety').title, questions: byKey('fire-safety').questions, apiCategory: 'fire_safety', scoreKey: 'category.fire-safety', tone: 'bg-rose-light' },
  { key: 'other-disasters', label: 'Other disasters', title: byKey('other-disasters').title, questions: byKey('other-disasters').questions, apiCategory: 'other', scoreKey: 'category.other-disasters', tone: 'bg-leaf-light' },
];

const bestFor = (scoreKey) => {
  try { return Number(JSON.parse(window.localStorage.getItem(`dr.best.${scoreKey}`))) || 0; } catch { return 0; }
};

export default function QuizHub() {
  const [params, setParams] = useSearchParams();
  const [, setTick] = useState(0);
  const { data: list } = useApi(fetchQuizList, [], { fallback: () => null });
  const countFor = (c) => (list?.find((q) => (c.slug ? q.disasterSlug === c.slug : q.category === c.apiCategory))?.questionCount) ?? c.questions.length;
  const selected = CATEGORIES.find((c) => c.key === params.get('c'));
  const more = DISASTERS.filter((d) => ['landslides', 'thunderstorms-lightning', 'forest-fires', 'building-fires', 'droughts', 'tsunamis'].includes(d.slug));

  return (
    <>
      <PageHeader title="Disaster Awareness Quiz" intro="Pick a topic, answer the questions and learn from each explanation. You can try again as often as you like." tone="bg-ocean-light" art={<IconArt name="trophy" className="h-full w-full" />} />
      <section className="section">
        <div className="container-page grid gap-10">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((c) => {
              const best = bestFor(c.scoreKey);
              const on = selected?.key === c.key;
              return (
                <li key={c.key}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => { setParams({ c: c.key }); document.getElementById('quiz-area')?.scrollIntoView?.({ behavior: 'smooth' }); }}
                    className={cn('chunky chunky-hover h-full w-full p-5 text-left', c.tone, on && 'ring-4 ring-ocean-deep')}
                  >
                    <span className="block font-heading text-lg font-bold leading-snug">{c.label}</span>
                    <span className="mt-1 block text-ink-soft">{countFor(c)} questions</span>
                    <span className="mt-2 inline-block rounded-full bg-white px-3 py-0.5 text-sm font-bold">{best ? `Best ${best}/${countFor(c)}` : 'Not tried yet'}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div id="quiz-area" className="scroll-mt-24">
            {selected ? (
              <>
                <h2 className="mb-4 text-2xl">{selected.title}</h2>
                <RemoteQuiz key={selected.key} slug={selected.slug} category={selected.apiCategory} localQuestions={selected.questions} scoreKey={selected.scoreKey} title={selected.title} onComplete={() => setTick((t) => t + 1)} />
              </>
            ) : (
              <p className="chunky p-6 text-center text-lg font-semibold">Choose a topic above to start.</p>
            )}
          </div>

          <div>
            <h2 className="mb-3 text-xl">More quizzes</h2>
            <p className="mb-3 text-ink-soft">Each disaster guide has its own quiz at the bottom of the page.</p>
            <ul className="flex flex-wrap gap-2">
              {more.map((d) => <li key={d.slug}><Link to={`/explore/${d.slug}#quiz`} className="inline-flex min-h-[44px] items-center rounded-full border-2 border-ink/15 bg-white px-4 font-heading text-sm font-semibold hover:bg-ocean-light">{d.name}</Link></li>)}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
