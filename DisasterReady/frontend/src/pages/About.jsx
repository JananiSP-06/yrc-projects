import { Link } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader';
import IconArt from '../components/illustrations/IconArt';
import { OFFICIAL_LINKS } from '../data/resources';

const BLOCKS = [
  { title: 'What is DisasterReady?', text: 'DisasterReady is a free, friendly learning platform about disasters in India. It explains how disasters happen, how to prepare, what to do during an emergency and how to stay safe afterwards. It is made for students and families, and useful for adults too.', tone: 'bg-ocean-light' },
  { title: 'Why awareness matters', text: 'We cannot stop most natural hazards. But people who understand the risks and know what to do can protect themselves and others. Learning before a disaster means you do not have to work it out in a moment of fear.', tone: 'bg-sun-light' },
  { title: 'How preparedness saves lives', text: 'A packed emergency kit, a family meeting point, a known evacuation route and a practised drill all save precious time. Knowing the right action, such as Drop, Cover and Hold On, can prevent injuries.', tone: 'bg-leaf-light' },
  { title: 'Why young people matter', text: 'Children and young people learn fast and share what they learn at home. When a student teaches their family how to make an emergency kit, a whole household becomes safer.', tone: 'bg-coral-light' },
];

const SPREAD = ['Take the Safety Pledge and share your badge.', 'Make a family emergency plan and practise it.', 'Run a Drop, Cover and Hold On drill in class.', 'Hold a quiz or Myth vs Fact session at school.', 'Mark an awareness day with a poster or a short talk.', 'Learn first aid from a recognised organisation.'];

export default function About() {
  return (
    <>
      <PageHeader title="About DisasterReady" intro="Be Aware. Be Prepared. Stay Safe." art={<IconArt name="bulb" className="h-full w-full" />} />
      <section className="section">
        <div className="container-page grid gap-6 md:grid-cols-2">
          {BLOCKS.map((b) => (
            <article key={b.title} className={`chunky p-6 ${b.tone}`}><h2 className="text-2xl">{b.title}</h2><p className="mt-3">{b.text}</p></article>
          ))}
          <article className="chunky bg-rose-light p-6 md:col-span-2">
            <h2 className="text-2xl">The Youth Red Cross and community awareness</h2>
            <p className="mt-3">The Youth Red Cross brings young people into the Red Cross movement in India. It encourages them to serve their communities, learn first aid and promote health, safety and humanity. DisasterReady shares that spirit: young people learning, practising and teaching others.</p>
          </article>
          <article className="chunky p-6 md:col-span-2">
            <h2 className="text-2xl">How students can spread awareness</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">{SPREAD.map((s) => <li key={s} className="rounded-2xl bg-cream p-3">{s}</li>)}</ul>
            <p className="mt-4"><Link to="/safety-pledge" className="font-heading font-semibold text-ocean-deep underline underline-offset-4">Take the Safety Pledge</Link></p>
          </article>
          <article className="chunky bg-white p-6 md:col-span-2" id="references">
            <h2 className="text-2xl">References</h2>
            <p className="mt-2 text-ink-soft">Safety guidance on this site is written in simple language from general public-safety advice. For official, detailed and up-to-date information, use these sources:</p>
            <ul className="mt-3 space-y-1.5">
              {OFFICIAL_LINKS.map((l) => <li key={l.url}><a href={l.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-ocean-deep underline underline-offset-4">{l.title}</a>: {l.note}</li>)}
            </ul>
            <p className="mt-4 text-sm text-ink-soft">DisasterReady is an educational platform. It does not replace emergency services or official instructions.</p>
          </article>
        </div>
      </section>
    </>
  );
}
