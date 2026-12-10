import { useState } from 'react'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Field, num, rupee } from '../ui'

import NeedsWants from './NeedsWants'

const cats = ['food', 'transport', 'education', 'entertainment', 'shopping', 'other']
const colors = ['#5BA88A', '#6C9BD2', '#9B8AD6', '#E0B04A', '#D98C8C', '#8896A8', '#2F7D6D']
const invalid = <p role="alert">Enter numbers of zero or more.</p>

function Budget() {
  const [income, setIncome] = useState('10000')
  const [spend, setSpend] = useState<Record<string, string>>({ food: '3000', transport: '1000' })
  const pay = num(income)
  const values = cats.map(c => num(spend[c] ?? ''))
  const total = values.reduce((a, b) => a + b, 0)
  const left = pay - total
  const data = [...cats.map((name, i) => ({ name, value: values[i] })), { name: 'left over', value: Math.max(left, 0) }].filter(d => d.value > 0)
  return <section className="card bg-[#DFF3E4]">
    <h2 className="text-2xl font-bold">Monthly budget</h2>
    <div className="my-4 grid gap-3 sm:grid-cols-3">
      <Field label="Income or allowance (₹)" value={income} onChange={setIncome} />
      {cats.map(c => <Field key={c} label={c} value={spend[c] ?? ''} onChange={v => setSpend({ ...spend, [c]: v })} />)}
    </div>
    {Number.isNaN(left) ? invalid : pay === 0 ? <p>Enter your income to see results.</p> : <>
      <p><b>Spent {rupee(total)}</b> ({(total / pay * 100).toFixed(1)}%). {left >= 0 ? `Left to save ${rupee(left)} (${(left / pay * 100).toFixed(1)}%).` : `Overspent by ${rupee(-left)}.`}</p>
      <p>{left < 0 ? 'Trim wants first, then look for cheaper ways to meet needs.' : left < pay * 0.2 ? 'Try to build savings toward 20%, if your situation allows.' : 'Good cushion. Consider putting some into an emergency fund.'}</p>
      <div className="h-72"><ResponsiveContainer>
        <PieChart><Pie data={data} dataKey="value" innerRadius={55}>
          {data.map(d => <Cell key={d.name} fill={colors[[...cats, 'left over'].indexOf(d.name)]} />)}
        </Pie><Tooltip formatter={(v) => rupee(Number(v))} /><Legend /></PieChart>
      </ResponsiveContainer></div>
    </>}
  </section>
}

function Savings() {
  const [goal, setGoal] = useState('20000'), [have, setHave] = useState('5000'), [monthly, setMonthly] = useState('1500')
  const g = num(goal), h = num(have), m = num(monthly)
  const gap = Math.max(g - h, 0)
  return <section className="card bg-[#E5F1FF]">
    <h2 className="text-2xl font-bold">Savings goal</h2>
    <div className="my-4 grid gap-3 sm:grid-cols-3">
      <Field label="Target (₹)" value={goal} onChange={setGoal} />
      <Field label="Saved so far (₹)" value={have} onChange={setHave} />
      <Field label="Monthly saving (₹)" value={monthly} onChange={setMonthly} />
    </div>
    {Number.isNaN(g + h + m) ? invalid : g === 0 ? <p>Enter a target.</p> : <>
      <p>{gap === 0 ? 'Goal reached!' : m === 0 ? 'Add a monthly amount to get a timeline.' : `About ${Math.ceil(gap / m)} month(s) to go, ignoring interest.`}</p>
      <progress className="w-full" value={Math.min(h, g)} max={g} />
    </>}
  </section>
}

function Emi() {
  const [amount, setAmount] = useState('100000'), [rate, setRate] = useState('12'), [months, setMonths] = useState('24')
  const p = num(amount), r = num(rate) / 1200, n = num(months)
  const ok = p > 0 && r >= 0 && Number.isInteger(n) && n > 0
  const emi = r === 0 ? p / n : p * r / (1 - Math.pow(1 + r, -n))
  return <section className="card bg-[#EEE9FF]">
    <h2 className="text-2xl font-bold">Loan and EMI</h2>
    <div className="my-4 grid gap-3 sm:grid-cols-3">
      <Field label="Loan amount (₹)" value={amount} onChange={setAmount} />
      <Field label="Annual interest (%)" value={rate} onChange={setRate} />
      <Field label="Duration (months)" value={months} onChange={setMonths} />
    </div>
    {ok ? <p><b>EMI {rupee(emi)}</b>. Total repayment {rupee(emi * n)}, of which interest is {rupee(emi * n - p)}.</p> : <p role="alert">Enter an amount, a rate and a whole number of months.</p>}
    <p className="mt-2 text-sm">A longer loan lowers the EMI but usually raises total interest. Estimate assumes a reducing balance and no fees.</p>
  </section>
}

export default function Calculators() {
  return <div className="space-y-6"><Budget /><Savings /><Emi /><NeedsWants /></div>
}
