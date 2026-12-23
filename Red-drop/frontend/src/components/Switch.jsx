export default function Switch({ checked, onChange, children }) {
  return (
    <label className="sw">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="track" /><span>{children}</span>
    </label>
  );
}
