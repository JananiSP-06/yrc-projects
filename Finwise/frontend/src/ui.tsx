export const rupee = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN')

export function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return <label className="block capitalize">{label}
    <input type="number" min="0" inputMode="decimal" value={value} onChange={e => onChange(e.target.value)}
      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2" />
  </label>
}

// empty counts as 0; negative or non-numeric input is NaN
export const num = (s: string) => { const n = Number(s); return Number.isFinite(n) && n >= 0 ? n : NaN }

// best result per activity (0 to 100), kept only in this browser
export const best = (key: string): number => {
  try { return Number(localStorage.getItem('finwise-best-' + key)) || 0 } catch { return 0 }
}
// random ID with no personal details, used only to count participants
const participant = () => {
  let id = localStorage.getItem('finwise-id')
  if (!id) { id = Math.random().toString(36).slice(2, 14).padEnd(8, '0'); localStorage.setItem('finwise-id', id) }
  return id
}

export const save = (key: string, pct: number) => {
  try {
    fetch('/api/results', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ participant: participant(), activity: key, score: Math.round(pct) }) })
      .catch(() => { /* the site still works without the backend */ })
  } catch { /* storage blocked */ }
  try { localStorage.setItem('finwise-best-' + key, String(Math.max(best(key), Math.round(pct)))) } catch { /* storage blocked */ }
}
