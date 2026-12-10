import { useState } from 'react'
import { Field, num, rupee, save } from '../ui'

const scenarios = [
  { name: 'College student', income: 10000, essentials: 5000, scale: 1 },
  { name: 'First job', income: 30000, essentials: 18000, scale: 3 },
]
// [title, [label, cost, amount moved to savings][]]
const events: [string, [string, number, number][]][] = [
  ['Unexpected medical expense', [['Visit a clinic', 500, 0], ['Visit a private hospital', 1500, 0]]],
  ['You must travel home', [['Take the bus or train', 700, 0], ['Take a cab', 2000, 0]]],
  ['Your phone screen breaks', [['Repair it', 1000, 0], ['Buy a new phone', 5000, 0]]],
  ['A course needs study material', [['Borrow and photocopy', 300, 0], ['Buy everything new', 1200, 0]]],
  ['A chance to save more', [['Move money to savings', 0, 500], ['Keep it for spending', 0, 0]]],
]
const start = { emergency: 0, wants: 0, savings: 0, short: 0 }

export default function Simulator() {
  const [s, setS] = useState(scenarios[0])
  const [plan, setPlan] = useState({ emergency: '', wants: '', savings: '' })
  const [step, setStep] = useState(-1)
  const [money, setMoney] = useState(start)
  const e = num(plan.emergency), w = num(plan.wants), v = num(plan.savings)
  const spare = s.income - s.essentials - e - w - v
  const reset = (next = s) => { setS(next); setPlan({ emergency: '', wants: '', savings: '' }); setStep(-1) }

  const scoreOf = (money: typeof start) => Math.round((money.short === 0 ? 40 : 0) + Math.min(money.savings / (s.income * 0.1), 1) * 30 + Math.min(e / (s.income * 0.1), 1) * 30)

  const choose = (cost: number, move: number) => {
    const m = { ...money }
    let due = cost * s.scale
    for (const k of ['emergency', 'wants', 'savings'] as const) {
      const used = Math.min(m[k], due); m[k] -= used; due -= used
    }
    m.short += due
    const moved = Math.min(m.wants, move * s.scale)
    m.wants -= moved; m.savings += moved
    if (step === events.length - 1) save('sim', scoreOf(m))
    setMoney(m); setStep(step + 1)
  }


  const score = scoreOf(money)

  return <section className="card bg-[#E5F1FF]">
    <h2 className="text-2xl font-bold">Manage your monthly money</h2>
    <div className="my-3 flex gap-3">{scenarios.map(x =>
      <button key={x.name} className="btn" aria-pressed={x === s} onClick={() => reset(x)}>{x.name}</button>)}</div>
    <p className="mb-3">{s.name}: income {rupee(s.income)}, essentials (rent or mess, bills, transport) {rupee(s.essentials)}.</p>
    {step < 0 ? <>
      <div className="grid gap-3 sm:grid-cols-3">
        {(['emergency', 'wants', 'savings'] as const).map(k =>
          <Field key={k} label={`${k} (₹)`} value={plan[k]} onChange={x => setPlan({ ...plan, [k]: x })} />)}
      </div>
      <p className="my-3" role="status">{Number.isNaN(spare) ? 'Enter numbers of zero or more.' : spare < 0 ? `Over budget by ${rupee(-spare)}.` : `Unassigned: ${rupee(spare)} (counts as wants).`}</p>
      {spare >= 0 && <button className="btn" onClick={() => { setMoney({ emergency: e, wants: w + spare, savings: v, short: 0 }); setStep(0) }}>Start the month</button>}
    </> : <>
      <p className="mb-3">Emergency {rupee(money.emergency)}, wants {rupee(money.wants)}, savings {rupee(money.savings)}, shortfall {rupee(money.short)}</p>
      {step < events.length ? <div className="rounded-2xl bg-white p-4">
        <h3 className="mb-3 font-bold">Event {step + 1} of {events.length}: {events[step][0]}</h3>
        <div className="flex flex-wrap gap-3">{events[step][1].map(([label, cost, move]) =>
          <button key={label} className="btn" onClick={() => choose(cost, move)}>{label} ({rupee((cost || move) * s.scale)})</button>)}</div>
      </div> : <div className="rounded-2xl bg-white p-4" role="status">
        <h3 className="text-xl font-bold">Score: {score} out of 100</h3>
        <p>Remaining balance: {rupee(money.emergency + money.wants + money.savings)}, including savings of {rupee(money.savings)}.</p>
        <p className="my-3">{money.short > 0 ? 'You ran short. A bigger emergency fund or cheaper choices would help.' : score >= 80 ? 'Strong planning: you covered surprises and kept saving.' : 'You got through. Try setting aside at least 10% each for emergencies and savings.'}</p>
        <button className="btn" onClick={() => reset()}>Play again</button>
      </div>}
    </>}
  </section>
}
