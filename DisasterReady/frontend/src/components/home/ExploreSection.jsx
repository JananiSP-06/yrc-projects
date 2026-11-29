import SectionHeader from '../ui/SectionHeader';
import DisasterCard from '../ui/DisasterCard';
import Button from '../ui/Button';
import IconArt from '../illustrations/IconArt';
import useApi from '../../hooks/useApi';
import { Loading, OfflineNote } from '../ui/DataState';
import { fallbackDisasters, fetchDisasters } from '../../services/content';

const FEATURED = ['floods', 'earthquakes', 'cyclones', 'landslides', 'heatwaves', 'building-fires'];

export default function ExploreSection() {
  const { data, loading, offline } = useApi(fetchDisasters, [], { fallback: fallbackDisasters });
  const DISASTERS = data || [];
  const items = FEATURED.map((slug) => DISASTERS.find((d) => d.slug === slug)).filter(Boolean);
  return (
    <section className="section bg-white/60" aria-labelledby="explore-title">
      <div className="container-page">
        <SectionHeader
          id="explore-title"
          art={<IconArt name="compass" className="h-full w-full" />}
          title="Explore Disasters"
          intro="Pick a disaster to see how it happens, how to spot the warning signs and what to do before, during and after."
        />
        <OfflineNote show={offline} />
        {loading && <Loading label="Loading disasters..." />}
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((d) => (
            <li key={d.slug}><DisasterCard disaster={d} /></li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Button to="/explore" variant="white">See all {DISASTERS.length || 10} disasters</Button>
        </div>
      </div>
    </section>
  );
}
