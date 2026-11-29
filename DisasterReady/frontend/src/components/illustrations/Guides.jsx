const INK = '#344054';
const S = { stroke: INK, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' };
const SKIN = '#F2C9A0';

const Head = ({ x, y, r = 13 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={SKIN} {...S} />
    <path d={`M${x - r} ${y - 2}q1-${r + 2} ${r}-${r + 1}t${r} ${r - 1}q-${r / 2}-${r / 2}-${2 * r} 2z`} fill="#5B3A29" {...S} strokeWidth="2.5" />
    <circle cx={x - 4} cy={y + 2} r="1.8" fill={INK} />
    <circle cx={x + 4} cy={y + 2} r="1.8" fill={INK} />
  </g>
);
const Table = ({ x = 20, w = 120 }) => (
  <g>
    <rect x={x} y="40" width={w} height="9" rx="4" fill="#E2B77F" {...S} />
    <rect x={x + 8} y="49" width="8" height="52" rx="3" fill="#E2B77F" {...S} strokeWidth="2.5" />
    <rect x={x + w - 16} y="49" width="8" height="52" rx="3" fill="#E2B77F" {...S} strokeWidth="2.5" />
  </g>
);
const Shake = () => (
  <g fill="none" stroke="#F49B75" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 56l-6-4 6-4-6-4" /><path d="M150 56l6-4-6-4 6-4" />
  </g>
);
const Floor = () => <path d="M0 104H160" {...S} strokeWidth="3.5" />;

const DCH = {
  drop: () => (
    <>
      <Floor />
      <ellipse cx="82" cy="78" rx="30" ry="12" fill="#F49B75" {...S} />
      <path d="M60 80v22M104 80v22" {...S} strokeWidth="9" /><path d="M60 80v22M104 80v22" stroke="#69B7D8" strokeWidth="4" strokeLinecap="round" />
      <Head x={50} y={68} />
      <Shake />
    </>
  ),
  cover: () => (
    <>
      <Table />
      <Floor />
      <ellipse cx="82" cy="84" rx="26" ry="10" fill="#F49B75" {...S} />
      <path d="M66 86v16M98 86v16" {...S} strokeWidth="9" /><path d="M66 86v16M98 86v16" stroke="#69B7D8" strokeWidth="4" strokeLinecap="round" />
      <Head x={58} y={76} />
      <path d="M62 84q-6-14 4-18" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" /><path d="M62 84q-6-14 4-18" fill="none" stroke={SKIN} strokeWidth="4" strokeLinecap="round" />
      <Shake />
    </>
  ),
  hold: () => (
    <>
      <Table />
      <Floor />
      <ellipse cx="82" cy="84" rx="26" ry="10" fill="#F49B75" {...S} />
      <path d="M66 86v16M98 86v16" {...S} strokeWidth="9" /><path d="M66 86v16M98 86v16" stroke="#69B7D8" strokeWidth="4" strokeLinecap="round" />
      <Head x={58} y={76} />
      <path d="M96 80 118 66" stroke={INK} strokeWidth="9" strokeLinecap="round" /><path d="M96 80 118 66" stroke={SKIN} strokeWidth="4" strokeLinecap="round" />
      <circle cx="120" cy="68" r="5" fill={SKIN} {...S} strokeWidth="2.5" />
      <Shake />
    </>
  ),
};

const SDR = {
  stop: () => (
    <>
      <Floor />
      <rect x="64" y="52" width="32" height="34" rx="12" fill="#A8D68D" {...S} />
      <path d="M72 86v16M88 86v16" {...S} strokeWidth="9" /><path d="M72 86v16M88 86v16" stroke="#69B7D8" strokeWidth="4" strokeLinecap="round" />
      <Head x={80} y={36} />
      <path d="M68 62q12 10 24 0" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" /><path d="M68 62q12 10 24 0" fill="none" stroke="#A8D68D" strokeWidth="4" strokeLinecap="round" />
      <path d="M120 70c-10 0-10-10-3-17 0 7 6 7 5-3 9 7 11 20-2 20z" fill="#F49B75" {...S} strokeWidth="2.5" />
    </>
  ),
  drop: () => (
    <>
      <Floor />
      <ellipse cx="80" cy="86" rx="22" ry="12" fill="#A8D68D" {...S} />
      <path d="M64 92v10M96 92v10" {...S} strokeWidth="9" /><path d="M64 92v10M96 92v10" stroke="#69B7D8" strokeWidth="4" strokeLinecap="round" />
      <Head x={80} y={62} />
      <path d="M70 66q10 8 20 0" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" /><path d="M70 66q10 8 20 0" fill="none" stroke={SKIN} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  roll: () => (
    <>
      <Floor />
      <ellipse cx="80" cy="92" rx="40" ry="10" fill="#A8D68D" {...S} />
      <Head x={36} y={86} r={12} />
      <path d="M110 96h22" {...S} strokeWidth="9" /><path d="M110 96h22" stroke="#69B7D8" strokeWidth="4" strokeLinecap="round" />
      <path d="M60 60q30-20 56 2" fill="none" stroke="#E97878" strokeWidth="4" strokeLinecap="round" />
      <path d="m112 52 6 10-12 1" fill="none" stroke="#E97878" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

const SETS = {
  dch: { art: DCH, keys: ['drop', 'cover', 'hold'], alt: { drop: 'Cartoon child dropping onto hands and knees', cover: 'Cartoon child under a sturdy table covering their head', hold: 'Cartoon child holding the table leg during shaking' } },
  sdr: { art: SDR, keys: ['stop', 'drop', 'roll'], alt: { stop: 'Cartoon child stopping and covering their chest', drop: 'Cartoon child dropping to the ground and covering their face', roll: 'Cartoon child rolling on the ground' } },
};

export function GuideStep({ set, step, className = '' }) {
  const Art = SETS[set].art[step];
  return (
    <svg viewBox="0 0 160 120" className={className} role="img" aria-label={SETS[set].alt[step]}>
      <rect width="160" height="120" rx="10" fill="#FFF7E9" />
      <Art />
    </svg>
  );
}
export const GUIDE_KEYS = (set) => SETS[set].keys;
