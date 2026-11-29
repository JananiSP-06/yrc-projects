const INK = '#344054';
const S = { stroke: INK, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' };

/** Small decorative section illustrations (viewBox 80x80). They carry no information, so they are aria-hidden. */
const ICONS = {
  bulb: () => (
    <>
      <path d="M40 8a22 22 0 0 0-12 40v8h24v-8A22 22 0 0 0 40 8z" fill="#FFD66B" {...S} />
      <rect x="30" y="58" width="20" height="8" rx="4" fill="#fff" {...S} />
      <path d="M34 72h12" {...S} />
      <path d="M32 26q6-8 14-2" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
    </>
  ),
  compass: () => (
    <>
      <circle cx="40" cy="40" r="28" fill="#DDF3FA" {...S} />
      <circle cx="40" cy="40" r="3" fill={INK} />
      <path d="M52 28 44 44 28 52l8-16z" fill="#E97878" {...S} strokeWidth="2.5" />
    </>
  ),
  kit: () => (
    <>
      <rect x="10" y="24" width="60" height="42" rx="10" fill="#E97878" {...S} />
      <path d="M28 24v-6a6 6 0 0 1 6-6h12a6 6 0 0 1 6 6v6" fill="none" {...S} />
      <circle cx="40" cy="45" r="12" fill="#fff" {...S} strokeWidth="2.5" />
      <path d="M40 38v14M33 45h14" stroke="#E97878" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  trophy: () => (
    <>
      <path d="M22 12h36v18a18 18 0 0 1-36 0z" fill="#FFD66B" {...S} />
      <path d="M22 18H10q0 14 14 16M58 18h12q0 14-14 16" fill="none" {...S} />
      <path d="M40 48v12" {...S} />
      <rect x="26" y="60" width="28" height="10" rx="4" fill="#69B7D8" {...S} />
      <path d="m40 20 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#fff" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </>
  ),
  calendar: () => (
    <>
      <rect x="10" y="16" width="60" height="54" rx="10" fill="#fff" {...S} />
      <path d="M10 32h60v-6a10 10 0 0 0-10-10H20a10 10 0 0 0-10 10z" fill="#69B7D8" {...S} />
      <path d="M26 10v12M54 10v12" {...S} />
      <path d="m40 38 3.5 7 7.5 1-5.5 5.2 1.4 7.6L40 55l-6.9 3.8 1.4-7.6L29 46l7.500-1z" fill="#FFD66B" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    </>
  ),
  phone: () => (
    <>
      <rect x="22" y="6" width="36" height="68" rx="9" fill="#fff" {...S} />
      <rect x="27" y="14" width="26" height="40" rx="4" fill="#FDE4E4" {...S} strokeWidth="2.5" />
      <text x="40" y="40" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="14" fill="#B03636">112</text>
      <circle cx="40" cy="64" r="4" fill="#A8D68D" {...S} strokeWidth="2.5" />
    </>
  ),
  book: () => (
    <>
      <path d="M40 22q-12-10-30-6v46q18-4 30 6 12-10 30-6V16q-18-4-30 6z" fill="#fff" {...S} />
      <path d="M40 22v46" {...S} />
      <path d="M18 28q8-2 16 1M18 38q8-2 16 1M46 29q8-3 16-1M46 39q8-3 16-1" fill="none" stroke="#69B7D8" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
};

export default function IconArt({ name, className = '' }) {
  const Icon = ICONS[name];
  return Icon ? (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true" focusable="false">
      <Icon />
    </svg>
  ) : null;
}
