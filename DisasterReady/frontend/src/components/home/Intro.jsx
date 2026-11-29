import { Link } from 'react-router-dom';
import SectionHeader from '../ui/SectionHeader';
import IconArt from '../illustrations/IconArt';

const PILLARS = [
  { title: 'Learn', text: 'Understand what disasters are and why they happen.', to: '/explore', art: 'book', bg: 'bg-ocean-light' },
  { title: 'Prepare', text: 'Learn the precautions and build an emergency kit.', to: '/emergency-kit', art: 'kit', bg: 'bg-coral-light' },
  { title: 'Practice', text: 'Test yourself with quizzes, games and emergency scenarios.', to: '/learn-and-play', art: 'trophy', bg: 'bg-leaf-light' },
];

export default function Intro() {
  return (
    <section className="section" aria-labelledby="intro-title">
      <div className="container-page">
        <SectionHeader
          id="intro-title"
          title="Knowledge Today. Safety Tomorrow."
          intro="India faces many natural hazards, such as floods, cyclones, earthquakes and heatwaves. We cannot stop most of them, but people who know what to do, and have practised it, are far better able to protect themselves and others."
        />
        <ul className="grid gap-6 md:grid-cols-3">
          {PILLARS.map((p) => (
            <li key={p.title}>
              <Link to={p.to} className={`chunky chunky-hover flex h-full items-center gap-4 p-5 ${p.bg}`}>
                <IconArt name={p.art} className="h-20 w-20 shrink-0" />
                <span>
                  <span className="block font-heading text-2xl font-bold">{p.title}</span>
                  <span className="block text-ink-soft">{p.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
