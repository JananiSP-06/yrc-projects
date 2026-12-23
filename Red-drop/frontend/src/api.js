const JSON_H = { "Content-Type": "application/json" };

async function j(res) {
  if (!res.ok) {
    let msg = "Something went wrong. Please check the form and try again.";
    try { const b = await res.json(); msg = b.detail || b.message || msg; } catch {}
    const err = new Error(msg); err.status = res.status; throw err;
  }
  if (res.status === 204) return null;
  return res.json().catch(() => null);
}

function send(url, method, body, headers = {}) {
  return fetch(url, {
    method,
    headers: { ...(body ? JSON_H : {}), ...headers },
    body: body ? JSON.stringify(body) : undefined,
  }).then(j);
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
