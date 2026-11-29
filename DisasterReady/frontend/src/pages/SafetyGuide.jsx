import { Link } from 'react-router-dom';
import { Download, FileHeart, Lightbulb, ShieldCheck, Users } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import StageArt from '../components/illustrations/StageArt';
import SpeakButton from '../components/ui/SpeakButton';
import Callout from '../components/ui/Callout';
import { MYTHS } from '../data/myths';
import { STAGES } from '../data/safetyGuide';
import { GUIDE_FILES } from '../data/guides';

const MORE = [
  { to: '/myth-vs-fact', title: 'Myth vs Fact', text: 'Spot common disaster myths.', Icon: Lightbulb },
  { to: '/family-plan', title: 'Family Emergency Plan', text: 'Make a plan for your family.', Icon: Users },
  { to: '/safety-pledge', title: 'Safety Pledge', text: 'Take the pledge and earn a badge.', Icon: FileHeart },
];

export default function SafetyGuide() {
  return (
    <>
      <PageHeader
        title="Safety Guide"
        intro="General rules that help in any emergency. Then choose a disaster guide for specific steps."
        art={<ShieldCheck className="h-full w-full text-ocean-deep" strokeWidth={1.5} aria-hidden="true" />}
      />
      <section className="section">
        <div className="container-page grid gap-8">
          {STAGES.map((s) => (
            <article key={s.id} id={s.id} className={`chunky scroll-mt-24 p-6 sm:p-8 ${s.tone}`} aria-labelledby={`${s.id}-t`}>
              <div className="grid items-center gap-6 md:grid-cols-[200px_1fr]">
                <StageArt stage={s.id} className="mx-auto w-full max-w-[200px]" />
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h2 id={`${s.id}-t`} className="text-2xl sm:text-3xl">{s.title}</h2>
                    <SpeakButton text={`${s.title}. ${s.points.map(([t, d]) => `${t}. ${d}`).join(' ')}`} label={`Listen to: ${s.title}`} />
                  </div>
                  <p className="mt-1 text-lg text-ink-soft">{s.intro}</p>
                </div>
              </div>
              <ul className="mt-6 grid gap-3 md:grid-cols-2">
                {s.points.map(([t, d]) => (
                  <li key={t} className="rounded-2xl bg-white p-4"><p className="font-heading font-bold">{t}</p><p className="text-ink-soft">{d}</p></li>
                ))}
              </ul>
            </article>
          ))}

          <Callout tone="tip" title="Want specific steps?"><Link to="/explore" className="font-semibold text-ocean-deep underline underline-offset-4">Open a disaster guide</Link> for step-by-step instructions, checklists and quizzes.</Callout>

          <div id="downloads" className="scroll-mt-24">
            <h2 className="mb-2 text-2xl">Download illustrated PDF guides</h2>
            <p className="mb-4 text-ink-soft">Print them, share them with your family or class, and keep them where everyone can find them.</p>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {GUIDE_FILES.map((g) => (
                <li key={g.slug}>
                  <a href={g.file} download className="chunky chunky-hover flex h-full items-center gap-3 p-4">
                    <Download className="shrink-0 text-ocean-deep" aria-hidden="true" />
                    <span><span className="block font-heading font-bold leading-snug">{g.title}</span><span className="text-sm text-ink-soft">PDF, {g.pages} {g.pages === 1 ? 'page' : 'pages'}</span></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-2xl">More ways to get ready</h2>
            <ul className="grid gap-4 md:grid-cols-3">
              {MORE.map(({ to, title, text, Icon }) => (
                <li key={to}><Link to={to} className="chunky chunky-hover flex h-full items-center gap-4 p-5"><Icon className="shrink-0 text-ocean-deep" size={32} aria-hidden="true" /><span><span className="block font-heading text-lg font-bold">{title}</span><span className="text-ink-soft">{text}</span></span></Link></li>
              ))}
            </ul>
            <p className="mt-3 text-ink-soft">{MYTHS.length} myths busted so far.</p>
          </div>
        </div>
      </section>
    </>
  );
}
