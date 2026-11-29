import { SearchX } from 'lucide-react';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-page max-w-2xl text-center">
        <SearchX size={48} className="mx-auto text-coral-deep" aria-hidden="true" />
        <h1 className="mt-4 text-3xl sm:text-4xl">We could not find that page</h1>
        <p className="mt-3 text-lg text-ink-soft">The page may have moved. Try the disaster guides or go back home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button to="/explore" variant="primary">Explore Disasters</Button>
          <Button to="/" variant="white">Back to home</Button>
        </div>
      </div>
    </section>
  );
}
