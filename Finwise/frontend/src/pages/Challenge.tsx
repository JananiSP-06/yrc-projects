import { useEffect, useState } from 'react'

const tasks = ['Track all your expenses', 'Find three unnecessary expenses', 'Set a savings goal', 'Sort purchases into needs and wants', 'Learn about emergency funds', 'Identify a payment scam', 'Review your weekly spending',
  'List your fixed expenses', 'List your variable expenses', 'Write a monthly budget', 'Spend nothing on one want', 'Compare prices before buying', 'Check your unused subscriptions', 'Review week two',
  'Start an emergency fund, any amount', 'Learn simple interest', 'Learn compound interest', 'Calculate a sample EMI', 'Read about credit card dues', 'Compare debit and credit cards', 'Review week three',
  'Check your UPI app security settings', 'Tell a friend why PINs stay private', 'Save the 1930 helpline', 'Check your bank statement', 'Plan a low-cost outing', 'Wait 24 hours before a want', 'Set next month’s goal', 'Update your budget', 'Reflect on what changed']

const load = (): number[] => {
  try { const v = JSON.parse(localStorage.getItem('finwise-days') ?? '[]'); return Array.isArray(v) ? v : [] } catch { return [] }
}

export default function Challenge() {
  const [done, setDone] = useState<number[]>(load)
  useEffect(() => { try { localStorage.setItem('finwise-days', JSON.stringify(done)) } catch { /* storage blocked */ } }, [done])
  const badge = done.length === 30 ? 'Money champion' : done.length >= 14 ? 'Habit builder' : done.length >= 7 ? 'First week' : 'none yet'
  return <section className="card bg-[#FFF4D6]">
    <h2 className="text-2xl font-bold">30-day smart money challenge</h2>
    <p className="my-2">{done.length} of 30 done. Badge: {badge}</p>
    <progress className="mb-4 w-full" value={done.length} max={30} />
    <div className="grid gap-2 sm:grid-cols-2">
      {tasks.map((t, d) => <label key={t} className="flex gap-3 rounded-2xl bg-white p-3">
        <input type="checkbox" checked={done.includes(d)} onChange={() => setDone(done.includes(d) ? done.filter(x => x !== d) : [...done, d])} />
        Day {d + 1}: {t}
      </label>)}
    </div>
  </section>
}
