export const fmt = (d) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };

// Mirrors Donor.status() on the server, used for the live preview card.
export function localStatus(available, last) {
  if (!available) return { status: "PAUSED" };
  if (last) { const u = addDays(last, 90); if (u > new Date()) return { status: "RESTING", restingUntil: u }; }
  return { status: "AVAILABLE" };
}

export const statusLabel = (d) =>
  d.status === "RESTING" ? ["rest", "Resting until " + fmt(d.restingUntil)]
  : d.status === "PAUSED" ? ["off", "Paused"] : ["ok", "Available"];
