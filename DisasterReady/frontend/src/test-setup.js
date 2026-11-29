import api from './services/api';

// jsdom has no scrollTo; the layout calls it on navigation.
window.scrollTo = () => {};

// By default tests run with the server "unreachable" so pages use their built-in content. Tests that need the API
// install their own adapter (see api.test.jsx).
export const offlineAdapter = () => Promise.reject(Object.assign(new Error('Network Error'), { code: 'ERR_NETWORK' }));
const original = api.defaults.adapter;
beforeEach(() => {
  window.localStorage.clear();
  api.defaults.adapter = offlineAdapter;
});
afterEach(() => { api.defaults.adapter = original; });
