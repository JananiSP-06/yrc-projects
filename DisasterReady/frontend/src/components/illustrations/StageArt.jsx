const INK = '#344054';
const S = { stroke: INK, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' };

/** Before / During / After illustrations (viewBox 160x120). */
const STAGES = {
  before: () => (
    <>
      <rect x="22" y="14" width="64" height="86" rx="8" fill="#fff" {...S} />
      <rect x="40" y="8" width="28" height="12" rx="5" fill="#FFD66B" {...S} />
      {[34, 54, 74].map((y) => (
        <g key={y}>
          <rect x="32" y={y} width="12" height="12" rx="3" fill="#E6F4DC" {...S} strokeWidth="2.5" />
          <path d={`M35 ${y + 6}l3 3 5-7`} fill="none" stroke="#2D6A2A" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M52 ${y + 6}h24`} stroke="#B9C0CC" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <g transform="translate(110 70)">
        <rect x="-22" y="-44" width="44" height="52" rx="16" fill="#E97878" {...S} />
        <circle cx="0" cy="-26" r="9" fill="#fff" {...S} strokeWidth="2.5" />
        <path d="M0-30v8M-4-26h8" stroke="#E97878" strokeWidth="3" strokeLinecap="round" />
        <rect x="-14" y="-8" width="28" height="12" rx="6" fill="#F49B75" {...S} strokeWidth="2.5" />
      </g>
    </>
  ),
  during: () => (
    <>
      <rect x="18" y="62" width="104" height="10" rx="5" fill="#E2B77F" {...S} />
      <rect x="28" y="72" width="8" height="38" rx="3" fill="#E2B77F" {...S} strokeWidth="2.5" />
      <rect x="104" y="72" width="8" height="38" rx="3" fill="#E2B77F" {...S} strokeWidth="2.5" />
      <ellipse cx="70" cy="108" rx="24" ry="9" fill="#F49B75" {...S} />
      <circle cx="56" cy="94" r="14" fill="#F2C9A0" {...S} />
      <path d="M42 92q2-14 14-14t14 8q-12-6-28 6z" fill="#5B3A29" {...S} strokeWidth="2.5" />
      <circle cx="52" cy="95" r="2" fill={INK} />
      <path d="M52 101q4 3 8 0" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M62 84q16-8 24 6" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <path d="M62 84q16-8 24 6" fill="none" stroke="#F49B75" strokeWidth="4" strokeLinecap="round" />
      {[[132, 40], [140, 56]].map(([x, y]) => <path key={y} d={`M${x} ${y}l8-5-8-5 8-5`} fill="none" stroke="#F49B75" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />)}
      {[[14, 34], [8, 50]].map(([x, y]) => <path key={y} d={`M${x} ${y}l-6-5 6-5-6-5`} fill="none" stroke="#F49B75" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />)}
    </>
  ),
  after: () => (
    <>
      <circle cx="124" cy="30" r="16" fill="#FFD66B" {...S} />
      <rect y="94" width="160" height="26" fill="#A8D68D" {...S} />
      <rect x="24" y="52" width="64" height="44" rx="5" fill="#FFF7E9" {...S} />
      <path d="M16 56 56 22l40 34z" fill="#E97878" {...S} />
      <rect x="48" y="68" width="16" height="28" rx="3" fill="#FFD66B" {...S} />
      <g transform="translate(118 84)">
        <rect x="-18" y="-24" width="36" height="28" rx="6" fill="#fff" {...S} />
        <path d="M0-19v18M-9-10h18" stroke="#E97878" strokeWidth="5" strokeLinecap="round" />
        <path d="M-18-24h36" stroke={INK} strokeWidth="3" />
        <path d="M-8-24v-6h16v6" fill="none" {...S} strokeWidth="2.5" />
      </g>
    </>
  ),
};

export default function StageArt({ stage, className = '' }) {
  const Art = STAGES[stage];
  const labels = {
    before: 'Cartoon checklist and emergency backpack',
    during: 'Cartoon child sheltering under a sturdy table',
    after: 'Cartoon house with a sunny sky and a first-aid box',
  };
  return Art ? (
    <svg viewBox="0 0 160 120" className={className} role="img" aria-label={labels[stage]}>
      <Art />
    </svg>
  ) : null;
}
