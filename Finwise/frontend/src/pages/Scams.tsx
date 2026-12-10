import { useState } from 'react'
import { save } from '../ui'

const lessons = [
  ['What is UPI?', 'A system for instant bank transfers from your phone.'],
  ['How a payment works', 'Choose a payee, enter the amount, check the name, approve with your UPI PIN.'],
  ['Fake screenshots', 'Confirm money arrived in your own bank or UPI app history.'],
  ['QR code scams', 'Scanning is for paying. Do not scan a code to “receive” money.'],
  ['Fake customer care', 'Use only numbers from the official app or website.'],
  ['Phishing links', 'Do not open unexpected reward, refund or KYC links.'],
  ['Screen sharing', 'Never share your screen with a stranger.'],
  ['PIN and OTP', 'Tell no one, including people claiming to be from your bank.'],
  ['If you are a victim', 'Call 1930, tell your bank at once, keep transaction IDs and screenshots, and report online.'],
]

const cases = [
  { story: 'A buyer asks you to enter your UPI PIN to receive money.', scam: true, why: 'Receiving money never needs your UPI PIN.' },
  { story: 'An unknown number sends a link to “claim your cashback”.', scam: true, why: 'It may be phishing. Do not open it.' },
  { story: 'A stranger shows a payment screenshot and asks you to hand over the item. You check your bank statement first.', scam: false, why: 'Checking your own account is right. Screenshots can be faked.' },
  { story: '“Customer support” asks for your OTP.', scam: true, why: 'Never share an OTP. Find support numbers in the official app or website.' },
  { story: 'A caller asks you to install a screen-sharing app for a refund.', scam: true, why: 'It can expose your private details.' },
]

export default function Scams() {
  const [i, setI] = useState(0), [pick, setPick] = useState<boolean | null>(null), [score, setScore] = useState(0)
  const q = cases[i]
  const answer = (v: boolean) => { setPick(v); if (v === q.scam) setScore(score + 1) }
  return <><section className="card bg-[#EEE9FF]">
    <h2 className="mb-3 text-2xl font-bold">Can you spot the scam?</h2>
    {q ? <>
      <p>Situation {i + 1} of {cases.length}</p>
      <p className="my-4 rounded-2xl bg-white p-4">{q.story}</p>
      {pick === null ? <div className="flex gap-3">
        <button className="btn" onClick={() => answer(true)}>Fraudulent</button>
        <button className="btn" onClick={() => answer(false)}>Safe</button>
      </div> : <div role="status">
        <p className="mb-3"><b>{pick === q.scam ? 'Correct.' : 'Not quite.'}</b> {q.why}</p>
        <button className="btn" onClick={() => { if (i === cases.length - 1) save('scam', score / cases.length * 100); setI(i + 1); setPick(null) }}>Continue</button>
      </div>}
    </> : <>
      <p className="mb-3">You scored {score} of {cases.length}.</p>
      <button className="btn" onClick={() => { setI(0); setScore(0) }}>Retake</button>
    </>}
    <p className="mt-6 rounded-2xl bg-[#FFF4D6] p-4">Victim of fraud? Call <a className="font-bold underline" href="tel:1930">1930</a> at once, tell your bank, and report at <a className="underline" href="https://cybercrime.gov.in/" target="_blank" rel="noreferrer">cybercrime.gov.in</a>.</p>
  </section>
  <section className="card mt-6 bg-[#E5F1FF]"><h2 className="mb-3 text-2xl font-bold">UPI safety lessons</h2>
    {lessons.map(([t, d]) => <details key={t} className="mb-2"><summary className="cursor-pointer font-semibold">{t}</summary><p>{d}</p></details>)}
  </section></>
}
