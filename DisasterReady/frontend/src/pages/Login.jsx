import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { LogIn, UserPlus } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import IconArt from '../components/illustrations/IconArt';
import { useAuth } from '../context/AuthContext';
import { errorMessage, fieldErrors } from '../services/api';
import { cn } from '../utils/cn';

const input = 'min-h-[52px] w-full rounded-2xl border-2 border-ink/20 bg-white px-4 focus:border-ocean-deep';

export default function Login() {
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [fields, setFields] = useState({});
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  if (user) return <Navigate to="/profile" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setMessage(''); setFields({});
    try {
      if (mode === 'login') await login(form.email, form.password);
      else await register(form.name, form.email, form.password);
      navigate('/profile');
    } catch (err) {
      setMessage(errorMessage(err));
      setFields(fieldErrors(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHeader title={mode === 'login' ? 'Sign in' : 'Create an account'} intro="An account saves your quiz scores and badges. You can use every learning page without one." tone="bg-ocean-light" art={<IconArt name="trophy" className="h-full w-full" />} />
      <section className="section">
        <div className="container-page max-w-lg">
          <div role="tablist" aria-label="Sign in or create an account" className="mb-6 grid grid-cols-2 gap-2">
            {[['login', 'Sign in', LogIn], ['register', 'Create account', UserPlus]].map(([k, label, Icon]) => (
              <button key={k} type="button" role="tab" aria-selected={mode === k} onClick={() => { setMode(k); setMessage(''); setFields({}); }}
                className={cn('flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 font-heading font-semibold', mode === k ? 'border-ink/30 bg-ocean' : 'border-ink/15 bg-white hover:bg-ocean-light')}>
                <Icon size={18} aria-hidden="true" /> {label}
              </button>
            ))}
          </div>
          <form onSubmit={submit} className="chunky grid gap-4 p-6" noValidate>
            {mode === 'register' && (
              <div>
                <label htmlFor="name" className="mb-1 block font-heading font-semibold">Your name</label>
                <input id="name" autoComplete="name" required value={form.name} onChange={set('name')} className={input} aria-invalid={!!fields.name} />
                {fields.name && <p className="mt-1 text-sm text-rose-deep" role="alert">{fields.name}</p>}
              </div>
            )}
            <div>
              <label htmlFor="email" className="mb-1 block font-heading font-semibold">Email</label>
              <input id="email" type="email" autoComplete="email" required value={form.email} onChange={set('email')} className={input} aria-invalid={!!fields.email} />
              {fields.email && <p className="mt-1 text-sm text-rose-deep" role="alert">{fields.email}</p>}
            </div>
            <div>
              <label htmlFor="password" className="mb-1 block font-heading font-semibold">Password</label>
              <input id="password" type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required value={form.password} onChange={set('password')} className={input} aria-invalid={!!fields.password} />
              {mode === 'register' && <p className="mt-1 text-sm text-ink-soft">8 to 72 characters, with at least one letter and one number.</p>}
              {fields.password && <p className="mt-1 text-sm text-rose-deep" role="alert">{fields.password}</p>}
            </div>
            {message && <p className="rounded-2xl border-2 border-rose-deep bg-rose-light p-3" role="alert">{message}</p>}
            <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'}</button>
          </form>
          <p className="mt-4 text-sm text-ink-soft">We only store your name, email and a securely hashed password. Your Emergency Kit, Family Plan and Pledge stay on your device.</p>
        </div>
      </section>
    </>
  );
}
