import { GROUPS } from "../constants";

export default function Chips({ value, onChange, label }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {GROUPS.map((g) => (
        <button type="button" key={g} className="chip-b" aria-pressed={g === value} onClick={() => onChange(g)}>{g}</button>
      ))}
    </div>
  );
}
