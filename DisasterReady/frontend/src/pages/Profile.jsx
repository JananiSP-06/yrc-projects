import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Award, LogOut, RefreshCw, Settings } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import IconArt from '../components/illustrations/IconArt';
import { ErrorBox, Loading } from '../components/ui/DataState';
import { useAuth } from '../context/AuthContext';
import useApi from '../hooks/useApi';
import api from '../services/api';
import { syncBadges } from '../utils/sync';

const when = (iso) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function Profile() {
  const { user, ready, logout, isAdmin } = useAuth();
  const ach = useApi(() => (user ? api.get('/users/achievements').then((r) => r.data) : Promise.resolve([])), [user?.id]);
  const att = useApi(() => (user ? api.get('/users/quiz-attempts').then((r) => r.data) : Promise.resolve([])), [user?.id]);
  const [syncing, setSyncing] = useState(false);

  useEffect(() => { if (user) syncBadges().then(() => ach.reload()).catch(() => {}); }, [user?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!ready) return <div className="container-page py-16"><Loading /></div>;
  if (!user) return <Navigate to="/login" replace />;

  const syncNow = async () => { setSyncing(true); await syncBadges(); ach.reload(); setSyncing(false); };

  return (
    <>
      <PageHeader title={`Hello, ${user.name}`} intro="Your quiz history and badges, saved to your account." tone="bg-sun-light" art={<IconArt name="trophy" className="h-full w-full" />}>
        <div className="mt-4 flex flex-wrap gap-3">
          {isAdmin && <Link to="/admin" className="btn btn-white btn-sm"><Settings size={16} aria-hidden="true" /> Admin</Link>}
          <button type="button" className="btn btn-white btn-sm" onClick={logout}><LogOut size={16} aria-hidden="true" /> Sign out</button>
        </div>
      </PageHeader>
      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-2xl">Badges</h2>
              <button type="button" className="btn btn-white btn-sm" onClick={syncNow} disabled={syncing}><RefreshCw size={16} aria-hidden="true" /> Save my game progress</button>
            </div>
            {ach.loading && <Loading />}
            {ach.error && <ErrorBox error={ach.error} onRetry={ach.reload} />}
            {ach.data && (ach.data.length ? (
              <ul className="grid gap-3 sm:grid-cols-2">
                {ach.data.map((a) => (
                  <li key={a.name} className="chunky flex items-center gap-3 bg-sun-light p-4"><Award className="shrink-0 text-sun-deep" aria-hidden="true" /><span><span className="block font-heading font-bold">{a.name}</span><span className="text-sm text-ink-soft">{when(a.achievedAt)}</span></span></li>
                ))}
              </ul>
            ) : <p className="chunky p-5">No badges yet. Take a quiz to earn your first one.</p>)}
            <p className="mt-3 text-sm text-ink-soft">Quiz badges are awarded by the server from your real results. Game badges and levels come from the games on this device. See <Link to="/learn-and-play/champion" className="font-semibold text-ocean-deep underline underline-offset-4">Disaster Champion</Link>.</p>
          </div>
          <div>
            <h2 className="mb-3 text-2xl">Quiz history</h2>
            {att.loading && <Loading />}
            {att.error && <ErrorBox error={att.error} onRetry={att.reload} />}
            {att.data && (att.data.length ? (
              <ul className="grid gap-3">
                {att.data.map((a, i) => (
                  <li key={`${a.quizId}-${a.completedAt}-${i}`} className="chunky flex items-center justify-between gap-3 p-4">
                    <span><span className="block font-heading font-bold">{a.quizTitle}</span><span className="text-sm text-ink-soft">{when(a.completedAt)}</span></span>
                    <span className="font-heading text-xl font-extrabold">{a.score}/{a.total}</span>
                  </li>
                ))}
              </ul>
            ) : <p className="chunky p-5">No quizzes taken while signed in yet. <Link to="/learn-and-play/quiz" className="font-semibold text-ocean-deep underline underline-offset-4">Try a quiz</Link>.</p>)}
          </div>
        </div>
      </section>
    </>
  );
}
