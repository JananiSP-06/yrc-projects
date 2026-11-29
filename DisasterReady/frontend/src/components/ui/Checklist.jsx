import { RotateCcw } from 'lucide-react';
import useLocalStorage from '../../hooks/useLocalStorage';
import ProgressBar from './ProgressBar';

/** Tick-list that remembers progress on this device (LocalStorage). */
export default function Checklist({ storageKey, items }) {
  const [done, setDone] = useLocalStorage(storageKey, []);
  const valid = done.filter((i) => items.includes(i));
  const toggle = (item) => setDone(valid.includes(item) ? valid.filter((i) => i !== item) : [...valid, item]);

  return (
    <div>
      <div className="mb-4 flex items-center gap-4">
        <div className="flex-1"><ProgressBar value={valid.length} max={items.length} label="Checklist progress" /></div>
        <span className="font-heading font-bold" aria-live="polite">{valid.length} of {items.length}</span>
      </div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {items.map((item) => {
          const on = valid.includes(item);
          return (
            <li key={item}>
              <label className={`flex min-h-[52px] cursor-pointer items-center gap-3 rounded-2xl border-2 p-3 transition ${on ? 'border-leaf-deep bg-leaf-light' : 'border-ink/15 bg-white hover:bg-sun-light'}`}>
                <input type="checkbox" checked={on} onChange={() => toggle(item)} className="h-6 w-6 shrink-0 accent-[#2D6A2A]" />
                <span className={on ? 'font-semibold' : ''}>{item}</span>
              </label>
            </li>
          );
        })}
      </ul>
      <button type="button" onClick={() => setDone([])} className="btn btn-white btn-sm mt-4"><RotateCcw size={16} aria-hidden="true" /> Reset checklist</button>
    </div>
  );
}
