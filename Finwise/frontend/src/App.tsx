import { useState } from 'react'
import { PiggyBank, BookOpen, Wallet, HelpCircle, Calculator, ShieldCheck, CalendarCheck, Award, Library } from 'lucide-react'
import Calculators from './pages/Calculators'
import Learn from './pages/Learn'
import Simulator from './pages/Simulator'
import Quiz from './pages/Quiz'
import Community from './pages/Community'
import Journey from './pages/Journey'
import Resources from './pages/Resources'
import Scams from './pages/Scams'
import Challenge from './pages/Challenge'

const modules = [
  { name: 'Learn', icon: BookOpen, text: 'Money basics in short cards.', tint: 'bg-[#DFF3E4]' },
  { name: 'Calculators', icon: Calculator, text: 'Plan a budget, a savings goal or a loan.', tint: 'bg-[#E5F1FF]' },
  { name: 'Simulator', icon: Wallet, text: 'Handle a month of surprises.', tint: 'bg-[#E5F1FF]' },
  { name: 'Quiz', icon: HelpCircle, text: 'Test what you have learned.', tint: 'bg-[#EEE9FF]' },
  { name: 'Spot the scam', icon: ShieldCheck, text: 'Practise staying safe with UPI.', tint: 'bg-[#EEE9FF]' },
  { name: '30-day challenge', icon: CalendarCheck, text: 'Build one money habit each day.', tint: 'bg-[#FFF4D6]' },
  { name: 'My score', icon: Award, text: 'See your progress and badges.', tint: 'bg-[#DFF3E4]' },
  { name: 'Resources', icon: Library, text: 'FAQs, glossary, links and a poster.', tint: 'bg-[#E5F1FF]' },
]

export default function App() {
  const [page, setPage] = useState('Home')
  return <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4">
    <nav className="flex flex-wrap items-center gap-2 py-4">
      <b className="mr-auto flex gap-2 text-xl"><PiggyBank />FinWise</b>
      {['Home', ...modules.map(m => m.name)].map(n =>
        <button key={n} onClick={() => setPage(n)} aria-current={page === n ? 'page' : undefined}
          className={`rounded-full px-4 py-2 ${page === n ? 'bg-[#DFF3E4] font-semibold' : 'hover:bg-slate-100'}`}>{n}</button>)}
    </nav>
    <main className="flex-1 py-6">
      {page === 'Home' && <>
        <section className="card bg-[#DFF3E4] py-14">
          <h1 className="max-w-2xl text-4xl font-bold leading-tight">Take control of your money, take control of your future</h1>
          <p className="my-5 max-w-xl">Knowing how to budget, borrow carefully and pay safely helps you avoid costly mistakes, starting with your first allowance or salary.</p>
          <button className="btn" onClick={() => setPage('Calculators')}>Start your financial journey</button>
        </section>
        <div className="card mt-6 bg-[#FFF4D6]">
          <p>UPI handled 24.72 billion transactions worth ₹31.13 lakh crore in November 2026, so safe payment habits matter.</p>
          <a className="text-sm underline" target="_blank" rel="noreferrer" href="https://www.thestatesman.com/business/upi-transactions-rise-21-yoy-to-24-72-billion-in-november-daily-average-improves-1503669398.html">Source: NPCI data, as reported by The Statesman</a>
        </div>
        <h2 className="mb-4 mt-10 text-2xl font-bold">What you will practise</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map(({ name, icon: Icon, text, tint }) =>
            <button key={name} onClick={() => setPage(name)} className={`card text-left ${tint}`}>
              <Icon /><h3 className="mt-3 font-bold">{name}</h3><p>{text}</p>
            </button>)}
        </div>
      </>}
      {page === 'Learn' && <Learn />}
      {page === 'Calculators' && <Calculators />}
      {page === 'Simulator' && <Simulator />}
      {page === 'Quiz' && <Quiz />}
      {page === 'My score' && <><Journey /><Community /></>}
      {page === 'Resources' && <Resources />}
      {page === 'Spot the scam' && <Scams />}
      {page === '30-day challenge' && <Challenge />}
    </main>
    <footer className="border-t py-6 text-sm">A Youth Red Cross financial awareness activity. For education only, not financial advice. Quiz, scam and simulator scores are recorded with a random ID, not your name. Never enter a PIN, OTP or bank details here.</footer>
  </div>
}
