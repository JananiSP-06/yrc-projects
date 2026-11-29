import QuizRunner from './QuizRunner';
import { Loading, OfflineNote } from './DataState';
import useApi from '../../hooks/useApi';
import { fetchQuizForCategory, fetchQuizForDisaster } from '../../services/content';

/**
 * Loads a quiz from the server (without answers) and runs it. If the server cannot be reached it runs the built-in
 * `localQuestions` instead. If the server has no such quiz (for example an administrator removed it), the built-in
 * questions are used when available.
 */
export default function RemoteQuiz({ slug, category, localQuestions, scoreKey, title, onComplete }) {
  const { data, loading, offline } = useApi(() => (slug ? fetchQuizForDisaster(slug) : fetchQuizForCategory(category)), [slug, category], { fallback: () => null });
  if (loading) return <Loading label="Loading the quiz..." />;
  if (data) return <QuizRunner remoteQuiz={data} scoreKey={scoreKey} title={title} onComplete={onComplete} />;
  if (localQuestions?.length) {
    return (
      <>
        <OfflineNote show={offline} />
        <QuizRunner questions={localQuestions} scoreKey={scoreKey} title={title} onComplete={onComplete} />
      </>
    );
  }
  return <p className="chunky p-6 text-center font-semibold">There is no quiz for this topic yet.</p>;
}
