import { useState } from 'react';
import PageHeader from '../components/ui/PageHeader';
import Callout from '../components/ui/Callout';
import SpeakButton from '../components/ui/SpeakButton';
import EscapeMap from '../components/illustrations/EscapeMaps';
import IconArt from '../components/illustrations/IconArt';
import { ESCAPES } from '../data/escape';
import { recordEscape } from '../utils/progress';
import { cn } from '../utils/cn';

export default function EscapeChallenge() {
  const [id, setId] = useState(ESCAPES[0].id);
  const [picked, setPicked] = useState(null);
  const [hovered, setHovered] = useState(null);
  const esc = ESCAPES.find((e) => e.id === id);
  const safe = esc.routes.find((r) => r.safe);
  const chosen = esc.routes.find((r) => r.id === picked);

  const choose = (r) => {
    if (picked !== null) return;
    setPicked(r.id);
    recordEscape(esc.id, r.safe);
  };
  const switchTo = (next) => { setId(next); setPicked(null); setHovered(null); };

  return (
    <>
      <PageHeader title="Emergency Escape Challenge" intro="Read the story, study the map and choose the safest route to safety." tone="bg-sun-light" art={<IconArt name="compass" className="h-full w-full" />} />
      <section className="section">
        <div className="container-page grid gap-6">
          <Callout tone="tip" title="This is a game">
            All places here are made up. This is not a real navigation system. In a real emergency, follow your local authorities and official evacuation routes.
          </Callout>

          <div role="group" aria-label="Choose a challenge" className="flex flex-wrap gap-2">
            {ESCAPES.map((e) => (
              <button key={e.id} type="button" aria-pressed={e.id === id} onClick={() => switchTo(e.id)}
                className={cn('min-h-[44px] rounded-full border-2 px-4 font-heading text-sm font-semibold', e.id === id ? 'border-ink/30 bg-sun' : 'border-ink/15 bg-white hover:bg-sun-light')}>
                {e.title}
              </button>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <EscapeMap id={esc.id} picked={picked} safeId={picked ? safe.id : null} hovered={hovered} />
            <div className="chunky p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-xl">{esc.title}</h2>
                <SpeakButton text={`${esc.story} ${esc.routes.map((r) => `Route ${r.id}. ${r.text}`).join(' ')}`} label="Listen to the challenge" />
              </div>
              <p className="mt-2">{esc.story}</p>
              <h3 className="mt-4 text-lg">Which route is safest?</h3>
              <ul className="mt-2 grid gap-2">
                {esc.routes.map((r) => {
                  const isPicked = picked === r.id;
                  return (
                    <li key={r.id}>
                      <button type="button" disabled={picked !== null} onClick={() => choose(r)}
                        onMouseEnter={() => setHovered(r.id)} onMouseLeave={() => setHovered(null)} onFocus={() => setHovered(r.id)} onBlur={() => setHovered(null)}
                        className={cn('flex min-h-[56px] w-full items-center gap-3 rounded-2xl border-2 p-3 text-left transition',
                          picked === null && 'border-ink/20 bg-cream hover:bg-sun-light',
                          picked !== null && r.safe && 'border-leaf-deep bg-leaf-light',
                          isPicked && !r.safe && 'border-rose-deep bg-rose-light',
                          picked !== null && !r.safe && !isPicked && 'border-ink/10 opacity-60')}>
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-ink/30 bg-white font-heading font-bold">{r.id}</span>
                        <span>{r.text}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div aria-live="polite" className="mt-4">
                {chosen && (
                  <div className={cn('rounded-2xl border-2 p-4', chosen.safe ? 'border-leaf-deep bg-leaf-light' : 'border-rose-deep bg-rose-light')}>
                    <p className="font-heading text-lg font-bold">{chosen.safe ? 'Safe route!' : `Route ${chosen.id} is not safe.`}</p>
                    <p className="mt-1">{chosen.why}</p>
                    {!chosen.safe && <p className="mt-2 font-semibold">The safe choice was Route {safe.id}: {safe.why}</p>}
                    <button type="button" className="btn btn-white btn-sm mt-4" onClick={() => setPicked(null)}>Try again</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
