import { useState } from 'react';
import { Link } from 'react-router-dom';
import SectionHeader from '../ui/SectionHeader';
import StageArt from '../illustrations/StageArt';
import SpeakButton from '../ui/SpeakButton';
import { cn } from '../../utils/cn';

const STAGES = [
  {
    id: 'before', label: 'Before', tagline: 'Prepare yourself and your surroundings.', tone: 'bg-ocean-light', ring: 'ring-ocean-deep',
    steps: [
      'Pack an emergency kit and keep it where everyone can reach it.',
      'Find the safe places in your home, school and neighbourhood.',
      'Save emergency numbers, including 112, and agree on a family meeting point.',
      'Know your evacuation routes and check official weather alerts.',
    ],
  },
  {
    id: 'during', label: 'During', tagline: 'Follow safety instructions and protect yourself.', tone: 'bg-coral-light', ring: 'ring-coral-deep',
    steps: [
      'Stay calm and follow instructions from local authorities.',
      'Protect yourself first. Move away from danger.',
      'Keep away from floodwater, windows, loose objects and fallen wires.',
      'Help others only when it is safe. Call 112 if someone needs urgent help.',
    ],
  },
  {
    id: 'after', label: 'After', tagline: 'Recover safely and avoid further dangers.', tone: 'bg-leaf-light', ring: 'ring-leaf-deep',
    steps: [
      'Stay out of damaged buildings until they are declared safe.',
      'Keep far away from fallen electric wires.',
      'Use safe drinking water and eat only food you know is safe.',
      'Get medical help for injuries, and wait for official word before returning home.',
    ],
  },
];

export default function BeforeDuringAfter() {
  const [active, setActive] = useState('before');
  const stage = STAGES.find((s) => s.id === active);

  return (
    <section className="section" aria-labelledby="bda-title">
      <div className="container-page">
        <SectionHeader id="bda-title" title="Before, During and After" intro="Every emergency has three stages. Choose one to see the key steps." />

        <div role="tablist" aria-label="Disaster stages" className="grid gap-5 md:grid-cols-3">
          {STAGES.map((s) => {
            const selected = s.id === active;
            return (
              <button
                key={s.id}
                role="tab"
                id={`tab-${s.id}`}
                aria-selected={selected}
                aria-controls={`panel-${s.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(s.id)}
                onKeyDown={(e) => {
                  const i = STAGES.findIndex((x) => x.id === active);
                  if (e.key === 'ArrowRight') setActive(STAGES[(i + 1) % 3].id);
                  if (e.key === 'ArrowLeft') setActive(STAGES[(i + 2) % 3].id);
                }}
                className={cn('chunky chunky-hover p-5 text-left', s.tone, selected && `ring-4 ring-offset-2 ring-offset-cream ${s.ring}`)}
              >
                <StageArt stage={s.id} className="mx-auto h-32 w-full max-w-[220px]" />
                <span className="mt-2 block font-heading text-2xl font-bold">{s.label}</span>
                <span className="block text-ink-soft">{s.tagline}</span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${stage.id}`}
          aria-labelledby={`tab-${stage.id}`}
          className={cn('chunky mt-6 p-6 sm:p-8', stage.tone)}
          tabIndex={0}
        >
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-2xl">{stage.label}: key steps</h3>
            <SpeakButton text={`${stage.label}. ${stage.tagline} ${stage.steps.join(' ')}`} label={`Listen to the ${stage.label} steps`} />
          </div>
          <ol className="mt-4 grid gap-3 md:grid-cols-2">
            {stage.steps.map((step, i) => (
              <li key={step} className="flex gap-3 rounded-2xl bg-white p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sun font-heading font-bold">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <Link to="/safety-guide" className="mt-5 inline-block font-heading font-semibold text-ocean-deep underline underline-offset-4">
            Read the full Safety Guide
          </Link>
        </div>
      </div>
    </section>
  );
}
