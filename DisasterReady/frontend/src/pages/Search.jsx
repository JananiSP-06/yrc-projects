import { Link, useSearchParams } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import { search } from '../data/searchIndex';

export default function Search() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const results = search(q);
  const groups = results.reduce((acc, r) => ({ ...acc, [r.type]: [...(acc[r.type] || []), r] }), {});

  return (
    <>
      <PageHeader title="Search" intro="Find disaster guides, safety tips, kit items, myths and official resources." />
      <section className="section">
        <div className="container-page max-w-3xl">
          <form role="search" onSubmit={(e) => e.preventDefault()} className="relative">
            <label htmlFor="q" className="sr-only">Search DisasterReady</label>
            <SearchIcon className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" aria-hidden="true" />
            <input id="q" type="search" autoFocus value={q} onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })} placeholder="Try: lift, drinking water, lightning" className="min-h-[56px] w-full rounded-full border-2 border-ink/20 bg-white pl-12 pr-4 text-lg focus:border-ocean-deep" />
          </form>

          <div aria-live="polite" className="mt-6">
            {q && <p className="text-ink-soft">{results.length} {results.length === 1 ? 'result' : 'results'} for "{q}"</p>}
            {q && !results.length && <p className="chunky mt-4 p-6 text-center text-lg font-semibold">Nothing found. Try a simpler word, like "water" or "fire".</p>}
            {Object.entries(groups).map(([type, items]) => (
              <section key={type} className="mt-6">
                <h2 className="mb-2 text-xl">{type}</h2>
                <ul className="grid gap-2">
                  {items.slice(0, 8).map((r, i) => (
                    <li key={`${r.to}${i}`}><Link to={r.to} className="chunky chunky-hover block p-4"><span className="font-heading font-bold">{r.title}</span>{r.text && <span className="mt-0.5 block text-ink-soft">{r.text}</span>}</Link></li>
                  ))}
                </ul>
                {items.length > 8 && <p className="mt-2 text-sm text-ink-soft">And {items.length - 8} more. Try a more specific search.</p>}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
