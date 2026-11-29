import { CloudLightning, Flame, Waves, Wind } from 'lucide-react';
import Button from '../ui/Button';
import HeroScene from '../illustrations/HeroScene';

const BADGES = [
  { Icon: Waves, tone: 'bg-ocean-light text-ocean-deep', pos: 'left-0 top-6', delay: '0s', label: 'Floods' },
  { Icon: CloudLightning, tone: 'bg-sun-light text-sun-deep', pos: 'right-2 top-[38%]', delay: '1.2s', label: 'Lightning' },
  { Icon: Flame, tone: 'bg-rose-light text-rose-deep', pos: 'left-[6%] top-[46%]', delay: '2.1s', label: 'Fire' },
  { Icon: Wind, tone: 'bg-leaf-light text-leaf-deep', pos: 'right-[26%] top-0', delay: '0.7s', label: 'Cyclones' },
];

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden bg-gradient-to-b from-ocean-light/60 to-cream">
      <div className="container-page grid items-center gap-8 py-10 lg:grid-cols-2 lg:py-16">
        <div>
          <p className="inline-block rounded-full border-2 border-ink/15 bg-sun px-4 py-1 font-heading text-sm font-semibold">
            Be Aware. Be Prepared. Stay Safe.
          </p>
          <h1 id="hero-title" className="mt-5 text-balance text-4xl sm:text-5xl lg:text-6xl">
            Are You Ready for the Unexpected?
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink-soft sm:text-xl">
            Learn how to stay safe, prepare for emergencies and protect the people you care about.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button to="/explore" variant="primary">Explore Disasters</Button>
            <Button to="/learn-and-play" variant="sun">Start Learning</Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <HeroScene className="w-full" />
          {BADGES.map(({ Icon, tone, pos, delay, label }) => (
            <span
              key={label}
              className={`absolute ${pos} hidden h-14 w-14 animate-bob items-center justify-center rounded-full border-2 border-ink/20 shadow-[0_4px_0_rgba(52,64,84,.12)] sm:flex ${tone}`}
              style={{ animationDelay: delay }}
              title={label}
              aria-hidden="true"
            >
              <Icon size={26} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
