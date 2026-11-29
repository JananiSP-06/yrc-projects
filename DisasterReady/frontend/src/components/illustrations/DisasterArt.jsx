/**
 * Flat-vector cartoon scenes, one per disaster (viewBox 240x180).
 * Hand-drawn as inline SVG so the whole set shares one style, loads instantly and needs no licensing.
 * Keyed by disaster slug. Every scene is gentle on purpose: no people in danger, no damage close-ups.
 */
const INK = '#344054';
const S = { stroke: INK, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' };

const Cloud = ({ x = 0, y = 0, s = 1, fill = '#fff' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M10 40c-8 0-10-12-2-15 0-12 16-16 22-7 5-9 24-6 24 7 9 0 11 15 0 15z" fill={fill} {...S} />
  </g>
);

const Face = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx="-6" cy="0" r="2.2" fill={INK} />
    <circle cx="6" cy="0" r="2.2" fill={INK} />
    <path d="M-5 5q5 5 10 0" fill="none" {...S} strokeWidth="2.2" />
    <circle cx="-11" cy="5" r="2.5" fill="#F49B75" opacity=".6" />
    <circle cx="11" cy="5" r="2.5" fill="#F49B75" opacity=".6" />
  </g>
);

const House = ({ x = 0, y = 0, s = 1, roof = '#E97878', body = '#FFF7E9' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="0" y="22" width="64" height="44" rx="4" fill={body} {...S} />
    <path d="M-6 26 32 0l38 26z" fill={roof} {...S} />
    <rect x="25" y="40" width="14" height="26" rx="3" fill="#FFD66B" {...S} />
    <rect x="6" y="34" width="12" height="12" rx="2" fill="#DDF3FA" {...S} strokeWidth="2.5" />
    <rect x="46" y="34" width="12" height="12" rx="2" fill="#DDF3FA" {...S} strokeWidth="2.5" />
  </g>
);

const Tree = ({ x, y, s = 1, crown = '#A8D68D' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-4" y="0" width="8" height="22" rx="3" fill="#C9A27A" {...S} strokeWidth="2.5" />
    <circle cx="0" cy="-8" r="16" fill={crown} {...S} />
  </g>
);

const SCENES = {
  floods: () => (
    <>
      <rect width="240" height="180" fill="#DDF3FA" />
      <Cloud x={20} y={6} s={1.1} fill="#fff" />
      {[[40, 56], [60, 62], [80, 54], [100, 60]].map(([x, y]) => (
        <path key={x} d={`M${x} ${y}q-3 6 0 9q3-3 0-9z`} fill="#69B7D8" stroke={INK} strokeWidth="1.8" />
      ))}
      <House x={110} y={60} s={1.15} />
      <path d="M0 118q15-10 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0V180H0z" fill="#69B7D8" {...S} />
      <path d="M0 140q15-8 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
    </>
  ),
  earthquakes: () => (
    <>
      <rect width="240" height="180" fill="#F6E9CF" />
      <circle cx="200" cy="34" r="16" fill="#FFD66B" {...S} />
      <rect y="130" width="240" height="50" fill="#A8D68D" {...S} />
      <path d="M96 130 108 146 98 158 112 180" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="rotate(-6 120 130)"><House x={86} y={66} s={1.05} /></g>
      {[[40, 90], [48, 110]].map(([x, y]) => <path key={y} d={`M${x} ${y}l8-5-8-5 8-5`} fill="none" stroke="#F49B75" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />)}
      {[[196, 90], [188, 110]].map(([x, y]) => <path key={y} d={`M${x} ${y}l-8-5 8-5-8-5`} fill="none" stroke="#F49B75" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />)}
    </>
  ),
  cyclones: () => (
    <>
      <rect width="240" height="180" fill="#CDEAF5" />
      <circle cx="120" cy="64" r="44" fill="#fff" {...S} />
      <path d="M120 64m0-34a34 34 0 1 1-34 34a24 24 0 1 1 24 24a14 14 0 1 1 14-14a6 6 0 1 1-6 6" fill="none" stroke="#1F6F8F" strokeWidth="4" strokeLinecap="round" />
      <path d="M0 140q15-10 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0V180H0z" fill="#69B7D8" {...S} />
      <g transform="translate(180 138)">
        <path d="M0 0q2-22 14-36" fill="none" stroke="#C9A27A" strokeWidth="7" strokeLinecap="round" />
        <path d="M14-36q-18-8-26 4M14-36q-4-18 14-18M14-36q18-6 24 8M14-36q16 8 10 22" fill="none" stroke="#2D6A2A" strokeWidth="5" strokeLinecap="round" />
      </g>
      {[[28, 112], [52, 124]].map(([x, y]) => <path key={x} d={`M${x} ${y}h24`} stroke="#fff" strokeWidth="4" strokeLinecap="round" />)}
    </>
  ),
  landslides: () => (
    <>
      <rect width="240" height="180" fill="#E6F4DC" />
      <Cloud x={150} y={6} s={0.9} />
      <path d="M0 180V90Q60 20 130 60T240 120V180z" fill="#A8D68D" {...S} />
      <path d="M92 52Q110 80 100 110T140 180H80Q70 120 72 70z" fill="#C9A27A" {...S} />
      <circle cx="108" cy="104" r="9" fill="#A07C55" {...S} />
      <circle cx="124" cy="138" r="12" fill="#A07C55" {...S} />
      <circle cx="96" cy="150" r="7" fill="#A07C55" {...S} />
      <Tree x={40} y={86} s={0.9} />
      <Tree x={196} y={110} s={0.9} />
    </>
  ),
  heatwaves: () => (
    <>
      <rect width="240" height="180" fill="#FFF1C7" />
      <g stroke={INK} strokeWidth="3" strokeLinecap="round">
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * Math.PI) / 6;
          return <line key={i} x1={100 + Math.cos(a) * 46} y1={86 + Math.sin(a) * 46} x2={100 + Math.cos(a) * 60} y2={86 + Math.sin(a) * 60} />;
        })}
      </g>
      <circle cx="100" cy="86" r="40" fill="#FFD66B" {...S} />
      <Face x={100} y={86} s={1.4} />
      <path d="M128 52q4 8 0 12q-4-4 0-12z" fill="#69B7D8" stroke={INK} strokeWidth="2" />
      <rect x="182" y="30" width="18" height="100" rx="9" fill="#fff" {...S} />
      <circle cx="191" cy="136" r="16" fill="#E97878" {...S} />
      <rect x="187" y="62" width="8" height="70" rx="4" fill="#E97878" />
      {[44, 62, 80].map((y) => <line key={y} x1="206" y1={y} x2="216" y2={y} {...S} strokeWidth="2.5" />)}
    </>
  ),
  'thunderstorms-lightning': () => (
    <>
      <rect width="240" height="180" fill="#E3E8F4" />
      <Cloud x={50} y={4} s={2.2} fill="#B8C4DC" />
      <Face x={118} y={58} s={1.1} />
      <path d="M126 82 108 116h16l-8 34 30-44h-17l11-24z" fill="#FFD66B" {...S} />
      {[[40, 110], [64, 122], [176, 106], [198, 124]].map(([x, y]) => (
        <path key={x} d={`M${x} ${y}q-3 6 0 9q3-3 0-9z`} fill="#69B7D8" stroke={INK} strokeWidth="1.8" />
      ))}
      <rect y="156" width="240" height="24" fill="#A8D68D" {...S} />
      <House x={170} y={118} s={0.55} />
    </>
  ),
  'forest-fires': () => (
    <>
      <rect width="240" height="180" fill="#FDE6DB" />
      <circle cx="46" cy="40" r="22" fill="#D9D9D9" {...S} opacity=".9" />
      <circle cx="80" cy="30" r="16" fill="#E6E6E6" {...S} opacity=".9" />
      <rect y="150" width="240" height="30" fill="#C9A27A" {...S} />
      {[28, 76, 168, 212].map((x, i) => (
        <g key={x} transform={`translate(${x} ${96 + (i % 2) * 8})`}>
          <rect x="-4" y="20" width="8" height="32" fill="#C9A27A" {...S} strokeWidth="2.5" />
          <path d="M0-28 22 8H-22z" fill="#86BA68" {...S} />
          <path d="M0-6 26 28H-26z" fill="#A8D68D" {...S} />
        </g>
      ))}
      {[[122, 150, 1.2], [96, 152, 0.8], [148, 152, 0.9]].map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M0 0C-26 0-26-26-8-44-8-28 2-30 0-52 22-36 28 0 0 0z" fill="#F49B75" {...S} />
          <path d="M0 0C-12 0-12-14-2-24 0-16 8-12 6-2z" fill="#FFD66B" {...S} strokeWidth="2.2" />
        </g>
      ))}
    </>
  ),
  'building-fires': () => (
    <>
      <rect width="240" height="180" fill="#FDE4E4" />
      <rect x="62" y="28" width="116" height="136" rx="6" fill="#fff" {...S} />
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
        <rect key={`${r}${c}`} x={76 + c * 36} y={42 + r * 34} width="22" height="22" rx="3" fill={r === 1 && c === 1 ? '#F49B75' : '#DDF3FA'} {...S} strokeWidth="2.5" />
      )))}
      <rect x="108" y="130" width="24" height="34" rx="3" fill="#FFD66B" {...S} />
      <g transform="translate(120 78)">
        <path d="M0 0C-16 0-16-16-5-28-5-18 1-19 0-34 14-24 18 0 0 0z" fill="#E97878" {...S} />
        <path d="M0 0C-7 0-7-8-1-14 0-9 5-7 4-1z" fill="#FFD66B" {...S} strokeWidth="2.2" />
      </g>
      <path d="M116 38q-10-14 4-22t-2-14" fill="none" stroke="#B0B7C3" strokeWidth="6" strokeLinecap="round" opacity=".8" />
      <rect y="164" width="240" height="16" fill="#A8D68D" {...S} />
    </>
  ),
  droughts: () => (
    <>
      <rect width="240" height="180" fill="#FBE9D0" />
      <circle cx="190" cy="40" r="26" fill="#FFD66B" {...S} />
      <Face x={190} y={40} s={0.9} />
      <path d="M0 120H240V180H0z" fill="#E2B77F" {...S} />
      <path d="M30 120 44 138 34 150 50 180M120 120 108 140 124 156 112 180M190 120 204 140 194 154 208 180" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(72 120)">
        <path d="M0 0q-2-26 4-44" fill="none" stroke="#9A7B4F" strokeWidth="5" strokeLinecap="round" />
        <path d="M4-44q-16 2-20 16M2-30q14-4 18 10" fill="none" stroke="#9A7B4F" strokeWidth="4.5" strokeLinecap="round" />
      </g>
      <path d="M150 62q-14 22 0 34 14-12 0-34z" fill="none" stroke={INK} strokeWidth="3" strokeDasharray="5 5" strokeLinecap="round" />
    </>
  ),
  tsunamis: () => (
    <>
      <rect width="240" height="180" fill="#C5E6F3" />
      <circle cx="196" cy="34" r="16" fill="#FFD66B" {...S} />
      <path d="M150 180V104Q180 90 240 100V180z" fill="#A8D68D" {...S} />
      <House x={178} y={64} s={0.6} />
      <path d="M0 180V104Q36 20 100 56Q138 78 124 110Q158 100 170 124V180z" fill="#69B7D8" {...S} />
      <path d="M0 150Q40 124 78 150T160 150" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity=".75" />
      {[[74, 62], [92, 54], [108, 64]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill="#fff" {...S} strokeWidth="2.2" />)}
      <path d="M200 150v-22m0 0-8 9m8-9 8 9" fill="none" stroke="#2D6A2A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

export default function DisasterArt({ slug, className = '', title }) {
  const Scene = SCENES[slug];
  if (!Scene) return null;
  return (
    <svg viewBox="0 0 240 180" className={className} role="img" aria-label={title || `Cartoon illustration about ${slug.replace(/-/g, ' ')}`}>
      <Scene />
    </svg>
  );
}
