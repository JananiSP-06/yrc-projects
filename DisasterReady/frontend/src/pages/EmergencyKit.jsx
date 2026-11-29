import { Download, Printer, RotateCcw } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import ProgressBar from '../components/ui/ProgressBar';
import KitItemArt from '../components/illustrations/KitItemArt';
import IconArt from '../components/illustrations/IconArt';
import Callout from '../components/ui/Callout';
import useLocalStorage from '../hooks/useLocalStorage';
import useApi from '../hooks/useApi';
import { Loading, OfflineNote } from '../components/ui/DataState';
import { fallbackKit, fetchKit } from '../services/content';

const CUSTOMISE = [
  { title: 'Family size', text: 'Count everyone. Plan water, food, clothes and medicines for each person, for at least a few days.' },
  { title: 'Health needs', text: 'Add regular medicines, spare glasses, baby supplies, and items for older people or anyone with a medical condition.' },
  { title: 'Pets', text: 'Pack pet food, water, a lead or carrier and any medicines.' },
  { title: 'Local risks', text: 'Near the coast, add a grab-and-go bag. In flood areas, use waterproof bags. In hot areas, add extra water and ORS.' },
];

export default function EmergencyKit() {
  const { data, loading, offline } = useApi(fetchKit, [], { fallback: fallbackKit });
  const KIT_ITEMS = data || [];
  const [have, setHave] = useLocalStorage('dr.kit', []);
  const ids = KIT_ITEMS.map((i) => i.id);
  const owned = have.filter((id) => ids.includes(id));
  const missing = KIT_ITEMS.filter((i) => !owned.includes(i.id));
  const pct = KIT_ITEMS.length ? Math.round((owned.length / KIT_ITEMS.length) * 100) : 0;

  const toggle = (id) => setHave(owned.includes(id) ? owned.filter((x) => x !== id) : [...owned, id]);

  const download = () => {
    const lines = [
      'DisasterReady: Emergency Kit Checklist',
      `Date: ${new Date().toLocaleDateString('en-IN')}`,
      `Complete: ${owned.length} of ${KIT_ITEMS.length} (${pct}%)`,
      '',
      ...KIT_ITEMS.map((i) => `[${owned.includes(i.id) ? 'x' : ' '}] ${i.name}`),
      '',
      'In an emergency call 112 and follow your local authorities.',
    ];
    const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/plain' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'emergency-kit-checklist.txt' });
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) return <div className="container-page py-16"><Loading label="Loading your kit..." /></div>;

  return (
    <>
      <PageHeader title="Emergency Kit Builder" intro="Tick what you already have. See what is missing. Your progress is saved on this device." tone="bg-coral-light" art={<IconArt name="kit" className="h-full w-full" />} />
      <section className="section">
        <div className="container-page">
          <OfflineNote show={offline} />
          <div className="chunky mb-8 bg-white p-5 sm:p-6" aria-live="polite">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl">Your kit is {pct}% ready</h2>
              <span className="font-heading text-lg font-bold">{owned.length} of {KIT_ITEMS.length} items</span>
            </div>
            <div className="mt-3"><ProgressBar value={owned.length} max={KIT_ITEMS.length} label="Emergency kit completion" /></div>
            <div className="no-print mt-5 flex flex-wrap gap-3">
              <button type="button" className="btn btn-white btn-sm" onClick={() => setHave([])}><RotateCcw size={16} aria-hidden="true" /> Reset</button>
              <button type="button" className="btn btn-white btn-sm" onClick={() => window.print()}><Printer size={16} aria-hidden="true" /> Print</button>
              <button type="button" className="btn btn-white btn-sm" onClick={download}><Download size={16} aria-hidden="true" /> Download my checklist</button>
              <a href="/guides/emergency-kit-checklist.pdf" download className="btn btn-white btn-sm"><Download size={16} aria-hidden="true" /> Illustrated PDF checklist</a>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {KIT_ITEMS.map((item) => {
              const on = owned.includes(item.id);
              return (
                <li key={item.id}>
                  <label className={`chunky flex h-full cursor-pointer items-start gap-4 p-4 transition ${on ? 'border-leaf-deep bg-leaf-light' : 'hover:bg-sun-light'}`}>
                    <input type="checkbox" checked={on} onChange={() => toggle(item.id)} className="mt-1 h-6 w-6 shrink-0 accent-[#2D6A2A]" />
                    <KitItemArt name={item.art} className="h-14 w-14 shrink-0" />
                    <span>
                      <span className="block font-heading text-lg font-bold leading-snug">{item.name}</span>
                      <span className="mt-1 block text-sm text-ink-soft">{item.why}</span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="chunky bg-sun-light p-5 sm:p-6">
              <h2 className="text-2xl">Still missing</h2>
              {missing.length ? (
                <ul className="mt-3 list-disc space-y-1 pl-5">{missing.map((m) => <li key={m.id}>{m.name}</li>)}</ul>
              ) : (
                <p className="mt-3 text-lg font-semibold">Nothing missing. Your kit is complete. Check it again every six months.</p>
              )}
            </div>
            <Callout tone="tip" title="Keep it ready">Store your kit where everyone can reach it. Check expiry dates and batteries every six months. Make a smaller bag you can grab if you must leave in a hurry.</Callout>
          </div>

          <h2 className="mb-4 mt-12 text-2xl sm:text-3xl">Make the kit yours</h2>
          <p className="mb-5 max-w-3xl text-ink-soft">The 15 items above are a starting point. A good kit is customised for your family, health needs, pets and local risks.</p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CUSTOMISE.map((c) => (
              <li key={c.title} className="chunky bg-ocean-light p-5"><h3 className="text-lg">{c.title}</h3><p className="mt-2 text-ink-soft">{c.text}</p></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
