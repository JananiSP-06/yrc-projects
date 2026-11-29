import { GuideStep } from './Guides';

/** Cartoon scenes for "Safe or Unsafe?" (viewBox 240x180). Gentle on purpose: nobody is shown hurt. */
const INK = '#344054';
const S = { stroke: INK, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' };
const SKIN = '#F2C9A0';

const Person = ({ x, y, s = 1, shirt = '#F49B75', hair = '#5B3A29', arm }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-8" y="2" width="6" height="16" rx="3" fill="#69B7D8" {...S} strokeWidth="2.5" />
    <rect x="2" y="2" width="6" height="16" rx="3" fill="#69B7D8" {...S} strokeWidth="2.5" />
    {arm}
    <rect x="-11" y="-20" width="22" height="26" rx="9" fill={shirt} {...S} strokeWidth="2.5" />
    <circle cx="0" cy="-30" r="12" fill={SKIN} {...S} strokeWidth="2.5" />
    <path d="M-12-32q1-12 12-12t12 12q-8-6-24 0z" fill={hair} {...S} strokeWidth="2" />
    <circle cx="-4" cy="-29" r="1.6" fill={INK} />
    <circle cx="4" cy="-29" r="1.6" fill={INK} />
  </g>
);
const Cloud = ({ x, y, s = 1, fill = '#fff' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M10 40c-8 0-10-12-2-15 0-12 16-16 22-7 5-9 24-6 24 7 9 0 11 15 0 15z" fill={fill} {...S} />
  </g>
);
const Ground = ({ y = 150, fill = '#A8D68D' }) => <rect y={y} width="240" height={180 - y} fill={fill} {...S} />;
const Flame = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0C-16 0-16-16-5-28-5-18 1-19 0-34 14-24 18 0 0 0z" fill="#F49B75" {...S} />
    <path d="M0 0C-7 0-7-8-1-14 0-9 5-7 4-1z" fill="#FFD66B" {...S} strokeWidth="2.2" />
  </g>
);
const Wave = ({ y, fill = '#69B7D8', n = 8 }) => (
  <path d={`M0 ${y}${Array.from({ length: n }).map((_, i) => `q${15} -10 ${30} 0`).join('')}V180H0z`} fill={fill} {...S} />
);

const SCENES = {
  'tree-lightning': () => (
    <>
      <rect width="240" height="180" fill="#E3E8F4" />
      <Cloud x={50} y={-6} s={2.3} fill="#B8C4DC" />
      <Ground />
      <rect x="143" y="104" width="14" height="48" rx="5" fill="#C9A27A" {...S} />
      <circle cx="150" cy="104" r="34" fill="#86BA68" {...S} />
      <path d="M132 62l-10 24h13l-8 22 22-30h-13l9-16z" fill="#FFD66B" {...S} />
      <Person x={150} y={150} shirt="#FFD66B" s={0.9} />
      <Person x={64} y={150} />
    </>
  ),
  'higher-ground': () => (
    <>
      <rect width="240" height="180" fill="#DDF3FA" />
      <Cloud x={14} y={4} />
      <path d="M90 180V120Q130 50 240 44V180z" fill="#A8D68D" {...S} />
      <Wave y={138} n={4} />
      <path d="M0 156q15-8 30 0t30 0" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
      <g transform="translate(176 46)">
        <rect x="0" y="22" width="40" height="28" rx="3" fill="#FFF7E9" {...S} strokeWidth="2.5" />
        <path d="M-5 25 20 4l25 21z" fill="#E97878" {...S} strokeWidth="2.5" />
      </g>
      <Person x={150} y={104} s={0.9} />
      <path d="M118 112q8-14 22-14" fill="none" stroke="#2D6A2A" strokeWidth="4" strokeLinecap="round" />
      <path d="m136 92 8 6-10 4" fill="none" stroke="#2D6A2A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  'lift-fire': () => (
    <>
      <rect width="240" height="180" fill="#FDE4E4" />
      <rect x="30" y="20" width="180" height="140" rx="8" fill="#FFF7E9" {...S} />
      <rect x="84" y="46" width="72" height="104" rx="6" fill="#B9C0CC" {...S} />
      <path d="M120 46v104" {...S} />
      <path d="m104 34-8 8h16zM136 42l-8-8h16z" fill={INK} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Flame x={176} y={150} s={1.4} />
      <Flame x={198} y={150} s={0.9} />
      <path d="M180 100q-8-14 4-22t-2-16" fill="none" stroke="#B0B7C3" strokeWidth="6" strokeLinecap="round" opacity=".8" />
      <Person x={56} y={150} s={0.95} />
    </>
  ),
  'evacuate-official': () => (
    <>
      <rect width="240" height="180" fill="#E6F4DC" />
      <rect y="140" width="240" height="40" fill="#D9D9D9" {...S} />
      <rect x="30" y="40" width="8" height="100" rx="3" fill="#C9A27A" {...S} />
      <path d="M38 48h26l12-10v36l-12-10H38z" fill="#FFD66B" {...S} />
      <path d="M86 44q8 10 0 20M96 38q14 16 0 32" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Person x={120} y={150} />
      <Person x={150} y={150} shirt="#A8D68D" s={0.85} hair="#2B2B3A" />
      <path d="M176 120h36" stroke="#2D6A2A" strokeWidth="5" strokeLinecap="round" />
      <path d="m204 110 12 10-12 10" fill="none" stroke="#2D6A2A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  'floodwater-walk': () => (
    <>
      <rect width="240" height="180" fill="#DDF3FA" />
      <g transform="translate(150 50)">
        <rect x="0" y="22" width="56" height="40" rx="3" fill="#FFF7E9" {...S} strokeWidth="2.5" />
        <path d="M-6 26 28 0l34 26z" fill="#E97878" {...S} strokeWidth="2.5" />
      </g>
      <Person x={90} y={110} />
      <path d="M0 118q15-8 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0V180H0z" fill="#C7A98A" {...S} />
      <path d="M0 140q15-8 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".6" />
      <path d="M30 164h60m-10-8 10 8-10 8" fill="none" stroke="#7A5A08" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  'boiled-water': () => (
    <>
      <rect width="240" height="180" fill="#FFF1C7" />
      <Ground y={146} fill="#E2B77F" />
      <rect x="40" y="86" width="90" height="60" rx="10" fill="#B9C0CC" {...S} />
      <rect x="30" y="76" width="110" height="14" rx="6" fill="#fff" {...S} />
      <path d="M70 70q-6-10 0-18t0-16M90 70q-6-10 0-18t0-16M110 70q-6-10 0-18t0-16" fill="none" stroke="#B0B7C3" strokeWidth="4" strokeLinecap="round" />
      <path d="M36 128h-14M134 128h14" {...S} />
      <path d="M170 86h40l-6 60h-28z" fill="#DDF3FA" {...S} />
      <path d="M173 108h34l-3 38h-28z" fill="#69B7D8" />
      <circle cx="186" cy="124" r="3" fill="#fff" /><circle cx="198" cy="134" r="2.5" fill="#fff" />
    </>
  ),
  'car-child-heat': () => (
    <>
      <rect width="240" height="180" fill="#FFF1C7" />
      <g stroke={INK} strokeWidth="3" strokeLinecap="round">
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i * Math.PI) / 5;
          return <line key={i} x1={196 + Math.cos(a) * 28} y1={40 + Math.sin(a) * 28} x2={196 + Math.cos(a) * 40} y2={40 + Math.sin(a) * 40} />;
        })}
      </g>
      <circle cx="196" cy="40" r="22" fill="#FFD66B" {...S} />
      <Ground y={146} fill="#D9D9D9" />
      <path d="M22 130V108q0-10 10-14l22-28q6-8 16-8h60q10 0 16 8l18 26q12 4 12 16v22z" fill="#69B7D8" {...S} />
      <path d="M62 96l16-22h30v22z" fill="#DDF3FA" {...S} strokeWidth="2.5" />
      <path d="M114 96V74h22l14 22z" fill="#DDF3FA" {...S} strokeWidth="2.5" />
      <circle cx="104" cy="84" r="9" fill={SKIN} {...S} strokeWidth="2.5" />
      <circle cx="101" cy="83" r="1.4" fill={INK} /><circle cx="107" cy="83" r="1.4" fill={INK} />
      <circle cx="58" cy="132" r="14" fill="#B9C0CC" {...S} /><circle cx="156" cy="132" r="14" fill="#B9C0CC" {...S} />
      <path d="M78 52q4-8 0-14M96 52q4-8 0-14M114 52q4-8 0-14" fill="none" stroke="#F49B75" strokeWidth="3.5" strokeLinecap="round" />
    </>
  ),
  'eye-calm-outside': () => (
    <>
      <rect width="240" height="180" fill="#CDEAF5" />
      <circle cx="160" cy="48" r="34" fill="#fff" {...S} />
      <path d="M160 14a34 34 0 1 1-34 34a24 24 0 1 1 24 24a14 14 0 1 1 14-14a6 6 0 1 1-6 6" fill="none" stroke="#1F6F8F" strokeWidth="4" strokeLinecap="round" />
      <Ground />
      <rect x="22" y="84" width="76" height="66" rx="4" fill="#FFF7E9" {...S} />
      <path d="M14 88 60 52l46 36z" fill="#E97878" {...S} />
      <rect x="62" y="104" width="26" height="46" rx="3" fill="#FFD66B" {...S} />
      <path d="M62 104 48 112v38l14-4z" fill="#E2B77F" {...S} strokeWidth="2.5" />
      <Person x={124} y={150} />
      <path d="M150 128h26m-8-8 8 8-8 8" fill="none" stroke="#9A4320" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  'beach-watch': () => (
    <>
      <rect width="240" height="180" fill="#C5E6F3" />
      <circle cx="198" cy="28" r="14" fill="#FFD66B" {...S} />
      <path d="M0 74Q40 40 80 62Q110 40 140 66T240 56V84H0z" fill="#69B7D8" {...S} />
      <path d="M0 84H240V180H0z" fill="#F6E9CF" {...S} />
      <path d="M0 98q30-8 60 0t60 0 60 0 60 0" fill="none" stroke="#69B7D8" strokeWidth="4" strokeLinecap="round" opacity=".7" />
      <Person x={110} y={158} />
      <path d="M110 118v-22m-8 8 8-8 8 8" fill="none" stroke="#9A4320" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="42" cy="146" rx="10" ry="5" fill="#fff" {...S} strokeWidth="2.5" />
    </>
  ),
  'crawl-smoke': () => (
    <>
      <rect width="240" height="180" fill="#FFF7E9" />
      <path d="M0 0H240V84Q210 100 180 84T120 84T60 84T0 84z" fill="#B0B7C3" {...S} opacity=".9" />
      <Cloud x={150} y={36} s={1.1} fill="#CFD4DC" />
      <rect y="150" width="240" height="30" fill="#E2B77F" {...S} />
      <ellipse cx="108" cy="136" rx="34" ry="12" fill="#A8D68D" {...S} />
      <path d="M84 142v12M130 142v12" {...S} strokeWidth="8" /><path d="M84 142v12M130 142v12" stroke="#69B7D8" strokeWidth="4" strokeLinecap="round" />
      <circle cx="70" cy="122" r="13" fill={SKIN} {...S} />
      <path d="M57 120q1-14 13-14t13 12q-10-6-26 2z" fill="#5B3A29" {...S} strokeWidth="2.5" />
      <path d="M62 128q8 8 18 2" fill="#fff" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <rect x="196" y="100" width="22" height="50" rx="3" fill="#FFD66B" {...S} />
    </>
  ),
  'fallen-wire': () => (
    <>
      <rect width="240" height="180" fill="#E3E8F4" />
      <Ground />
      <g transform="rotate(-8 60 150)">
        <rect x="54" y="20" width="12" height="132" rx="4" fill="#C9A27A" {...S} />
        <path d="M30 40h60" {...S} strokeWidth="4" />
      </g>
      <path d="M34 42Q50 120 92 150Q130 160 150 156" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="m150 146 6-10 4 8 8-6-4 12 8 2-12 6z" fill="#FFD66B" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Person x={206} y={154} s={0.9} shirt="#A8D68D" />
      <rect x="182" y="124" width="9" height="15" rx="2" fill="#fff" {...S} strokeWidth="2.2" />
    </>
  ),
};

export default function SituationArt({ id, className = '', label }) {
  if (id === 'dch-table') {
    return <GuideStep set="dch" step="hold" className={className} />;
  }
  const Scene = SCENES[id];
  if (!Scene) return null;
  return (
    <svg viewBox="0 0 240 180" className={className} role="img" aria-label={label || `Cartoon scene: ${id.replace(/-/g, ' ')}`}>
      <Scene />
    </svg>
  );
}
