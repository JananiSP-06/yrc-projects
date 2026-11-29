import { useCallback, useEffect, useRef, useState } from 'react';
import { isOffline } from '../services/api';

/**
 * Loads data from the backend.
 *  - loading: true until the first answer
 *  - error: the error when the server answered with a problem (for example 404), otherwise null
 *  - offline: true when the server could not be reached and the built-in copy was used instead
 * `fallback` is optional. It returns the built-in content that ships with the site, used ONLY when the server is
 * unreachable (or has an internal error), so learners still get safety information offline.
 */
export default function useApi(fetcher, deps = [], { fallback } = {}) {
  const [state, setState] = useState({ loading: true, data: null, error: null, offline: false });
  const [tick, setTick] = useState(0);
  const fetchRef = useRef(fetcher);
  const fallbackRef = useRef(fallback);
  fetchRef.current = fetcher;
  fallbackRef.current = fallback;

  useEffect(() => {
    let alive = true;
    setState((s) => ({ ...s, loading: true, error: null }));
    Promise.resolve()
      .then(() => fetchRef.current())
      .then((data) => { if (alive) setState({ loading: false, data, error: null, offline: false }); })
      .catch((error) => {
        if (!alive) return;
        if (isOffline(error) && fallbackRef.current) {
          setState({ loading: false, data: fallbackRef.current(), error: null, offline: true });
        } else {
          setState({ loading: false, data: null, error, offline: isOffline(error) });
        }
      });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);

  const reload = useCallback(() => setTick((t) => t + 1), []);
  return { ...state, reload };
}
