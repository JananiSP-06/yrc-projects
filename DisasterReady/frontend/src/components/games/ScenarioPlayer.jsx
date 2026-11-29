import { useState } from 'react';
import { Check, X } from 'lucide-react';
import SpeakButton from '../ui/SpeakButton';
import { recordScenario } from '../../utils/progress';
import { cn } from '../../utils/cn';

/**
 * One "What Would You Do?" scenario. Picking an answer shows if it is safe, why, and what to do instead.
 * The result is saved to this browser's progress (first try counts for more points).
 */
export default function ScenarioPlayer({ scenario, heading = 'What Would You Do?', onNext, nextLabel = 'Next scenario' }) {
  const [picked, setPicked] = useState(null);
  const chosen = scenario.options.find((o) => o.id === picked);

  const pick = (o) => {
    if (picked !== null) return;
    setPicked(o.id);
    recordScenario(scenario.id, o.safe);
  };

  return (
    <div className="chunky h-full bg-white p-6 sm:p-8">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-2xl">{heading}</h3>
        <SpeakButton text={scenario.question} label="Listen to the scenario" />
      </div>
      <p className="mt-3 text-lg font-semibold">{scenario.question}</p>

      <ul className="mt-5 grid gap-3 md:grid-cols-2">
        {scenario.options.map((o) => {
          const isPicked = picked === o.id;
          return (
            <li key={o.id}>
              <button
                type="button"
                disabled={picked !== null}
                onClick={() => pick(o)}
                className={cn(
                  'flex min-h-[56px] w-full items-center gap-3 rounded-2xl border-2 p-4 text-left transition',
                  picked === null && 'border-ink/20 bg-cream hover:bg-sun-light',
                  isPicked && o.safe && 'border-leaf-deep bg-leaf-light',
                  isPicked && !o.safe && 'border-rose-deep bg-rose-light',
                  picked !== null && !isPicked && 'border-ink/10 bg-cream/60 opacity-70'
                )}
              >
                {isPicked && (o.safe ? <Check className="shrink-0 text-leaf-deep" aria-hidden="true" /> : <X className="shrink-0 text-rose-deep" aria-hidden="true" />)}
                <span>{o.text}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div aria-live="polite" className="mt-5">
        {chosen && (
          <div className={cn('rounded-2xl border-2 p-4', chosen.safe ? 'border-leaf-deep bg-leaf-light' : 'border-rose-deep bg-rose-light')}>
            <p className="font-heading text-lg font-bold">{chosen.safe ? 'Safe choice!' : 'Not safe.'}</p>
            <p className="mt-1">{chosen.why}</p>
            {!chosen.safe && <p className="mt-2 font-semibold">Do this instead: {scenario.instead}</p>}
            <p className="mt-2 text-ink-soft">{scenario.after}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" className="btn btn-white btn-sm" onClick={() => setPicked(null)}>Try again</button>
              {onNext && <button type="button" className="btn btn-primary btn-sm" onClick={() => { setPicked(null); onNext(); }}>{nextLabel}</button>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
