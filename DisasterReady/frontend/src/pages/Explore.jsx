import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Search } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import DisasterCard from '../components/ui/DisasterCard';
import IconArt from '../components/illustrations/IconArt';
import { CATEGORIES } from '../data/disasters';
import useApi from '../hooks/useApi';
import { Loading, ErrorBox, OfflineNote } from '../components/ui/DataState';
import { fallbackDisasters, fetchDisasters } from '../services/content';
import { cn } from '../utils/cn';

export default function Explore() {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('all');

  const { data, loading, error, offline, reload } = useApi(fetchDisasters, [], { fallback: fallbackDisasters });
  const DISASTERS = data || [];

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DISASTERS.filter((d) => (cat === 'all' || d.category === cat) && (!q || `${d.name} ${d.summary}`.toLowerCase().includes(q)));
  }, [query, cat, data]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <PageHeader
        title="Explore Disasters"
        intro="Ten guides in simple English. Pick one to learn what it is, how to spot danger, and what to do before, during and after."
        art={<IconArt name="compass" className="h-full w-full" />}
      />
      <section className="section">
        <div className="container-page">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full max-w-md">
              <label htmlFor="disaster-search" className="sr-only">Search disasters</label>
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" size={20} aria-hidden="true" />
              <input
                id="disaster-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search, for example: flood, fire, storm"
                className="min-h-[52px] w-full rounded-full border-2 border-ink/20 bg-white pl-12 pr-4 focus:border-ocean-deep"
              />
            </div>
            <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-2">
              {[['all', 'All'], ...Object.entries(CATEGORIES).map(([k, v]) => [k, v.label])].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={cat === key}
                  onClick={() => setCat(key)}
                  className={cn('min-h-[44px] rounded-full border-2 px-4 font-heading text-sm font-semibold transition', cat === key ? 'border-ink/30 bg-ocean text-ink' : 'border-ink/15 bg-white hover:bg-ocean-light')}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <OfflineNote show={offline} />
          {loading && <Loading label="Loading the guides..." />}
          {error && <ErrorBox error={error} onRetry={reload} />}
          {!loading && !error && <p className="mb-4 text-ink-soft" aria-live="polite">{results.length} {results.length === 1 ? 'guide' : 'guides'} shown</p>}

          {loading || error ? null : results.length ? (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {results.map((d) => <li key={d.slug}><DisasterCard disaster={d} /></li>)}
            </ul>
          ) : (
            <div className="chunky mx-auto max-w-lg p-8 text-center">
              <p className="text-lg font-semibold">No guides match that search.</p>
              <button type="button" className="btn btn-primary mt-4" onClick={() => { setQuery(''); setCat('all'); }}>Show all guides</button>
            </div>
          )}

          <Link to="/know-your-area" className="chunky chunky-hover mt-12 flex items-center gap-4 bg-leaf-light p-5">
            <MapPin className="shrink-0 text-leaf-deep" size={32} aria-hidden="true" />
            <span><span className="block font-heading text-xl font-bold">Know Your Area. Stay Prepared.</span><span className="text-ink-soft">See which hazards matter most in your state.</span></span>
          </Link>
        </div>
      </section>
    </>
  );
}
