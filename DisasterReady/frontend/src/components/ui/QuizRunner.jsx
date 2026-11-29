import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, RotateCcw, X } from 'lucide-react';
import ProgressBar from './ProgressBar';
import useLocalStorage from '../../hooks/useLocalStorage';
import { checkAnswer, submitQuiz } from '../../services/content';
import { errorMessage } from '../../services/api';
import { cn } from '../../utils/cn';

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** Prepare one attempt: shuffle the options so the right answer is not always in the same place. */
const prepareLocal = (questions) =>
  questions.map((q) => ({ key: q.q, text: q.q, why: q.why, opts: shuffle(q.options.map((text, i) => ({ text, correct: i === q.answer }))) }));
const prepareRemote = (quiz) =>
  quiz.questions.map((q) => ({ key: q.id, id: q.id, text: q.text, opts: shuffle(q.options.map((o) => ({ id: o.id, text: o.text }))) }));

/**
 * Multiple-choice quiz: immediate feedback, explanations, score, progress, results and retry.
 *  - Built-in mode (`questions`): the answers ship with the page (used when the server cannot be reached).
 *  - Server mode (`remoteQuiz`): the quiz comes from the API WITHOUT answers. Each choice is checked by the server
 *    (so feedback is instant), and at the end the whole attempt is submitted so it is scored and, when signed in, saved.
 * The best score is kept in LocalStorage under `scoreKey` in both modes.
 */
export default function QuizRunner({ questions, remoteQuiz, scoreKey, title = 'Quiz', onComplete }) {
  const remote = !!remoteQuiz;
  const [attempt, setAttempt] = useState(0);
  const prepared = useMemo(() => (remote ? prepareRemote(remoteQuiz) : prepareLocal(questions)), [questions, remoteQuiz, attempt]); // eslint-disable-line react-hooks/exhaustive-deps
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [fb, setFb] = useState(null); // { correctIndex, explanation }
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null); // server result after submit
  const [best, setBest] = useLocalStorage(`dr.best.${scoreKey}`, 0);
  const finishedOnce = useRef(false);

  const total = prepared.length;
  const finished = index >= total;
  const q = prepared[index];

  const choose = async (i) => {
    if (picked !== null || busy) return;
    setProblem('');
    if (!remote) {
      setPicked(i);
      setFb({ correctIndex: q.opts.findIndex((o) => o.correct), explanation: q.why });
      if (q.opts[i].correct) setScore((s) => s + 1);
      return;
    }
    setBusy(true);
    try {
      const r = await checkAnswer(remoteQuiz.id, q.id, q.opts[i].id);
      setPicked(i);
      setFb({ correctIndex: q.opts.findIndex((o) => o.id === r.correctOptionId), explanation: r.explanation });
      setAnswers((a) => [...a, { questionId: q.id, optionId: q.opts[i].id }]);
      if (r.correct) setScore((s) => s + 1);
    } catch (e) {
      setProblem(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  const record = (final) => {
    if (final > best) setBest(final);
    if (onComplete) onComplete(final, total);
  };

  const next = () => {
    // Built-in quiz: the score is final as soon as the last question is answered, so record it right here.
    if (!remote && index + 1 >= total && !finishedOnce.current) { finishedOnce.current = true; record(score); }
    setIndex((n) => n + 1);
    setPicked(null);
    setFb(null);
  };

  // Server quiz: when the last question is done, send the whole attempt so the server scores it (and saves it when signed in).
  useEffect(() => {
    if (!finished || !remote || finishedOnce.current) return;
    finishedOnce.current = true;
    submitQuiz(remoteQuiz.id, answers)
      .then((r) => { setResult(r); record(r.score); })
      .catch((e) => { setProblem(errorMessage(e)); record(score); });
  }, [finished]); // eslint-disable-line react-hooks/exhaustive-deps

  const retry = () => {
    finishedOnce.current = false;
    setAttempt((a) => a + 1); setIndex(0); setPicked(null); setFb(null); setScore(0); setAnswers([]); setResult(null); setProblem('');
  };

  if (finished) {
    const shown = result ? result.score : score;
    const pct = Math.round((shown / total) * 100);
    const msg = pct === 100 ? 'Perfect score! You are a safety star.' : pct >= 60 ? 'Well done! Review the ones you missed and try again.' : 'Good start! Read the guide again and give it another go.';
    return (
      <div className="chunky bg-sun-light p-6 text-center sm:p-8" aria-live="polite">
        <h3 className="text-2xl">{title}: your result</h3>
        <p className="mt-3 font-heading text-5xl font-extrabold">{shown} / {total}</p>
        <p className="mt-2 text-lg">{msg}</p>
        <p className="mt-1 text-ink-soft">Best score on this device: {Math.max(best, shown)} / {total}</p>
        {result?.saved && <p className="mt-2 font-semibold text-leaf-deep">Saved to your account.</p>}
        {result && !result.saved && <p className="mt-2 text-ink-soft"><Link to="/login" className="font-semibold text-ocean-deep underline underline-offset-4">Sign in</Link> to save your scores and earn badges.</p>}
        {result?.newAchievements?.length > 0 && (
          <p className="mt-3 font-heading font-bold" data-testid="new-badges">New badge{result.newAchievements.length > 1 ? 's' : ''}: {result.newAchievements.join(', ')}</p>
        )}
        {problem && <p className="mt-2 text-rose-deep" role="alert">{problem}</p>}
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button type="button" className="btn btn-primary" onClick={retry}><RotateCcw size={18} aria-hidden="true" /> Try again</button>
          <Link to="/learn-and-play/champion" className="btn btn-white">See my progress</Link>
        </div>
      </div>
    );
  }

  const reveal = picked !== null && fb;
  const correct = reveal && picked === fb.correctIndex;
  return (
    <div className="chunky p-5 sm:p-8">
      <div className="mb-4 flex items-center gap-4">
        <div className="flex-1"><ProgressBar value={index + (picked !== null ? 1 : 0)} max={total} label="Quiz progress" tone="bg-ocean" /></div>
        <span className="font-heading font-bold">Question {index + 1} of {total}</span>
      </div>
      <h3 className="text-xl sm:text-2xl">{q.text}</h3>

      <ul className="mt-5 grid gap-3">
        {q.opts.map((o, i) => {
          const isPicked = picked === i;
          const isRight = reveal && fb.correctIndex === i;
          return (
            <li key={o.text}>
              <button
                type="button"
                disabled={picked !== null || busy}
                onClick={() => choose(i)}
                className={cn(
                  'flex min-h-[56px] w-full items-center gap-3 rounded-2xl border-2 p-4 text-left transition',
                  !reveal && 'border-ink/20 bg-cream hover:bg-sun-light',
                  isRight && 'border-leaf-deep bg-leaf-light',
                  reveal && isPicked && !isRight && 'border-rose-deep bg-rose-light',
                  reveal && !isRight && !isPicked && 'border-ink/10 opacity-60'
                )}
              >
                {isRight && <Check className="shrink-0 text-leaf-deep" aria-label="Correct answer" />}
                {reveal && isPicked && !isRight && <X className="shrink-0 text-rose-deep" aria-label="Your answer, incorrect" />}
                <span>{o.text}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div aria-live="polite" className="mt-5">
        {busy && <p className="text-ink-soft" role="status">Checking your answer...</p>}
        {problem && <p className="rounded-2xl border-2 border-rose-deep bg-rose-light p-3" role="alert">{problem}</p>}
        {reveal && (
          <div className={cn('rounded-2xl border-2 p-4', correct ? 'border-leaf-deep bg-leaf-light' : 'border-rose-deep bg-rose-light')}>
            <p className="font-heading text-lg font-bold">{correct ? 'Correct!' : 'Not quite.'}</p>
            {!correct && <p className="mt-1">The safe answer: <strong>{q.opts[fb.correctIndex]?.text}</strong></p>}
            <p className="mt-1">{fb.explanation}</p>
            <button type="button" className="btn btn-primary btn-sm mt-4" onClick={next}>{index + 1 >= total ? 'See my result' : 'Next question'}</button>
          </div>
        )}
      </div>
    </div>
  );
}
