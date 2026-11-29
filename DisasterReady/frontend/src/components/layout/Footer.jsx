import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import LogoMark from '../illustrations/Logo';
import { EXTRA_LINKS, NAV_ITEMS } from '../../data/navigation';
import { OFFICIAL_LINKS } from '../../data/resources';

export default function Footer() {
  return (
    <footer className="mt-10 border-t-2 border-ink/10 bg-ocean-light">
      <div className="container-page grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark size={40} />
            <span className="font-heading text-xl font-extrabold">DisasterReady</span>
          </div>
          <p className="mt-3 text-ink-soft">
            A friendly guide to disaster awareness and preparedness for people in India. Be Aware. Be Prepared. Stay Safe.
          </p>
        </div>

        <nav aria-label="Footer">
          <h3 className="mb-3 text-base">Explore</h3>
          <ul className="space-y-1.5">
            {[...NAV_ITEMS, ...EXTRA_LINKS].map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-ink-soft underline-offset-4 hover:text-ocean-deep hover:underline">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="mb-3 text-base">References and sources</h3>
          <ul className="space-y-1.5">
            {OFFICIAL_LINKS.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noopener noreferrer" className="text-ink-soft underline-offset-4 hover:text-ocean-deep hover:underline">
                  {l.title}: {l.note}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="chunky bg-white p-5">
          <h3 className="flex items-center gap-2 text-base"><Heart size={18} className="text-rose-deep" aria-hidden="true" /> Youth Red Cross spirit</h3>
          <p className="mt-2 text-ink-soft">
            Young people can lead the way in community safety. Learn first aid, practise drills and share what you know with your family and friends.
          </p>
        </div>
      </div>

      <div className="border-t-2 border-ink/10 bg-white/60">
        <p className="container-page py-4 text-sm text-ink-soft">
          DisasterReady is an educational platform. It does not replace emergency services or official instructions. In an emergency, call 112 and follow your local authorities.
        </p>
      </div>
    </footer>
  );
}
