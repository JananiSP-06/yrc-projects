import { useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import DisasterCard from '../components/ui/DisasterCard';
import Callout from '../components/ui/Callout';
import useApi from '../hooks/useApi';
import { ErrorBox, Loading, OfflineNote } from '../components/ui/DataState';
import { fallbackDisasters, fallbackStates, fetchDisasters, fetchHazards, fetchStates } from '../services/content';
import { OFFICIAL_LINKS } from '../data/resources';

const GENERAL = [
  'Prepare an emergency kit and keep it easy to reach.',
  'Find out the safe places and evacuation routes near you.',
  'Save emergency contacts, including 112.',
  'Check official alerts from IMD, Sachet and your local authority.',
  'Practise what to do with your family or class.',
];

export default function KnowYourArea() {
  const [state, setState] = useState('');
  const [district, setDistrict] = useState('');
  const { data: states, loading, error, offline, reload } = useApi(fetchStates, [], { fallback: fallbackStates });
  const { data: all } = useApi(fetchDisasters, [], { fallback: fallbackDisasters });
  const area = (states || []).find((a) => a.state === state);
  const districts = area?.districts || [];
  const guides = area ? area.guideSlugs.map((s) => (all || []).find((d) => d.slug === s)).filter(Boolean) : [];
  // Ask the server for the hazards of the chosen state/district (state-level information, with its disclaimer).
  const hz = useApi(() => (area && district ? fetchHazards(area.state, district) : Promise.resolve(null)), [state, district], { fallback: () => null });
  const disclaimer = hz.data?.disclaimer;
  const changeState = (v) => { setState(v); setDistrict(''); };

  return (
    <>
      <PageHeader title="Know Your Area. Stay Prepared." intro="Choose your state to see which hazards people there commonly prepare for." tone="bg-leaf-light" art={<MapPin className="h-full w-full text-leaf-deep" strokeWidth={1.5} aria-hidden="true" />} />
      <section className="section">
        <div className="container-page grid gap-8">
          <Callout tone="tip" title="Please note">
            This is a learning feature, not a risk-prediction tool. It does not show live warnings or current risk levels. For real alerts use IMD, Sachet and your local authority.
          </Callout>

          <OfflineNote show={offline} />
          {loading && <Loading label="Loading states..." />}
          {error && <ErrorBox error={error} onRetry={reload} />}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="state" className="mb-1 block font-heading font-semibold">State</label>
              <select id="state" value={state} onChange={(e) => changeState(e.target.value)} className="min-h-[52px] w-full rounded-2xl border-2 border-ink/20 bg-white px-4">
                <option value="">Choose a state</option>
                {(states || []).map((a) => <option key={a.state} value={a.state}>{a.state}</option>)}
                <option value="other">My state is not listed</option>
              </select>
            </div>
            <div>
              <label htmlFor="district" className="mb-1 block font-heading font-semibold">District</label>
              <select id="district" value={district} onChange={(e) => setDistrict(e.target.value)} disabled={!districts.length} className="min-h-[52px] w-full rounded-2xl border-2 border-ink/20 bg-white px-4 disabled:bg-cream-dark/60">
                <option value="">{districts.length ? 'Choose a district (optional)' : 'Choose a state first'}</option>
                {districts.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
              <p className="mt-1 text-sm text-ink-soft">Districts are only a picker. The hazards shown are for the whole state, because reliable district-level hazard data is not included.</p>
            </div>
          </div>

          {area && (
            <div className="grid gap-6" aria-live="polite">
              <div className="chunky bg-ocean-light p-5 sm:p-6">
                <h2 className="text-2xl">{district ? `${district}, ${area.state}` : area.state}: hazards people prepare for</h2>
                <ul className="mt-3 flex flex-wrap gap-2">{area.hazards.map((h) => <li key={h} className="rounded-full border-2 border-ink/15 bg-white px-4 py-1 font-semibold capitalize">{h}</li>)}</ul>
                <p className="mt-3">{area.note}</p>
                {district && <p className="mt-3 text-sm text-ink-soft">These are state-level hazards, not a prediction for {district}. {disclaimer}</p>}
              </div>
              <div>
                <h3 className="mb-3 text-xl">Disaster guides to read first</h3>
                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{guides.map((d) => <li key={d.slug}><DisasterCard disaster={d} /></li>)}</ul>
              </div>
            </div>
          )}

          {state === 'other' && (
            <Callout tone="safe" title="Your state is not listed yet">Use the Explore page to read every guide, and ask your State Disaster Management Authority which hazards matter most where you live. You can find their details through NDMA.</Callout>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            <div className="chunky bg-sun-light p-5 sm:p-6">
              <h2 className="text-2xl">Preparedness for every area</h2>
              <ul className="mt-3 list-disc space-y-1 pl-5">{GENERAL.map((g) => <li key={g}>{g}</li>)}</ul>
            </div>
            <div className="chunky p-5 sm:p-6">
              <h2 className="text-2xl">Official warning and disaster-management links</h2>
              <ul className="mt-3 space-y-2">
                {OFFICIAL_LINKS.slice(0, 3).map((l) => (
                  <li key={l.url}><a href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-ocean-deep underline underline-offset-4">{l.title}: {l.note}<ExternalLink size={16} aria-label="opens in a new tab" /></a></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
