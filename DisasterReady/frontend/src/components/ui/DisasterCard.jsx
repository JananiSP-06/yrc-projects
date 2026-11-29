import { Link } from 'react-router-dom';
import DisasterArt from '../illustrations/DisasterArt';
import { CATEGORIES } from '../../data/disasters';

const CHIP = {
  ocean: 'bg-ocean-light text-ocean-deep',
  sun: 'bg-sun-light text-sun-deep',
  coral: 'bg-coral-light text-coral-deep',
  rose: 'bg-rose-light text-rose-deep',
};

/** Whole card is one link (no nested interactive elements). "Learn more" is a visual cue. */
export default function DisasterCard({ disaster }) {
  const cat = CATEGORIES[disaster.category];
  return (
    <Link
      to={`/explore/${disaster.slug}`}
      className="chunky chunky-hover group flex h-full flex-col overflow-hidden"
      aria-label={`${disaster.name}. ${disaster.summary} Learn more.`}
    >
      <DisasterArt slug={disaster.slug} className="aspect-[4/3] w-full border-b-2 border-ink/15" title={`Cartoon illustration for ${disaster.name}`} />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className={`w-fit rounded-full px-3 py-0.5 text-sm font-bold ${CHIP[cat.tone]}`}>{cat.label}</span>
        <h3 className="text-xl">{disaster.name}</h3>
        <p className="flex-1 text-ink-soft">{disaster.summary}</p>
        <span className="btn btn-primary btn-sm mt-2 w-fit group-hover:bg-[#7cc2e0]">Learn more</span>
      </div>
    </Link>
  );
}
