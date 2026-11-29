import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import SpeakButton from '../components/ui/SpeakButton';
import IconArt from '../components/illustrations/IconArt';
import { MYTHS } from '../data/myths';
import { DISASTERS } from '../data/disasters';
import { cn } from '../utils/cn';

export default function MythVsFact() {
  const [topic, setTopic] = useState('all');
  const [open, setOpen] = useState({});
  const topics = [...new Set(MYTHS.map((m) => m.topic))];
  const shown = MYTHS.filter((m) => topic === 'all' || m.topic === topic);
  const nameOf = (slug) => DISASTERS.find((d) => d.slug === slug)?.name;

  return (
    <>
      <PageHeader title="Myth vs Fact" intro="Some things people believe about disasters are wrong. Read the myth, then reveal the fact." tone="bg-sun-light" art={<IconArt name="bulb" className="h-full w-full" />} />
      <section className="section">
        <div className="container-page">
          <div role="group" aria-label="Filter by disaster" className="mb-6 flex flex-wrap gap-2">
            {['all', ...topics].map((t) => (
              <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)} className={cn('min-h-[44px] rounded-full border-2 px-4 font-heading text-sm font-semibold', topic === t ? 'border-ink/30 bg-ocean' : 'border-ink/15 bg-white hover:bg-ocean-light')}>{t === 'all' ? 'All' : nameOf(t)}</button>
            ))}
          </div>
          <ul className="grid gap-4 md:grid-cols-2">
            {shown.map((m) => {
              const isOpen = !!open[m.id];
              return (
                <li key={m.id} className="chunky p-5">
                  <p className="text-sm font-bold uppercase tracking-wide text-rose-deep">Myth</p>
                  <p className="text-lg font-semibold">{m.myth}</p>
                  {isOpen ? (
                    <div className="mt-3 rounded-2xl border-2 border-leaf-deep bg-leaf-light p-4">
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-bold uppercase tracking-wide text-leaf-deep">Fact</p>
                        <SpeakButton text={`Myth: ${m.myth} Fact: ${m.fact}`} label="Listen to this myth and fact" />
                      </div>
                      <p>{m.fact}</p>
                    </div>
                  ) : null}
                  <button type="button" className="btn btn-white btn-sm mt-3" aria-expanded={isOpen} onClick={() => setOpen((o) => ({ ...o, [m.id]: !isOpen }))}>
                    {isOpen ? <><EyeOff size={16} aria-hidden="true" /> Hide the fact</> : <><Eye size={16} aria-hidden="true" /> Reveal the fact</>}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
