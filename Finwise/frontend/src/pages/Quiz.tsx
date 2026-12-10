import { useState } from 'react'
import { save } from '../ui'

const levels = ['Easy', 'Medium', 'Hard']
// per category, in level order: [question, correct, wrong, wrong, explanation]
const bank: Record<string, string[][]> = {
  'Budgeting and savings': [
    ['What is a budget?', 'A plan for income and spending', 'A type of loan', 'A bank card', 'It plans money before it is spent.'],
    ['Which is usually a fixed expense?', 'Monthly rent', 'Snacks', 'Movie tickets', 'Rent stays similar each month.'],
    ['Saving ₹1,500 a month, how long to cover a ₹10,000 gap?', '7 months', '6 months', '5 months', '6 months gives only ₹9,000.']],
  'Loans and interest': [
    ['What is the principal?', 'The amount borrowed', 'The late fee', 'The monthly interest', 'Interest is charged on the principal.'],
    ['Simple interest on ₹5,000 at 10% a year for 2 years?', '₹1,000', '₹500', '₹1,050', '5,000 × 0.10 × 2 = 1,000.'],
    ['Same loan and rate, longer tenure. Total interest usually:', 'Rises', 'Falls', 'Stays the same', 'You owe money for longer.']],
  'Banking basics': [
    ['A debit card spends:', 'Money in your account', 'Borrowed money', 'Reward points only', 'It draws on your own balance.'],
    ['Paying only the minimum credit card due:', 'Leaves a balance that attracts interest', 'Clears the bill', 'Earns interest', 'The unpaid amount is still owed.'],
    ['₹1,000 at 10% compounded yearly for 2 years becomes:', '₹1,210', '₹1,200', '₹1,100', 'Year two earns interest on ₹1,100.']],
  'UPI safety': [
    ['Do you need a UPI PIN to receive money?', 'No', 'Yes', 'Only for large sums', 'A PIN is never needed to receive.'],
    ['Before paying by QR code, you should:', 'Check the payee name and amount', 'Share your OTP', 'Install a screen-sharing app', 'This catches swapped or fake codes.'],
    ['You lost money to a UPI scam. What first?', 'Call 1930 and tell your bank', 'Wait a week', 'Pay a “recovery agent”', 'Quick reporting matters.']],
  'Financial decisions': [
    ['You get your allowance. A good first step is to:', 'Set savings aside', 'Shop at once', 'Take a loan', 'Saving first protects your goal.'],
    ['Your laptop breaks. Which fund is meant for this?', 'Emergency fund', 'Holiday fund', 'A new credit card', 'It covers surprises.'],
    ['An offer promises to double money in a month. You should:', 'Treat it as a likely scam', 'Invest quickly', 'Borrow to invest more', 'Such promises are a major warning sign.']],
}

export default function Quiz() {
  const [cat, setCat] = useState('All'), [level, setLevel] = useState('All')
  const [i, setI] = useState(0), [pick, setPick] = useState<string | null>(null), [score, setScore] = useState(0)
  const list = Object.entries(bank).filter(([c]) => cat === 'All' || c === cat)
    .flatMap(([, qs]) => qs.filter((_, l) => level === 'All' || levels[l] === level))
  const q = list[i]
  const restart = () => { setI(0); setPick(null); setScore(0) }
  // rotate so the correct answer is not always first
  const options = q ? [1, 2, 3].map(k => q[1 + (k + i) % 3]) : []

  const select = (label: string, value: string, set: (v: string) => void, all: string[]) =>
    <label>{label} <select className="rounded-xl border bg-white p-2" value={value} onChange={ev => { set(ev.target.value); restart() }}>
      {['All', ...all].map(o => <option key={o}>{o}</option>)}
    </select></label>

  return <section className="card bg-[#EEE9FF]">
    <h2 className="text-2xl font-bold">Financial literacy quiz</h2>
    <div className="my-3 flex flex-wrap gap-4">{select('Category', cat, setCat, Object.keys(bank))}{select('Level', level, setLevel, levels)}</div>
    <progress className="w-full" value={i + (pick ? 1 : 0)} max={list.length} />
    {q ? <>
      <p className="my-3 font-bold">{i + 1} of {list.length}: {q[0]}</p>
      <div className="grid gap-2">{options.map(o =>
        <button key={o} disabled={pick !== null} onClick={() => { setPick(o); if (o === q[1]) setScore(score + 1) }}
          className={`rounded-2xl border p-3 text-left ${pick && o === q[1] ? 'bg-[#DFF3E4]' : pick === o ? 'bg-[#FFF4D6]' : 'bg-white'}`}>{o}</button>)}</div>
      {pick && <div role="status" className="mt-3">
        <p className="mb-3"><b>{pick === q[1] ? 'Correct.' : `Not quite. Answer: ${q[1]}.`}</b> {q[4]}</p>
        <button className="btn" onClick={() => { if (cat === 'All' && level === 'All' && i === list.length - 1) save('quiz', score / list.length * 100); setI(i + 1); setPick(null) }}>Continue</button>
      </div>}
    </> : <div className="mt-4" role="status">
      <h3 className="mb-3 text-xl font-bold">You scored {score} of {list.length}</h3>
      <button className="btn" onClick={restart}>Retake</button>
    </div>}
  </section>
}
