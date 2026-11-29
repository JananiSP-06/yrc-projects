import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall, Search, UserRound } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import LogoMark from '../illustrations/Logo';
import { NAV_ITEMS } from '../../data/navigation';
import { EMERGENCY_NUMBER } from '../../data/resources';
import { cn } from '../../utils/cn';

const linkClass = ({ isActive }) =>
  cn(
    'rounded-full px-3 py-2 font-heading text-sm font-semibold transition-colors',
    isActive ? 'bg-ocean-light text-ocean-deep' : 'text-ink hover:bg-ocean-light/70'
  );

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { user } = useAuth();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink/10 bg-cream/95 backdrop-blur">
      <div className="container-page flex h-[72px] items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2.5" aria-label="DisasterReady home">
          <LogoMark />
          <span className="font-heading text-xl font-extrabold tracking-tight">
            Disaster<span className="text-ocean-deep">Ready</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/search" aria-label="Search" className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink/20 bg-white hover:bg-ocean-light">
            <Search size={22} />
          </Link>
          <Link to={user ? '/profile' : '/login'} aria-label={user ? `Account: ${user.name}` : 'Sign in'} className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink/20 bg-white hover:bg-ocean-light">
            <UserRound size={22} />
          </Link>
          <Link to="/emergency-help" className="btn btn-alert btn-sm">
            <PhoneCall size={18} aria-hidden="true" />
            <span>Emergency <span className="hidden sm:inline">Help</span> {EMERGENCY_NUMBER}</span>
          </Link>
          <button
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink/20 bg-white xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

        {open && (
          <nav id="mobile-menu" aria-label="Mobile" className="border-t-2 border-ink/10 bg-cream xl:hidden">
            <ul className="container-page grid gap-1 py-3 sm:grid-cols-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      cn('block rounded-2xl px-4 py-3 font-heading text-base font-semibold', isActive ? 'bg-ocean-light text-ocean-deep' : 'hover:bg-ocean-light/70')
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
    </header>
  );
}