// Empty in the normal setup (same-origin /api, or a Vercel rewrite). Set VITE_API_URL to call the backend directly.
const BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const JSON_H = { "Content-Type": "application/json" };
const where = BASE || "this website";
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function fail(msg, extra = {}) { return Object.assign(new Error(msg), extra); }

async function once(url, method, body, headers) {
  let res;
  try {
    res = await fetch(BASE + url, {
      method,
      headers: { ...(body ? JSON_H : {}), ...headers },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw fail(`Can’t reach the server (${where}). It may be waking up, or VITE_API_URL / ALLOWED_ORIGIN may be wrong.`, { retry: true });
  }
  if (res.status === 204) return null;
  const isJson = (res.headers.get("content-type") || "").includes("json");

  if (!res.ok) {
    const down = [502, 503, 504].includes(res.status) || (!isJson && res.status === 404);
    if (down) throw fail(`The server is not responding yet (${where}, status ${res.status}).`, { retry: true, status: res.status });
    let msg = "Something went wrong. Please check the form and try again.";
    try { const b = await res.json(); msg = b.detail || b.message || msg; } catch {}
    throw fail(msg, { status: res.status });
  }
  if (!isJson) {
    throw fail(`Can’t reach the server (${where}): it returned a web page instead of data. Check VITE_API_URL and redeploy.`, { retry: true });
  }
  return res.json();
}

// Free hosting sleeps when idle. GET requests retry for about a minute while the server wakes up.
async function send(url, method, body, headers = {}) {
  const tries = method === "GET" ? 8 : 1;
  for (let i = 1; ; i++) {
    try {
      const out = await once(url, method, body, headers);
      if (i > 1) window.dispatchEvent(new Event("rd-awake"));
      return out;
    } catch (e) {
      if (!e.retry || i >= tries) {
        if (i > 1) window.dispatchEvent(new Event("rd-awake"));
        throw e;
      }
      window.dispatchEvent(new Event("rd-waking"));
      await wait(8000);
    }
  }
}

const donor = (t) => ({ "X-Donor-Token": t });
const adm = (k) => ({ "X-Admin-Key": k });

export const api = {
  // donors
  search: (p) => send("/api/donors/search?" + new URLSearchParams(p), "GET"),
  donor: (code) => send(`/api/donors/${code}`, "GET"),
  register: (b) => send("/api/donors", "POST", b),
  update: (code, t, b) => send(`/api/donors/${code}`, "PATCH", b, donor(t)),
  ask: (code, b) => send(`/api/donors/${code}/asks`, "POST", b),
  asks: (code, t) => send(`/api/donors/${code}/asks`, "GET", null, donor(t)),
  decide: (code, t, id, status) => send(`/api/donors/${code}/asks/${id}?status=${status}`, "PUT", null, donor(t)),
  track: (trackingCode) => send(`/api/track/${trackingCode}`, "GET"),
  // emergency + camps
  requests: () => send("/api/requests", "GET"),
  postRequest: (b) => send("/api/requests", "POST", b),
  offer: (id) => send(`/api/requests/${id}/offers`, "POST"),
  camps: () => send("/api/camps", "GET"),
  // admin
  admin: {
    stats: (k) => send("/api/admin/stats", "GET", null, adm(k)),
    camps: (k) => send("/api/admin/camps", "GET", null, adm(k)),
    addCamp: (k, b) => send("/api/admin/camps", "POST", b, adm(k)),
    deleteCamp: (k, id) => send(`/api/admin/camps/${id}`, "DELETE", null, adm(k)),
    requests: (k) => send("/api/admin/requests", "GET", null, adm(k)),
    fulfil: (k, id) => send(`/api/admin/requests/${id}/fulfilled`, "PUT", null, adm(k)),
  },
};