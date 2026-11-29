import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ShieldCheck, RotateCcw } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import ProgressBar from '../components/ui/ProgressBar';
import IconArt from '../components/illustrations/IconArt';
import SpeakButton from '../components/ui/SpeakButton';
import SituationArt from '../components/illustrations/SituationArt';
import { SITUATIONS } from '../data/situations';
import { recordSafeUnsafe } from '../utils/progress';
import { cn } from '../utils/cn';

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export default function SafeOrUnsafe() {
  const [deck, setDeck] = useState(() => shuffle(SITUATIONS));
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState(null); // 'safe' | 'unsafe'
  const [score, setScore] = useState(0);
  const total = deck.length;
  const done = index >= total;
  const card = deck[index];

  const choose = (a) => {
    if (answer !== null) return;
    setAnswer(a);
    if ((a === 'safe') === card.safe) setScore((s) => s + 1);
  };
  const next = () => {
    if (index + 1 >= total) recordSafeUnsafe(score);
    setIndex(index + 1);
    setAnswer(null);
  };
  const again = () => { setDeck(shuffle(SITUATIONS)); setIndex(0); setAnswer(null); setScore(0); };

  const correct = answer !== null && (answer === 'safe') === card.safe;

  return (
    <>
      <PageHeader title="Safe or Unsafe?" intro="Look at each picture and decide: is this action safe or unsafe?" tone="bg-leaf-light" art={<IconArt name="bulb" className="h-full w-full" />} />
      <section className="section">
        <div className="container-page max-w-3xl">
          {done ? (
            <div className="chunky bg-sun-light p-6 text-center sm:p-8" aria-live="polite">
              <h2 className="text-2xl">Round complete!</h2>
              <p className="mt-3 font-heading text-5xl font-extrabold">{score} / {total}</p>
              <p className="mt-2 text-lg">{score === total ? 'Perfect! You have Sharp Eyes.' : score >= total * 0.7 ? 'Great spotting! Try for a perfect round.' : 'Good start! Read the explanations and try again.'}</p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button type="button" className="btn btn-primary" onClick={again}><RotateCcw size={18} aria-hidden="true" /> Play again</button>
                <Link to="/learn-and-play/champion" className="btn btn-white">See my progress</Link>
              </div>
            </div>
          ) : (
            <div className="chunky overflow-hidden">
              <div className="p-4 sm:p-5">
                <div className="flex items-center gap-4">
                  <div className="flex-1"><ProgressBar value={index + (answer !== null ? 1 : 0)} max={total} label="Round progress" tone="bg-leaf" /></div>
                  <span className="font-heading font-bold">Card {index + 1} of {total}</span>
                </div>
              </div>
              <SituationArt id={card.art} label={`Cartoon: ${card.title}`} className="aspect-[4/3] w-full border-y-2 border-ink/15" />
              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-xl sm:text-2xl">{card.text}</h2>
                  <SpeakButton text={card.text} label="Listen to this situation" />
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <button type="button" disabled={answer !== null} onClick={() => choose('safe')} aria-label="This is safe"
                    className={cn('btn btn-leaf min-h-[56px] text-lg', answer === 'safe' && 'ring-4 ring-ink')}>
                    <ShieldCheck aria-hidden="true" /> Safe
                  </button>
                  <button type="button" disabled={answer !== null} onClick={() => choose('unsafe')} aria-label="This is unsafe"
                    className={cn('btn btn-alert min-h-[56px] text-lg', answer === 'unsafe' && 'ring-4 ring-ink')}>
                    <ShieldAlert aria-hidden="true" /> Unsafe
                  </button>
                </div>
                <div aria-live="polite" className="mt-5">
                  {answer !== null && (
                    <div className={cn('rounded-2xl border-2 p-4', correct ? 'border-leaf-deep bg-leaf-light' : 'border-rose-deep bg-rose-light')}>
                      <p className="font-heading text-lg font-bold">{correct ? 'Correct!' : 'Not quite.'} This is {card.safe ? 'SAFE' : 'UNSAFE'}.</p>
                      <p className="mt-1">{card.why}</p>
                      <button type="button" className="btn btn-primary btn-sm mt-4" onClick={next}>{index + 1 >= total ? 'See my result' : 'Next card'}</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
