const faqs = [
  ['How much should I save?', 'Start with an amount you can keep up. 20% of income is a common guide, not a rule.'],
  ['Is a credit card free money?', 'No. It is borrowed money that you must repay.'],
  ['Can someone take money with only my UPI ID?', 'An ID alone does not approve a payment. Be careful with collect requests and never enter your PIN to “receive”.'],
]
const glossary = [
  ['KYC', 'Know Your Customer: identity checks by banks.'], ['Principal', 'The amount borrowed or deposited.'],
  ['EMI', 'Equated Monthly Instalment.'], ['OTP', 'One-Time Password. Keep it private.'],
  ['IFSC', 'A code identifying a bank branch.'], ['Credit score', 'A number reflecting your borrowing history.'],
]
const links = [
  ['RBI financial education', 'https://www.rbi.org.in/financialeducation/Home.aspx'],
  ['RBI Financial Awareness Messages booklet (PDF)', 'https://rbi.org.in/commonperson/images/FAME202426022024.pdf'],
  ['National Centre for Financial Education', 'https://ncfe.org.in/'],
  ['RBI complaint portal (CMS)', 'https://cms.rbi.org.in'],
  ['Sachet: report illegal money collection', 'https://sachet.rbi.org.in'],
  ['National Cyber Crime Reporting Portal', 'https://cybercrime.gov.in/'],
]

export default function Resources() {
  return <div className="space-y-6">
    <section className="card bg-[#E5F1FF]"><h2 className="mb-3 text-2xl font-bold">FAQs</h2>
      {faqs.map(([q, a]) => <details key={q} className="mb-2"><summary className="cursor-pointer font-semibold">{q}</summary><p>{a}</p></details>)}
    </section>
    <section className="card bg-[#EEE9FF]"><h2 className="mb-3 text-2xl font-bold">Glossary</h2>
      <dl className="grid gap-3 sm:grid-cols-2">{glossary.map(([t, d]) => <div key={t}><dt className="font-bold">{t}</dt><dd>{d}</dd></div>)}</dl>
    </section>
    <section className="card bg-[#DFF3E4]"><h2 className="mb-3 text-2xl font-bold">Official resources</h2>
      {links.map(([t, u]) => <p key={u}><a className="underline" href={u} target="_blank" rel="noreferrer">{t}</a></p>)}
      <a className="btn mt-4 inline-block" href="/upi-safety-poster.svg" download>Download UPI safety poster</a>
    </section>
  </div>
}
