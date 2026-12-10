import { useState } from 'react'

const topics: Record<string, [string, string][]> = {
  'Budgeting': [
    ['What is budgeting?', 'A plan for your money before you spend it.'],
    ['Income vs expenses', 'Income comes in (allowance ₹8,000). Expenses go out (mess fee ₹3,000).'],
    ['Needs vs wants', 'Needs keep life and study going, like food. Wants are nice extras, like a concert.'],
    ['Fixed vs variable', 'Fixed stays similar each month (rent). Variable changes (snacks).'],
    ['Make a monthly budget', '1. Note income. 2. List needs. 3. Set savings aside. 4. Limit wants. 5. Review.'],
    ['Track expenses', 'Small spends add up: ₹50 a day is ₹1,500 in 30 days.']],
  'Saving': [
    ['Why save?', 'It helps you handle surprises and reach goals without borrowing.'],
    ['Emergency fund', 'Money kept for the unexpected. Start small. Three to six months of essential costs is a common long-run guide.'],
    ['Goals', 'Short term: a ₹3,000 course this term. Long term: higher studies in a few years.'],
    ['Common mistakes', 'Saving only what is left over, having no goal, dipping into savings for wants.'],
    ['Student habits', 'Save when money arrives, use student discounts, share subscriptions where the terms allow.']],
  'Loans and interest': [
    ['What is a loan?', 'Borrowed money that you repay, usually with interest.'],
    ['Three key terms', 'Principal: amount borrowed. Rate: price of borrowing. Tenure: time to repay.'],
    ['Simple vs compound', '₹10,000 at 10% a year for 3 years: simple gives ₹13,000; compounded yearly gives ₹13,310.'],
    ['Credit cards', 'You spend borrowed money. Pay the full bill by the due date to avoid costly charges.'],
    ['EMI', 'A monthly instalment covering interest and part of the principal.'],
    ['Borrowing risks', 'Missed payments add charges and can hurt your credit score. Be wary of unverified loan apps.']],
  'Banking and payments': [
    ['Savings account', 'A bank account to keep money safe, usually earning some interest.'],
    ['Debit vs credit card', 'Debit uses money in your account. Credit uses money you owe back.'],
    ['How UPI works', 'You pick a payee (UPI ID, number or QR), enter an amount, check the name, then approve with your PIN.'],
    ['Stay safe', 'Keep PIN and OTP private. A PIN is for paying or checking balance, never for receiving.'],
    ['Common mistakes', 'Not checking the payee name, trusting screenshots, using phone numbers found in random search results.']],
}

export default function Learn() {
  const [tab, setTab] = useState('Budgeting')
  return <section>
    <h2 className="mb-4 text-2xl font-bold">Learn the basics</h2>
    <div className="mb-5 flex flex-wrap gap-2">
      {Object.keys(topics).map(t => <button key={t} aria-pressed={t === tab} onClick={() => setTab(t)}
        className={`rounded-full px-4 py-2 ${t === tab ? 'bg-[#DFF3E4] font-semibold' : 'bg-white'}`}>{t}</button>)}
    </div>
    <div className="grid items-start gap-3 sm:grid-cols-2">
      {topics[tab].map(([title, text]) => <details key={tab + title} className="card bg-[#E5F1FF]">
        <summary className="cursor-pointer font-bold">{title}</summary><p className="mt-3">{text}</p>
      </details>)}
    </div>
  </section>
}
