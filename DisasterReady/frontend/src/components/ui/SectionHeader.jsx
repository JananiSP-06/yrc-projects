import { cn } from '../../utils/cn';

/** Section title block. Pass `art` to show a small illustration beside the heading. */
export default function SectionHeader({ id, title, intro, art, align = 'center', className }) {
  return (
    <header className={cn('mb-10 max-w-3xl', align === 'center' ? 'mx-auto text-center' : 'text-left', className)}>
      {art && <div className={cn('mb-3 h-20 w-20', align === 'center' && 'mx-auto')} aria-hidden="true">{art}</div>}
      <h2 id={id} className="text-balance text-3xl sm:text-4xl">{title}</h2>
      {intro && <p className="mt-3 text-lg text-ink-soft">{intro}</p>}
    </header>
  );
}
