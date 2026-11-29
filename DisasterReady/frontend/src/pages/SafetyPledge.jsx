import { useState } from 'react';
import { Printer, RotateCcw } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import PledgeBadge from '../components/illustrations/PledgeBadge';
import useLocalStorage from '../hooks/useLocalStorage';

const PLEDGE = [
  'I will learn what to do in the disasters that can affect my area.',
  'I will help my family make an emergency kit and a family plan.',
  'I will follow official warnings and the instructions of local authorities.',
  'I will keep myself safe first and help others only when it is safe.',
  'I will share what I learn with my family, friends and school.',
  'I will never spread rumours or unverified warnings.',
];

export default function SafetyPledge() {
  const [saved, setSaved] = useLocalStorage('dr.pledge', null);
  const [ticks, setTicks] = useState([]);
  const [name, setName] = useState('');
  const all = ticks.length === PLEDGE.length;
  const toggle = (p) => setTicks(ticks.includes(p) ? ticks.filter((x) => x !== p) : [...ticks, p]);

  if (saved) {
    return (
      <>
        <PageHeader title="You took the Safety Pledge!" intro="Thank you for helping make your community safer." tone="bg-leaf-light" />
        <section className="section">
          <div className="container-page max-w-xl">
            <div className="chunky bg-sun-light p-8 text-center">
              <PledgeBadge className="mx-auto h-56 w-52" />
              <p className="mt-4 font-heading text-2xl font-bold">{saved.name || 'A Disaster Preparedness Champion'}</p>
              <p className="text-ink-soft">Pledged on {new Date(saved.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              <div className="no-print mt-6 flex flex-wrap justify-center gap-3">
                <button type="button" className="btn btn-primary btn-sm" onClick={() => window.print()}><Printer size={16} aria-hidden="true" /> Print my badge</button>
                <button type="button" className="btn btn-white btn-sm" onClick={() => { setSaved(null); setTicks([]); }}><RotateCcw size={16} aria-hidden="true" /> Start again</button>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHeader title="Safety Pledge" intro="Read each promise, tick it, and earn your Disaster Preparedness badge." tone="bg-leaf-light" art={<PledgeBadge className="h-full w-full" />} />
      <section className="section">
        <div className="container-page max-w-3xl">
          <fieldset className="grid gap-3">
            <legend className="mb-3 font-heading text-2xl font-bold">I promise that...</legend>
            {PLEDGE.map((p) => (
              <label key={p} className={`chunky flex cursor-pointer items-start gap-3 p-4 ${ticks.includes(p) ? 'border-leaf-deep bg-leaf-light' : ''}`}>
                <input type="checkbox" className="mt-1 h-6 w-6 shrink-0 accent-[#2D6A2A]" checked={ticks.includes(p)} onChange={() => toggle(p)} /><span>{p}</span>
              </label>
            ))}
          </fieldset>
          <div className="mt-6">
            <label htmlFor="pname" className="mb-1 block font-heading font-semibold">Your name (optional, shown only on your badge)</label>
            <input id="pname" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} className="min-h-[48px] w-full rounded-2xl border-2 border-ink/20 bg-white px-4" />
          </div>
          <button type="button" disabled={!all} onClick={() => setSaved({ name: name.trim(), date: new Date().toISOString() })} className="btn btn-leaf mt-6 disabled:cursor-not-allowed disabled:opacity-50">Take the pledge</button>
          {!all && <p className="mt-2 text-ink-soft">Tick all {PLEDGE.length} promises to continue.</p>}
        </div>
      </section>
    </>
  );
}
