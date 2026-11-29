import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import api, { getToken, setToken } from '../services/api';
import { syncBadges } from '../utils/sync';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

/** Keeps the signed-in person (or null). The token lives in LocalStorage; the password is never stored. */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(!getToken());

  useEffect(() => {
    let alive = true;
    if (getToken()) {
      api.get('/users/profile')
        .then((r) => { if (alive) setUser(r.data); })
        .catch(() => { /* bad token is cleared by the API client; a network error just means "not signed in now" */ })
        .finally(() => { if (alive) setReady(true); });
    }
    const out = () => setUser(null);
    window.addEventListener('dr:signed-out', out);
    return () => { alive = false; window.removeEventListener('dr:signed-out', out); };
  }, []);

  const accept = useCallback((data) => {
    setToken(data.token);
    setUser(data.user);
    syncBadges().catch(() => {});
    return data.user;
  }, []);
  const login = useCallback(async (email, password) => accept((await api.post('/auth/login', { email, password })).data), [accept]);
  const register = useCallback(async (name, email, password) => accept((await api.post('/auth/register', { name, email, password })).data), [accept]);
  const logout = useCallback(() => { setToken(null); setUser(null); }, []);

  const value = useMemo(() => ({ user, ready, isAdmin: user?.role === 'ADMIN', login, register, logout }), [user, ready, login, register, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
