import { RefreshCw, WifiOff } from 'lucide-react';
import { errorMessage } from '../../services/api';

export function Loading({ label = 'Loading...' }) {
  return (
    <div className="chunky mx-auto max-w-md p-8 text-center" role="status" aria-live="polite">
      <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-ocean-light border-t-ocean-deep motion-reduce:animate-none" aria-hidden="true" />
      <p className="font-heading font-semibold">{label}</p>
    </div>
  );
}

export function ErrorBox({ error, onRetry }) {
  return (
    <div className="chunky mx-auto max-w-lg bg-rose-light p-6 text-center" role="alert">
      <p className="font-heading text-lg font-bold">We could not load this.</p>
      <p className="mt-1">{errorMessage(error)}</p>
      {onRetry && <button type="button" className="btn btn-primary mt-4" onClick={onRetry}><RefreshCw size={18} aria-hidden="true" /> Try again</button>}
    </div>
  );
}

/** Small note shown when the server was unreachable and built-in content is on screen. */
export function OfflineNote({ show }) {
  if (!show) return null;
  return (
    <p className="mx-auto my-3 flex max-w-3xl items-center justify-center gap-2 rounded-full bg-sun-light px-4 py-2 text-center text-sm font-semibold" role="status" data-testid="offline-note">
      <WifiOff size={16} aria-hidden="true" /> The server is not reachable, so you are seeing the built-in copy of this page. Quiz scores will not be saved to an account.
    </p>
  );
}
