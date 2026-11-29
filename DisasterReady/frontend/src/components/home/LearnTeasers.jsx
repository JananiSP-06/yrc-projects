import { Link } from 'react-router-dom';
import { Lightbulb, Map, Trophy } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import SpeakButton from '../ui/SpeakButton';
import MiniScenario from './MiniScenario';
import useApi from '../../hooks/useApi';
import { fallbackDailyTip, fetchDailyTip } from '../../services/content';

export default function LearnTeasers() {
  const { data, loading } = useApi(fetchDailyTip, [], { fallback: fallbackDailyTip });
  const tip = loading ? 'Loading today\'s tip...' : data?.description || '';

  return (
    <section className="section" aria-labelledby="learn-title">
      <div className="container-page">
        <SectionHeader id="learn-title" title="Learn & Play" intro="Short, friendly activities that help safe habits stick." />

        <div className="grid gap-6 md:grid-cols-3">
          <article className="chunky bg-sun-light p-6" aria-labelledby="tip-title">
            <div className="flex items-start justify-between gap-3">
              <h3 id="tip-title" className="flex items-center gap-2 text-xl"><Lightbulb className="text-sun-deep" aria-hidden="true" /> Daily safety tip</h3>
              <SpeakButton text={tip} label="Listen to today's tip" />
            </div>
            <p className="mt-3 text-lg">{tip}</p>
          </article>

          <Link to="/learn-and-play" className="chunky chunky-hover block bg-ocean-light p-6">
            <h3 className="flex items-center gap-2 text-xl"><Trophy className="text-ocean-deep" aria-hidden="true" /> Featured quiz</h3>
            <p className="mt-3 text-lg">General Disaster Awareness. Test what you know and earn your first badge.</p>
            <span className="btn btn-primary btn-sm mt-4">Take the quiz</span>
          </Link>

          <Link to="/learn-and-play" className="chunky chunky-hover block bg-leaf-light p-6">
            <h3 className="flex items-center gap-2 text-xl"><Map className="text-leaf-deep" aria-hidden="true" /> Safety challenge</h3>
            <p className="mt-3 text-lg">Emergency Escape: pick the safest route out of a made-up school. It is a game, not a real navigation tool.</p>
            <span className="btn btn-leaf btn-sm mt-4">Start the challenge</span>
          </Link>
        </div>

        <div className="mt-6"><MiniScenario /></div>
      </div>
    </section>
  );
}
