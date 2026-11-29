/**
 * Illustrated maps for the Emergency Escape Challenge (viewBox 400x280).
 * Every place is made up. Route geometry is here; the route descriptions are in data/escape.js.
 */
const INK = '#344054';
const S = { stroke: INK, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' };
const T = { fontFamily: 'Nunito, system-ui, sans-serif', fill: INK, fontWeight: 700 };

const Flame = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0C-16 0-16-16-5-28-5-18 1-19 0-34 14-24 18 0 0 0z" fill="#F49B75" {...S} />
    <path d="M0 0C-7 0-7-8-1-14 0-9 5-7 4-1z" fill="#FFD66B" {...S} strokeWidth="2.2" />
  </g>
);
const You = ({ x, y }) => (
  <g>
    <circle cx={x} cy={y} r="13" fill="#FFD66B" {...S} />
    <text x={x} y={y + 4} textAnchor="middle" fontSize="10" {...T}>YOU</text>
  </g>
);
const House = ({ x, y, s = 1, roof = '#E97878' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="0" y="12" width="30" height="20" rx="2" fill="#FFF7E9" {...S} strokeWidth="2.5" />
    <path d="M-4 15 15 0l19 15z" fill={roof} {...S} strokeWidth="2.5" />
  </g>
);
const Waves = ({ y, w = 400, n = 14 }) => (
  <path d={`M0 ${y}${Array.from({ length: n }).map(() => `q${w / n / 2} -9 ${w / n} 0`).join('')}`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".75" />
);

/** Each map: drawing + the three route lines + where the route letter badge sits. */
export const MAPS = {
  'school-fire': {
    label: 'Map of a made-up school. A fire is in the science lab. Your classroom is at the bottom left of the building and the Assembly Ground is outside the west exit.',
    draw: () => (
      <>
        <rect width="400" height="280" fill="#EAF6EA" />
        <rect x="10" y="60" width="100" height="170" rx="14" fill="#A8D68D" {...S} />
        <text x="60" y="98" textAnchor="middle" fontSize="12" {...T}>Assembly</text>
        <text x="60" y="112" textAnchor="middle" fontSize="12" {...T}>Ground</text>
        <rect x="130" y="30" width="260" height="220" rx="6" fill="#FFF7E9" {...S} />
        <rect x="131" y="120" width="258" height="30" fill="#F6E9CF" />
        <path d="M130 120H390M130 150H390M255 30v90M230 150v100M320 150v100M180 150" fill="none" stroke={INK} strokeWidth="2.5" opacity=".55" />
        <text x="192" y="78" textAnchor="middle" fontSize="12" {...T}>Library</text>
        <text x="322" y="78" textAnchor="middle" fontSize="12" {...T}>Office</text>
        <text x="180" y="236" textAnchor="middle" fontSize="11" {...T}>Classroom</text>
        <rect x="231" y="151" width="88" height="98" fill="#FDE4E4" />
        <text x="275" y="236" textAnchor="middle" fontSize="11" {...T}>Science lab</text>
        <Flame x={265} y={216} s={1.2} /><Flame x={292} y={222} s={0.8} />
        <rect x="321" y="151" width="68" height="98" fill="#E3E8F4" />
        <text x="355" y="236" textAnchor="middle" fontSize="11" {...T}>Lift</text>
        <circle cx="262" cy="136" r="9" fill="#B0B7C3" opacity=".85" /><circle cx="285" cy="130" r="11" fill="#B0B7C3" opacity=".85" /><circle cx="306" cy="136" r="8" fill="#B0B7C3" opacity=".85" />
        <rect x="126" y="123" width="8" height="24" rx="2" fill="#A8D68D" {...S} strokeWidth="2.5" />
        <rect x="386" y="123" width="8" height="24" rx="2" fill="#B9C0CC" {...S} strokeWidth="2.5" />
        <text x="372" y="115" textAnchor="middle" fontSize="10" {...T}>East exit</text>
        <text x="146" y="115" textAnchor="middle" fontSize="10" {...T}>West exit</text>
        <You x={180} y={206} />
      </>
    ),
    routes: {
      A: { d: 'M176 196V142H62', badge: [62, 142] },
      B: { d: 'M186 196V128H380', badge: [380, 128] },
      C: { d: 'M180 196V160H355V205', badge: [355, 205] },
    },
  },
  'village-flood': {
    label: 'Map of a made-up village. A river is rising across the middle. Temple Hill with the relief camp is at the top right. The low bridge crosses the river to a market at the bottom.',
    draw: () => (
      <>
        <rect width="400" height="280" fill="#E6F4DC" />
        <path d="M230 130Q290 20 400 28V130z" fill="#86BA68" {...S} />
        <g transform="translate(330 40)">
          <rect x="0" y="14" width="26" height="18" rx="2" fill="#FFF7E9" {...S} strokeWidth="2.5" />
          <path d="M-4 17 13 0l17 17z" fill="#FFD66B" {...S} strokeWidth="2.5" />
        </g>
        <text x="322" y="92" textAnchor="middle" fontSize="11" {...T}>Relief camp</text>
        <text x="322" y="105" textAnchor="middle" fontSize="11" {...T}>(Temple Hill)</text>
        <House x={24} y={30} /><House x={64} y={22} roof="#F49B75" /><House x={104} y={34} />
        <text x="70" y="82" textAnchor="middle" fontSize="12" {...T}>Rainpur village</text>
        <path d="M0 140q50-12 100 0t100 0 100 0 100 0V196q-50 12-100 0t-100 0-100 0-100 0z" fill="#69B7D8" {...S} />
        <rect x="165" y="130" width="70" height="72" rx="4" fill="#C9A27A" {...S} strokeWidth="2.5" opacity=".95" />
        <Waves y={166} w={400} n={14} />
        <text x="320" y="172" textAnchor="middle" fontSize="12" {...T}>River (rising)</text>
        <text x="282" y="216" textAnchor="middle" fontSize="11" {...T}>Low bridge</text>
        <House x={170} y={236} roof="#B9C0CC" /><House x={210} y={240} roof="#B9C0CC" />
        <text x="60" y="262" fontSize="11" {...T}>Market</text>
        <You x={70} y={118} />
      </>
    ),
    routes: {
      A: { d: 'M82 122H190V232', badge: [190, 232] },
      B: { d: 'M82 126H300', badge: [300, 126] },
      C: { d: 'M80 110Q160 62 240 82Q290 84 336 62', badge: [336, 62] },
    },
  },
  'bay-tsunami': {
    label: 'Map of a made-up seaside town. The sea is at the bottom and has pulled back. You are at a beach cafe. Green Hill with a shelter is inland at the top right. The harbour is along the beach to the east.',
    draw: () => (
      <>
        <rect width="400" height="280" fill="#EAF6EA" />
        <path d="M0 196H400V280H0z" fill="#69B7D8" {...S} />
        <Waves y={236} w={400} n={14} />
        <text x="200" y="262" textAnchor="middle" fontSize="12" {...T}>Sea (pulled back)</text>
        <path d="M0 176Q100 168 200 178T400 174V196H0z" fill="#F6E9CF" {...S} />
        <path d="M250 110Q290 -10 400 12V110z" fill="#86BA68" {...S} />
        <g transform="translate(330 26)">
          <rect x="0" y="12" width="34" height="22" rx="2" fill="#FFF7E9" {...S} strokeWidth="2.5" />
          <path d="M-4 15 17 0l21 15z" fill="#A8D68D" {...S} strokeWidth="2.5" />
        </g>
        <text x="356" y="100" textAnchor="middle" fontSize="11" {...T}>Green Hill</text>
        <text x="356" y="113" textAnchor="middle" fontSize="11" {...T}>(shelter)</text>
        <House x={40} y={100} /><House x={84} y={116} roof="#F49B75" /><House x={170} y={96} />
        <text x="130" y="86" textAnchor="middle" fontSize="12" {...T}>Seabreeze town</text>
        <rect x="330" y="176" width="60" height="16" rx="4" fill="#C9A27A" {...S} strokeWidth="2.5" />
        <text x="360" y="212" textAnchor="middle" fontSize="11" {...T}>Harbour</text>
        <You x={120} y={172} />
      </>
    ),
    routes: {
      A: { d: 'M134 176H326', badge: [326, 176] },
      B: { d: 'M118 160L146 124Q200 100 268 86L330 60', badge: [330, 60] },
      C: { d: 'M110 184L100 226', badge: [100, 226] },
    },
  },
};

const ROUTE_COLOR = { A: '#4A9BBE', B: '#DB7C55', C: '#8E7CC3' };

/** state: null while choosing; after choosing, { picked: 'B', safeId: 'C' } shows the verdict. */
export default function EscapeMap({ id, picked = null, safeId = null, hovered = null }) {
  const m = MAPS[id];
  if (!m) return null;
  const revealed = picked !== null;
  return (
    <svg viewBox="0 0 400 280" className="w-full rounded-3xl border-2 border-ink/15" role="img" aria-label={m.label}>
      <m.draw />
      {Object.entries(m.routes).map(([rid, r]) => {
        let color = ROUTE_COLOR[rid];
        let opacity = hovered && hovered !== rid ? 0.35 : 0.95;
        let dash = '9 7';
        if (revealed) {
          if (rid === safeId) { color = '#2D6A2A'; opacity = 1; dash = undefined; }
          else if (rid === picked) { color = '#B03636'; opacity = 1; dash = undefined; }
          else opacity = 0.3;
        }
        return (
          <g key={rid} opacity={opacity}>
            <path d={r.d} fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
            <path d={r.d} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} />
            <circle cx={r.badge[0]} cy={r.badge[1]} r="12" fill="#fff" stroke={color} strokeWidth="3.5" />
            <text x={r.badge[0]} y={r.badge[1] + 5} textAnchor="middle" fontSize="14" {...T}>{rid}</text>
          </g>
        );
      })}
    </svg>
  );
}
