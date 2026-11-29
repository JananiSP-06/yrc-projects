import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { syncBadges } from '../utils/sync';
import { Link } from 'react-router-dom';
import { Award, BriefcaseMedical, CheckCircle2, Circle, Compass, Crown, Eye, Heart, Lightbulb, RotateCcw, Star, Trophy } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import ProgressBar from '../components/ui/ProgressBar';
import IconArt from '../components/illustrations/IconArt';
import { LEVELS } from '../data/badges';
import { badgeStatus, clearProgress, computePoints, getProgress, levelFor } from '../utils/progress';
import { cn } from '../utils/cn';

const ICONS = { 'quiz-starter': Star, 'perfect-score': Trophy, 'quiz-explorer': Award, 'quiz-champion': Crown, 'scenario-star': Lightbulb, 'sharp-eyes': Eye, pathfinder: Compass, 'kit-complete': BriefcaseMedical, 'pledge-taken': Heart };
const TONES = { ocean: 'bg-ocean', sun: 'bg-sun', leaf: 'bg-leaf', rose: 'bg-rose', coral: 'bg-coral' };

export default function Champion() {
  const { user } = useAuth();
  const [progress, setProgress] = useState(() => getProgress());
  useEffect(() => { if (user) syncBadges().catch(() => {}); }, [user, progress]);
  const { points, max, breakdown } = computePoints(progress);
  const { level, next, toNext } = levelFor(points);
  const badges = badgeStatus(progress);
  const earned = badges.filter((b) => b.earned).length;

  const reset = () => {
    if (window.confirm('Clear your points and badges from this device? Your Emergency Kit ticks, family plan and pledge are kept.')) {
      clearProgress();
      setProgress(getProgress());
    }
  };

  return (
    <>
      <PageHeader title="Disaster Champion" intro="Earn points with quizzes and games, collect badges and climb the four levels." tone="bg-sun-light" art={<IconArt name="trophy" className="h-full w-full" />} />
      <section className="section">
        <div className="container-page grid gap-10">
          <div className="chunky grid gap-6 bg-white p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="font-heading text-sm font-bold uppercase tracking-wide text-ink-soft">Your level</p>
              <h2 className="mt-1 text-3xl" data-testid="level-name">{level ? level.name : 'Not started yet'}</h2>
              <p className="mt-2 text-lg text-ink-soft">{level ? level.blurb : 'Earn your first points to become a Safety Beginner.'}</p>
              <p className="mt-4 font-heading text-4xl font-extrabold" aria-live="polite">{points} <span className="text-xl font-bold text-ink-soft">/ {max} points</span></p>
              <div className="mt-3"><ProgressBar value={points} max={max} label="Total points" tone="bg-sun" /></div>
              <p className="mt-2 text-ink-soft">{next ? `${toNext} more ${toNext === 1 ? 'point' : 'points'} to reach ${next.name}.` : 'You have reached the top level. Share what you know!'}</p>
            </div>
            <ol className="grid gap-2" aria-label="Levels">
              {[{ name: 'Start', min: 0, blurb: '' }, ...LEVELS].slice(1).map((l) => {
                const reached = points >= l.min;
                return (
                  <li key={l.name} className={cn('flex items-center gap-3 rounded-2xl border-2 p-3', reached ? 'border-leaf-deep bg-leaf-light' : 'border-ink/15 bg-cream')}>
                    {reached ? <CheckCircle2 className="shrink-0 text-leaf-deep" aria-label="Reached" /> : <Circle className="shrink-0 text-ink-soft" aria-label="Not reached yet" />}
                    <span><span className="block font-heading font-bold">{l.name}</span><span className="text-sm text-ink-soft">From {l.min} {l.min === 1 ? 'point' : 'points'}</span></span>
                  </li>
                );
              })}
            </ol>
          </div>

          <div>
            <h2 className="mb-4 text-2xl">Where your points come from</h2>
            <ul className="grid gap-3 md:grid-cols-2">
              {breakdown.map((b) => (
                <li key={b.label} className="chunky p-4">
                  <div className="flex items-center justify-between"><span className="font-heading font-bold">{b.label}</span><span className="font-bold">{b.points} / {b.max}</span></div>
                  <div className="mt-2"><ProgressBar value={b.points} max={b.max} label={`${b.label} points`} tone="bg-ocean" /></div>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-ink-soft">
              <Link to="/learn-and-play/quiz" className="font-semibold text-ocean-deep underline underline-offset-4">Quizzes</Link>,{' '}
              <Link to="/learn-and-play/scenarios" className="font-semibold text-ocean-deep underline underline-offset-4">scenarios</Link>,{' '}
              <Link to="/learn-and-play/safe-or-unsafe" className="font-semibold text-ocean-deep underline underline-offset-4">Safe or Unsafe</Link>,{' '}
              <Link to="/learn-and-play/escape" className="font-semibold text-ocean-deep underline underline-offset-4">escapes</Link>,{' '}
              <Link to="/emergency-kit" className="font-semibold text-ocean-deep underline underline-offset-4">your kit</Link> and the{' '}
              <Link to="/safety-pledge" className="font-semibold text-ocean-deep underline underline-offset-4">pledge</Link> all earn points.
            </p>
          </div>

          <div>
            <h2 className="mb-1 text-2xl">Badges</h2>
            <p className="mb-4 text-ink-soft" aria-live="polite">{earned} of {badges.length} earned</p>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {badges.map((b) => {
                const Icon = ICONS[b.id] || Star;
                return (
                  <li key={b.id} data-earned={b.earned} className={cn('chunky flex items-center gap-4 p-4', !b.earned && 'bg-cream-dark/50')}>
                    <span className={cn('flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-ink/30', b.earned ? TONES[b.tone] : 'bg-white text-ink-soft')} aria-hidden="true"><Icon size={30} /></span>
                    <span>
                      <span className="block font-heading font-bold">{b.name}</span>
                      <span className="block text-sm text-ink-soft">{b.how}</span>
                      <span className={cn('mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-bold', b.earned ? 'bg-leaf-light text-leaf-deep' : 'bg-white text-ink-soft')}>{b.earned ? 'Earned' : 'Not yet'}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="no-print flex flex-wrap items-center gap-3">
            <button type="button" className="btn btn-white btn-sm" onClick={reset}><RotateCcw size={16} aria-hidden="true" /> Reset my progress</button>
            <p className="text-sm text-ink-soft">Your points and badges are saved on this device only.</p>
          </div>
        </div>
      </section>
    </>
  );
}
