import { useState } from 'react'

const items = [
  { name: 'Basic groceries', need: true, why: 'Food is essential.' },
  { name: 'Latest phone while yours works well', need: false, why: 'An upgrade can wait.' },
  { name: 'Prescribed medicine', need: true, why: 'It protects your health.' },
  { name: 'Movie tickets', need: false, why: 'Enjoyable, but optional.' },
  { name: 'Bus pass to college', need: true, why: 'You need it to attend classes.' },
  { name: 'Food delivery when a paid mess meal is ready', need: false, why: 'Your food need is already covered.' },
]

export default function NeedsWants() {
  const [picks, setPicks] = useState<Record<string, boolean>>({})
  const answered = Object.keys(picks).length
  const score = items.filter(i => picks[i.name] === i.need).length
  return <section className="card bg-[#FFF4D6]">
    <h2 className="mb-3 text-2xl font-bold">Needs vs wants</h2>
    {items.map(i => <div key={i.name} className="mb-3 rounded-2xl bg-white p-4">
      <p className="mb-2">{i.name}</p>
      {i.name in picks
        ? <p role="status"><b>{picks[i.name] === i.need ? 'Correct.' : 'Think again.'}</b> Usually a {i.need ? 'need' : 'want'}. {i.why}</p>
        : <div className="flex gap-3">{[true, false].map(v =>
            <button key={String(v)} className="btn" onClick={() => setPicks({ ...picks, [i.name]: v })}>{v ? 'Need' : 'Want'}</button>)}</div>}
    </div>)}
    <p>{answered} of {items.length} answered, {score} correct. Context matters: a purchase can be a need for one person and a want for another.</p>
    <button className="btn mt-3" onClick={() => setPicks({})}>Start again</button>
  </section>
}
