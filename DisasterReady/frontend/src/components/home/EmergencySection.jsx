import { ExternalLink, PhoneCall } from 'lucide-react';
import IconArt from '../illustrations/IconArt';
import Button from '../ui/Button';
import { EMERGENCY_NUMBER, OFFICIAL_LINKS } from '../../data/resources';

export default function EmergencySection() {
  return (
    <section className="section" aria-labelledby="em-title">
      <div className="container-page">
        <div className="chunky grid gap-8 bg-rose-light p-6 sm:p-10 lg:grid-cols-[auto_1fr]">
          <div className="flex items-center gap-5">
            <IconArt name="phone" className="h-28 w-28 shrink-0" />
            <div>
              <h2 id="em-title" className="text-2xl sm:text-3xl">In an emergency, call {EMERGENCY_NUMBER}</h2>
              <p className="mt-1 text-ink-soft">India's emergency response number.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button href={`tel:${EMERGENCY_NUMBER}`} variant="alert"><PhoneCall size={20} aria-hidden="true" /> Call {EMERGENCY_NUMBER}</Button>
                <Button to="/emergency-help" variant="white">Emergency Help page</Button>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg">Official resources</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {OFFICIAL_LINKS.map((l) => (
                <li key={l.url}>
                  <a href={l.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-2 rounded-2xl border-2 border-ink/15 bg-white px-4 py-2.5 hover:bg-ocean-light">
                    <span><span className="font-heading font-semibold">{l.title}</span><span className="block text-sm text-ink-soft">{l.note}</span></span>
                    <ExternalLink size={18} className="shrink-0 text-ocean-deep" aria-label="opens in a new tab" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-soft">DisasterReady is for learning. It does not replace emergency services or official instructions.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
