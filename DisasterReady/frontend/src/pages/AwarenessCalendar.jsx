import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import IconArt from '../components/illustrations/IconArt';
import EventArt from '../components/illustrations/EventArt';
import { daysAwayLabel, formatDate, isoDate } from '../utils/dates';
import useApi from '../hooks/useApi';
import { ErrorBox, Loading, OfflineNote } from '../components/ui/DataState';
import { fallbackEvents, fallbackUpcoming, fetchEvents, fetchUpcoming } from '../services/content';
import { cn } from '../utils/cn';

const WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const TONE = { ocean: 'bg-ocean', coral: 'bg-coral', leaf: 'bg-leaf', rose: 'bg-rose' };

export default function AwarenessCalendar() {
  const now = new Date();
  const [cursor, setCursor] = useState({ year: now.getFullYear(), month: now.getMonth() });
  const [selectedId, setSelectedId] = useState(null);
  const [placed, setPlaced] = useState(false);

  const up = useApi(() => fetchUpcoming(4), [], { fallback: () => fallbackUpcoming(4) });
  const yr = useApi(() => fetchEvents(cursor.year), [cursor.year], { fallback: () => fallbackEvents(cursor.year) });
  const upcoming = up.data || [];
  const yearEvents = yr.data || [];

  // Start on the month of the next awareness day.
  useEffect(() => {
    if (!placed && upcoming.length) {
      setCursor({ year: upcoming[0].date.getFullYear(), month: upcoming[0].date.getMonth() });
      setSelectedId(upcoming[0].id);
      setPlaced(true);
    }
  }, [upcoming, placed]);

  const selected = yearEvents.find((e) => e.id === selectedId) || upcoming.find((e) => e.id === selectedId) || null;
  const selectedDate = selected ? (yearEvents.find((e) => e.id === selected.id)?.date || selected.date) : null;
  const monthEvents = yearEvents.filter((d) => d.date.getMonth() === cursor.month);
  const lead = new Date(cursor.year, cursor.month, 1).getDay();
  const count = new Date(cursor.year, cursor.month + 1, 0).getDate();
  const cells = [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
  const title = new Date(cursor.year, cursor.month, 1).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  const move = (delta) => setCursor(({ year, month }) => {
    const d = new Date(year, month + delta, 1);
    return { year: d.getFullYear(), month: d.getMonth() };
  });
  const select = (d) => {
    setSelectedId(d.id);
    setCursor({ year: d.date.getFullYear(), month: d.date.getMonth() });
  };
  const today = now;

  return (
    <>
      <PageHeader title="Awareness Calendar" intro="Important days to learn, practise and spread the word. Tap a day to see details." tone="bg-sun-light" art={<IconArt name="calendar" className="h-full w-full" />} />
      <section className="section">
        <div className="container-page"><OfflineNote show={up.offline || yr.offline} />{(up.loading || yr.loading) && !yearEvents.length && <Loading label="Loading the calendar..." />}{(up.error || yr.error) && <ErrorBox error={up.error || yr.error} onRetry={() => { up.reload(); yr.reload(); }} />}</div>
        <div className="container-page grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="chunky p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <button type="button" onClick={() => move(-1)} aria-label="Previous month" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink/20 hover:bg-ocean-light"><ChevronLeft /></button>
              <h2 className="text-xl sm:text-2xl" aria-live="polite">{title}</h2>
              <button type="button" onClick={() => move(1)} aria-label="Next month" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink/20 hover:bg-ocean-light"><ChevronRight /></button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-sm font-bold text-ink-soft" aria-hidden="true">{WEEK.map((w) => <div key={w}>{w}</div>)}</div>
            <div className="mt-1 grid grid-cols-7 gap-1">
              {cells.map((n, i) => {
                if (n === null) return <div key={`e${i}`} />;
                const ev = monthEvents.find((e) => e.date.getDate() === n);
                const isToday = today.getFullYear() === cursor.year && today.getMonth() === cursor.month && today.getDate() === n;
                if (ev) {
                  return (
                    <button key={n} type="button" onClick={() => setSelectedId(ev.id)} aria-label={`${n} ${title}: ${ev.title}`} aria-pressed={selectedId === ev.id}
                      className={cn('aspect-square rounded-2xl border-2 font-heading font-bold text-ink transition', TONE[ev.tone], selectedId === ev.id ? 'border-ink ring-2 ring-ink' : 'border-ink/30')}>{n}</button>
                  );
                }
                return <div key={n} className={cn('flex aspect-square items-center justify-center rounded-2xl text-ink-soft', isToday && 'border-2 border-ink/40 font-bold text-ink')}>{n}</div>;
              })}
            </div>
            {!monthEvents.length && <p className="mt-4 text-center text-ink-soft">No awareness days this month in our list.</p>}
          </div>

          {selected && <article className="chunky overflow-hidden" aria-labelledby="event-title" aria-live="polite">
            <EventArt art={selected.art} className="aspect-[4/3] w-full border-b-2 border-ink/15" />
            <div className="p-5 sm:p-6">
              <p className="font-semibold text-ink-soft"><time dateTime={isoDate(selectedDate)}>{formatDate(selectedDate)}</time></p>
              <h2 id="event-title" className="mt-1 text-2xl">{selected.title}</h2>
              <p className="mt-3">{selected.blurb}</p>
              <h3 className="mt-4 text-lg">Why it matters</h3>
              <p>{selected.importance}</p>
              <h3 className="mt-4 text-lg">Try this</h3>
              <p>{selected.activity}</p>
            </div>
          </article>}
        </div>

        <div className="container-page mt-12">
          <h2 className="mb-4 text-2xl">Coming up next</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {upcoming.map((d) => (
              <li key={d.id}>
                <button type="button" onClick={() => select(d)} className={cn('chunky chunky-hover h-full w-full p-4 text-left', selectedId === d.id && 'ring-4 ring-ocean-deep')}>
                  <span className="rounded-full bg-sun-light px-3 py-0.5 text-sm font-bold">{daysAwayLabel(d.daysAway)}</span>
                  <span className="mt-2 block font-heading font-bold">{d.short}</span>
                  <span className="text-ink-soft">{formatDate(d.date)}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink-soft">Dates are the international or national observance days. Check the official organiser's page before planning an event.</p>
        </div>
      </section>
    </>
  );
}
