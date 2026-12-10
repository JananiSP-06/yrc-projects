import { useEffect, useState } from 'react'

type Stats = { participants: number; activities: { activity: string; attempts: number; average: number }[] }
const names: Record<string, string> = { quiz: 'Full quiz', scam: 'Spot the scam', sim: 'Simulator' }

export default function Community() {
  const [stats, setStats] = useState<Stats | null>(null)
  useEffect(() => {
    fetch('/api/stats').then(r => r.ok ? r.json() : null).then(setStats).catch(() => setStats(null))
  }, [])
  if (!stats) return <p className="mt-4 text-sm">Participation figures are unavailable right now.</p>
  return <section className="card mt-6 bg-[#E5F1FF]">
    <h2 className="text-xl font-bold">Participation so far: {stats.participants} browser(s)</h2>
    {stats.activities.map(a => <p key={a.activity}>{names[a.activity]}: {a.attempts} attempt(s), average {Math.round(a.average)}%</p>)}
  </section>
}
