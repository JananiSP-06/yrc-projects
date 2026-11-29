/** Accessible animated progress bar. */
export default function ProgressBar({ value, max = 100, label, tone = 'bg-leaf' }) {
  const pct = Math.round((value / max) * 100);
  return (
    <div role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-label={label} className="h-4 w-full overflow-hidden rounded-full border-2 border-ink/20 bg-white">
      <div className={`h-full rounded-full ${tone} transition-all duration-500`} style={{ width: `${pct}%` }} />
    </div>
  );
}
