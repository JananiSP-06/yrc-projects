import { useState } from 'react';
import PageHeader from '../components/ui/PageHeader';
import ScenarioPlayer from '../components/games/ScenarioPlayer';
import ProgressBar from '../components/ui/ProgressBar';
import IconArt from '../components/illustrations/IconArt';
import { SCENARIOS } from '../data/scenarios';
import { cn } from '../utils/cn';

export default function Scenarios() {
  const [index, setIndex] = useState(0);
  const scenario = SCENARIOS[index];
  const last = index === SCENARIOS.length - 1;

  return (
    <>
      <PageHeader title="What Would You Do?" intro="Imagine you are in each emergency. Choose the safest action, then find out why." tone="bg-coral-light" art={<IconArt name="bulb" className="h-full w-full" />} />
      <section className="section">
        <div className="container-page grid max-w-4xl gap-6">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-xl">Scenario {index + 1} of {SCENARIOS.length}: {scenario.title}</h2>
            </div>
            <ProgressBar value={index + 1} max={SCENARIOS.length} label="Scenario progress" tone="bg-coral" />
          </div>

          <ScenarioPlayer
            key={scenario.id}
            scenario={scenario}
            heading={scenario.title}
            onNext={last ? () => setIndex(0) : () => setIndex(index + 1)}
            nextLabel={last ? 'Start again' : 'Next scenario'}
          />

          <ul className="flex flex-wrap gap-2" aria-label="Jump to a scenario">
            {SCENARIOS.map((s, i) => (
              <li key={s.id}>
                <button type="button" onClick={() => setIndex(i)} aria-current={i === index} className={cn('min-h-[44px] rounded-full border-2 px-4 font-heading text-sm font-semibold', i === index ? 'border-ink/30 bg-coral' : 'border-ink/15 bg-white hover:bg-coral-light')}>
                  {i + 1}. {s.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
