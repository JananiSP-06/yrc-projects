import { AlertTriangle, Lightbulb, ShieldCheck } from 'lucide-react';
import { cn } from '../../utils/cn';

const TONES = {
  danger: { box: 'bg-rose-light border-rose-deep', Icon: AlertTriangle, icon: 'text-rose-deep' },
  tip: { box: 'bg-sun-light border-sun-deep', Icon: Lightbulb, icon: 'text-sun-deep' },
  safe: { box: 'bg-leaf-light border-leaf-deep', Icon: ShieldCheck, icon: 'text-leaf-deep' },
};

export default function Callout({ tone = 'tip', title, children, className }) {
  const t = TONES[tone];
  return (
    <div className={cn('flex gap-3 rounded-3xl border-2 p-4 sm:p-5', t.box, className)} role={tone === 'danger' ? 'note' : undefined}>
      <t.Icon className={cn('mt-0.5 shrink-0', t.icon)} aria-hidden="true" />
      <div>
        {title && <p className="font-heading font-bold">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  );
}
