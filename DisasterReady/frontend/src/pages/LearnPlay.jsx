import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Gamepad2, HelpCircle, Map, ShieldQuestion, Trophy } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import IconArt from '../components/illustrations/IconArt';
import { DISASTERS } from '../data/disasters';
import { CONTENT } from '../data/disasterContent';

function readBest(slug) {
  try { return JSON.parse(window.localStorage.getItem(`dr.best.disaster.${slug}`)) || 0; } catch { return 0; }
}

const ACTIVITIES = [
  { to: '/learn-and-play/quiz', title: 'Disaster Awareness Quiz', text: 'Seven topics, instant feedback and explanations.', Icon: HelpCircle, tone: 'bg-ocean-light' },
  { to: '/learn-and-play/scenarios', title: 'What Would You Do?', text: 'Eight emergencies. Choose the safest action.', Icon: Gamepad2, tone: 'bg-coral-light' },
  { to: '/learn-and-play/safe-or-unsafe', title: 'Safe or Unsafe?', text: 'Look at the picture and decide.', Icon: ShieldQuestion, tone: 'bg-leaf-light' },
  { to: '/learn-and-play/escape', title: 'Emergency Escape Challenge', text: 'Find the safest route on an illustrated map.', Icon: Map, tone: 'bg-sun-light' },
  { to: '/learn-and-play/champion', title: 'Disaster Champion', text: 'Collect points, badges and levels.', Icon: Trophy, tone: 'bg-rose-light' },
];

export default function LearnPlay() {
  const [scores] = useState(() => Object.fromEntries(DISASTERS.map((d) => [d.slug, readBest(d.slug)])));

  return (
    <>
      <PageHeader title="Learn & Play" intro="Quizzes and scenarios that turn safety knowledge into habits." tone="bg-leaf-light" art={<IconArt name="trophy" className="h-full w-full" />} />
      <section className="section">
        <div className="container-page grid gap-12">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ACTIVITIES.map(({ to, title, text, Icon, tone }) => (
              <li key={to}>
                <Link to={to} className={`chunky chunky-hover flex h-full items-start gap-4 p-5 ${tone}`}>
                  <Icon className="mt-1 shrink-0 text-ocean-deep" size={34} aria-hidden="true" />
                  <span><span className="block font-heading text-xl font-bold">{title}</span><span className="text-ink-soft">{text}</span></span>
                </Link>
              </li>
            ))}
          </ul>

          <div>
            <h2 className="mb-2 flex items-center gap-2 text-2xl sm:text-3xl"><HelpCircle className="text-ocean-deep" aria-hidden="true" /> All disaster quizzes</h2>
            <p className="mb-5 text-ink-soft">Each disaster has its own multiple-choice quiz with instant feedback. Your best score is saved on this device.</p>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {DISASTERS.map((d) => {
                const total = CONTENT[d.slug].quiz.length;
                const best = scores[d.slug];
                return (
                  <li key={d.slug}>
                    <Link to={`/explore/${d.slug}#quiz`} className="chunky chunky-hover flex items-center justify-between gap-3 p-4">
                      <span className="font-heading font-bold">{d.name}</span>
                      <span className="shrink-0 rounded-full bg-sun-light px-3 py-1 text-sm font-bold">{best ? `Best ${best}/${total}` : `${total} questions`}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

        </div>
      </section>
    </>
  );
}
