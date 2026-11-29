import { BatteryCharging, BriefcaseMedical, Droplets, FileText, Flashlight, Megaphone, Radio } from 'lucide-react';
import Button from '../ui/Button';
import IconArt from '../illustrations/IconArt';

const ITEMS = [
  { Icon: Droplets, label: 'Drinking water' },
  { Icon: BriefcaseMedical, label: 'First aid kit' },
  { Icon: Flashlight, label: 'Flashlight' },
  { Icon: BatteryCharging, label: 'Power bank' },
  { Icon: Radio, label: 'Battery radio' },
  { Icon: Megaphone, label: 'Whistle' },
  { Icon: FileText, label: 'Documents in waterproof covers' },
];

export default function KitTeaser() {
  return (
    <section className="section bg-coral-light/60" aria-labelledby="kit-title">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <IconArt name="kit" className="h-24 w-24" />
          <h2 id="kit-title" className="mt-3 text-3xl sm:text-4xl">Is your emergency kit ready?</h2>
          <p className="mt-3 text-lg text-ink-soft">
            A packed kit means you do not have to search for supplies when time matters. Tick off what you have, see what is missing and save your progress.
          </p>
          <div className="mt-6"><Button to="/emergency-kit" variant="sun">Build your emergency kit</Button></div>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {ITEMS.map(({ Icon, label }) => (
            <li key={label} className="chunky flex items-center gap-3 p-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ocean-light text-ocean-deep"><Icon size={22} aria-hidden="true" /></span>
              <span className="font-semibold leading-snug">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
