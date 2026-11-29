import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, Check, Download, X } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import DisasterArt from '../components/illustrations/DisasterArt';
import SpeakButton from '../components/ui/SpeakButton';
import Callout from '../components/ui/Callout';
import Checklist from '../components/ui/Checklist';
import DisasterCard from '../components/ui/DisasterCard';
import { HeatSigns, IllustratedGuide } from '../components/disaster/Extras';
import { guideFor } from '../data/guides';
import { CATEGORIES } from '../data/disasters';
import useApi from '../hooks/useApi';
import { Loading, ErrorBox, OfflineNote } from '../components/ui/DataState';
import RemoteQuiz from '../components/ui/RemoteQuiz';
import { fallbackDisasters, fallbackGuide, fetchDisasters, fetchGuide } from '../services/content';
import { OFFICIAL_LINKS } from '../data/resources';
import NotFound from './NotFound';

const NAV = [['understand', 'Understand'], ['warning', 'Warning signs'], ['before', 'Before'], ['during', 'During'], ['after', 'After'], ['never', 'Never do'], ['checklist', 'Checklist'], ['quiz', 'Quiz'], ['related', 'Related']];

function Section({ id, letter, title, tone = 'bg-white', speak, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`scroll-mt-24 py-10 ${tone}`}>
      <div className="container-page">
        <div className="mb-6 flex items-center justify-between gap-3">
          <h2 id={`${id}-h`} className="flex items-center gap-3 text-2xl sm:text-3xl">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-ink/20 bg-sun font-heading text-lg" aria-hidden="true">{letter}</span>
            {title}
          </h2>
          {speak && <SpeakButton text={speak} label={`Listen to: ${title}`} />}
        </div>
        {children}
      </div>
    </section>
  );
}

const Bullets = ({ items }) => <ul className="list-disc space-y-1.5 pl-5">{items.map((i) => <li key={i}>{i}</li>)}</ul>;

export default function DisasterDetail() {
  const { slug } = useParams();
  const { data: d, loading, error, offline, reload } = useApi(() => fetchGuide(slug), [slug], { fallback: () => fallbackGuide(slug) });
  const { data: all } = useApi(fetchDisasters, [], { fallback: fallbackDisasters });
  if (loading) return <div className="container-page py-16"><Loading label="Loading the guide..." /></div>;
  if (error?.response?.status === 404 || (!error && !d)) return <NotFound />;
  if (error) return <div className="container-page py-16"><ErrorBox error={error} onRetry={reload} /></div>;
  const DISASTERS = all || [];
  const u = d.understand;
  const cat = CATEGORIES[d.category];
  const duringText = `${d.name}. During. ${d.during.map((s, i) => `Step ${i + 1}. ${s.text}`).join(' ')}`;
  const related = d.related.map((s) => DISASTERS.find((x) => x.slug === s)).filter(Boolean);

  return (
    <>
      <PageHeader
        title={d.name}
        intro={d.summary}
        tone="bg-ocean-light"
        art={<DisasterArt slug={d.slug} className="h-full w-full rounded-3xl border-2 border-ink/15" title={`Cartoon illustration for ${d.name}`} />}
      >
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <p className="inline-block rounded-full bg-white px-3 py-0.5 text-sm font-bold">{cat.label}</p>
          {guideFor(d.slug) && (
            <a href={guideFor(d.slug).file} download className="btn btn-white btn-sm no-print">
              <Download size={16} aria-hidden="true" /> Download PDF guide
            </a>
          )}
        </div>
      </PageHeader>

      <OfflineNote show={offline} />
      <div className="container-page -mt-5">
        <Callout tone="danger" title="Most important message">
          <span className="flex items-start justify-between gap-3">
            <span className="text-lg font-semibold">{d.keyMessage}</span>
            <SpeakButton text={d.keyMessage} label="Listen to the key message" />
          </span>
        </Callout>
      </div>

      <nav aria-label="On this page" className="container-page mt-6">
        <ul className="flex gap-2 overflow-x-auto pb-2">
          {NAV.map(([id, label]) => (
            <li key={id} className="shrink-0"><a href={`#${id}`} className="inline-flex min-h-[44px] items-center rounded-full border-2 border-ink/15 bg-white px-4 font-heading text-sm font-semibold hover:bg-ocean-light">{label}</a></li>
          ))}
        </ul>
      </nav>

      <Section id="understand" letter="A" title="Understanding the disaster" speak={`${d.name}. ${u.what} ${u.why}`}>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="chunky bg-ocean-light p-5"><h3 className="text-xl">What is it?</h3><p className="mt-2">{u.what}</p></div>
          <div className="chunky bg-sun-light p-5"><h3 className="text-xl">Why does it happen?</h3><p className="mt-2">{u.why}</p></div>
        </div>

        <h3 className="mb-3 mt-8 text-xl">How it happens</h3>
        <ol className="grid gap-3 md:grid-cols-3">
          {u.how.map((step, i) => (
            <li key={step} className="chunky flex items-center gap-3 bg-white p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ocean font-heading font-bold">{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="chunky p-5"><h3 className="text-xl">What causes it?</h3><div className="mt-2"><Bullets items={u.causes} /></div></div>
          <div className="chunky p-5"><h3 className="text-xl">What are its effects?</h3><div className="mt-2"><Bullets items={u.effects} /></div></div>
          <div className="chunky bg-coral-light p-5"><h3 className="text-xl">Where in India?</h3><div className="mt-2"><Bullets items={u.areas} /></div>
            <p className="mt-3 text-sm text-ink-soft">This is general information. Ask your state or district authority about your own area.</p></div>
        </div>
        {d.extra === 'heat' && <HeatSigns />}
      </Section>

      <Section id="warning" letter="B" title="Warning signs" tone="bg-white/60" speak={`${d.warning.note} ${d.warning.signs.join('. ')}`}>
        <Callout tone="tip">{d.warning.note}</Callout>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {d.warning.signs.map((s) => (
            <li key={s} className="chunky flex items-start gap-3 bg-sun-light p-4"><AlertTriangle className="mt-0.5 shrink-0 text-sun-deep" aria-hidden="true" /><span>{s}</span></li>
          ))}
        </ul>
      </Section>

      <Section id="before" letter="C" title="Before the disaster" speak={`Before. ${d.before.map((g) => `${g.title}. ${g.items.join(' ')}`).join(' ')}`}>
        <div className="grid gap-5 md:grid-cols-2">
          {d.before.map((g) => (
            <div key={g.title} className="chunky bg-ocean-light p-5">
              <h3 className="text-xl">{g.title}</h3>
              <ul className="mt-3 space-y-2">{g.items.map((i) => <li key={i} className="flex gap-2"><Check size={20} className="mt-1 shrink-0 text-leaf-deep" aria-hidden="true" /><span>{i}</span></li>)}</ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="during" letter="D" title="During the disaster" tone="bg-coral-light/50" speak={duringText}>
        <ol className="grid gap-3">
          {d.during.map((s, i) => (
            <li key={s.text} className={`flex items-start gap-4 rounded-3xl border-2 p-4 sm:p-5 ${s.key ? 'border-sun-deep bg-sun-light' : 'border-ink/15 bg-white'}`}>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-ink/20 bg-white font-heading text-lg font-bold">{i + 1}</span>
              <span className="pt-1 text-lg">
                {s.key && <span className="mb-1 block text-sm font-bold uppercase tracking-wide text-sun-deep">Most important</span>}
                {s.text}
              </span>
            </li>
          ))}
        </ol>
        {d.extra === 'dch' && <IllustratedGuide set="dch" />}
        {d.extra === 'sdr' && <IllustratedGuide set="sdr" />}
        <Callout tone="danger" className="mt-6" title="In a real emergency">Follow instructions from your local authorities. Call 112 if someone is in danger.</Callout>
      </Section>

      <Section id="after" letter="E" title="After the disaster" speak={`After. ${d.after.map((g) => `${g.title}. ${g.items.join(' ')}`).join(' ')}`}>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {d.after.map((g) => (
            <div key={g.title} className="chunky bg-leaf-light p-5">
              <h3 className="text-xl">{g.title}</h3>
              <ul className="mt-3 space-y-2">{g.items.map((i) => <li key={i} className="flex gap-2"><Check size={20} className="mt-1 shrink-0 text-leaf-deep" aria-hidden="true" /><span>{i}</span></li>)}</ul>
            </div>
          ))}
        </div>
        <p className="mt-5 text-ink-soft">Call 112 or ask a doctor when someone is injured, when there is danger to life, or when a building, gas or electrical problem needs an expert.</p>
      </Section>

      <Section id="never" letter="F" title="Things you should NEVER do" tone="bg-rose-light/60" speak={`Never do these. ${d.never.join('. ')}`}>
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {d.never.map((n, i) => (
            <li key={n} className={`flex items-start gap-3 rounded-3xl border-2 p-4 ${i % 2 ? 'border-coral-deep bg-coral-light' : 'border-rose-deep bg-rose-light'}`}>
              <X className={`mt-0.5 shrink-0 ${i % 2 ? 'text-coral-deep' : 'text-rose-deep'}`} aria-hidden="true" /><span className="font-semibold">{n}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="checklist" letter="G" title={`${d.name} emergency checklist`}>
        <Checklist storageKey={`dr.checklist.${d.slug}`} items={d.checklist} />
        <p className="mt-3 text-sm text-ink-soft">Your ticks are saved on this device only.</p>
      </Section>

      <Section id="quiz" letter="H" title="Test your knowledge" tone="bg-white/60">
        <RemoteQuiz key={d.slug} slug={d.slug} localQuestions={d.quiz} scoreKey={`disaster.${d.slug}`} title={`${d.name} quiz`} />
      </Section>

      <Section id="related" letter="I" title="Related disaster guides">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((r) => <li key={r.slug}><DisasterCard disaster={r} /></li>)}
        </ul>
      </Section>

      <section className="py-10">
        <div className="container-page">
          <Callout tone="safe" title="Read more from official sources">
            <p>This guide is for learning and uses simple, general safety advice. It is not an official emergency order. In a real emergency, follow your local authorities.</p>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              {(d.sources?.length ? d.sources : OFFICIAL_LINKS.slice(0, 4)).map((l) => <li key={l.url}><a className="font-semibold text-ocean-deep underline underline-offset-4" href={l.url} target="_blank" rel="noopener noreferrer">{l.title}</a></li>)}
            </ul>
          </Callout>
          <p className="mt-4 text-center"><Link to="/explore" className="font-heading font-semibold text-ocean-deep underline underline-offset-4">Back to all disasters</Link></p>
        </div>
      </section>
    </>
  );
}
