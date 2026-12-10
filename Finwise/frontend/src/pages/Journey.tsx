import { Award } from 'lucide-react'
import { best } from '../ui'

export default function Journey() {
  let days = 0
  try { days = JSON.parse(localStorage.getItem('finwise-days') ?? '[]').length || 0 } catch { /* none saved */ }
  const parts = [
    { name: 'Full quiz (all categories and levels)', pct: best('quiz'), badge: 'Quiz star' },
    { name: 'Spot the scam', pct: best('scam'), badge: 'Scam spotter' },
    { name: 'Money simulator', pct: best('sim'), badge: 'Smart planner' },
    { name: '30-day challenge', pct: Math.round(days / 30 * 100), badge: 'Habit builder' },
  ]
  const total = Math.round(parts.reduce((s, p) => s + p.pct, 0) / parts.length)
  return <section className="card bg-[#DFF3E4]">
    <h2 className="text-2xl font-bold">Your awareness score: {total} out of 100</h2>
    <p className="mb-4">An average of the four activities below. Earn a badge at 80. It is a learning tracker, not a measure of your finances.</p>
    {parts.map(p => <div key={p.name} className="mb-3 rounded-2xl bg-white p-4">
      <p className="flex flex-wrap justify-between gap-2"><span>{p.name}: {p.pct}%</span>
        {p.pct >= 80 && <b className="flex gap-1"><Award />{p.badge}</b>}</p>
      <progress className="w-full" value={p.pct} max={100} />
    </div>)}
  </section>
}
