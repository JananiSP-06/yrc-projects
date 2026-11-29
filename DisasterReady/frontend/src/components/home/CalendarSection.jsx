import { Link } from 'react-router-dom';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import IconArt from '../illustrations/IconArt';
import { daysAwayLabel, formatDate, isoDate } from '../../utils/dates';
import useApi from '../../hooks/useApi';
import { Loading, OfflineNote } from '../ui/DataState';
import { fallbackUpcoming, fetchUpcoming } from '../../services/content';

const TONES = { ocean: 'bg-ocean-light', coral: 'bg-coral-light', leaf: 'bg-leaf-light', rose: 'bg-rose-light' };

export default function CalendarSection() {
  const { data, loading, offline } = useApi(() => fetchUpcoming(4), [], { fallback: () => fallbackUpcoming(4) });
  const days = data || [];
  return (
    <section className="section bg-white/60" aria-labelledby="cal-title">
      <div className="container-page">
        <SectionHeader
          id="cal-title"
          art={<IconArt name="calendar" className="h-full w-full" />}
          title="Awareness Calendar"
          intro="Mark these days and share what you have learned with your school, family and neighbours."
        />
        <OfflineNote show={offline} />
        {loading && <Loading label="Loading awareness days..." />}
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {days.map((d) => (
            <li key={d.id}>
              <Link to="/awareness-calendar" className={`chunky chunky-hover flex h-full flex-col gap-2 p-5 ${TONES[d.tone] || TONES.ocean}`}>
                <span className="w-fit rounded-full bg-white px-3 py-0.5 text-sm font-bold">{daysAwayLabel(d.daysAway)}</span>
                <span className="font-heading text-lg font-bold leading-snug">{d.title}</span>
                <time dateTime={isoDate(d.date)} className="font-semibold text-ink-soft">{formatDate(d.date)}</time>
                <span className="text-ink-soft">{d.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center"><Button to="/awareness-calendar" variant="white">Open the full calendar</Button></div>
      </div>
    </section>
  );
}
