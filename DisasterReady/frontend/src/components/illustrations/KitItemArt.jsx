const INK = '#344054';
const S = { stroke: INK, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' };

const ART = {
  water: () => (<><path d="M24 12h16v8l6 6v30a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4V26l6-6z" fill="#DDF3FA" {...S} /><rect x="26" y="6" width="12" height="8" rx="3" fill="#69B7D8" {...S} /><path d="M18 36h28" stroke="#69B7D8" strokeWidth="10" /></>),
  food: () => (<><rect x="10" y="22" width="44" height="32" rx="6" fill="#FFD66B" {...S} /><path d="M10 34h44" {...S} /><circle cx="32" cy="44" r="5" fill="#F49B75" {...S} strokeWidth="2.5" /></>),
  firstaid: () => (<><rect x="8" y="20" width="48" height="36" rx="8" fill="#fff" {...S} /><path d="M24 20v-5a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v5" fill="none" {...S} /><path d="M32 29v18M23 38h18" stroke="#E97878" strokeWidth="6" strokeLinecap="round" /></>),
  medicine: () => (<><rect x="14" y="18" width="36" height="38" rx="8" fill="#fff" {...S} /><rect x="12" y="10" width="40" height="12" rx="5" fill="#69B7D8" {...S} /><path d="M32 30v18M23 39h18" stroke="#A8D68D" strokeWidth="5" strokeLinecap="round" /></>),
  flashlight: () => (<><path d="M22 8h20l-3 14H25z" fill="#FFD66B" {...S} /><rect x="25" y="22" width="14" height="34" rx="5" fill="#69B7D8" {...S} /><path d="M32 8V3M20 12l-4-3M44 12l4-3" {...S} strokeWidth="2.5" /></>),
  batteries: () => (<><rect x="8" y="22" width="22" height="30" rx="5" fill="#A8D68D" {...S} /><rect x="14" y="16" width="10" height="6" rx="2" fill="#fff" {...S} strokeWidth="2.5" /><rect x="34" y="22" width="22" height="30" rx="5" fill="#FFD66B" {...S} /><rect x="40" y="16" width="10" height="6" rx="2" fill="#fff" {...S} strokeWidth="2.5" /></>),
  powerbank: () => (<><rect x="14" y="8" width="36" height="48" rx="9" fill="#69B7D8" {...S} /><path d="m34 18-8 14h7l-3 12 10-16h-7z" fill="#FFD66B" {...S} strokeWidth="2.5" /></>),
  whistle: () => (<><path d="M8 28h28l12 8v10a8 8 0 0 1-8 8H18a10 10 0 0 1-10-10z" fill="#FFD66B" {...S} /><circle cx="24" cy="40" r="5" fill="#fff" {...S} strokeWidth="2.5" /><path d="M36 28V16h8" {...S} /></>),
  radio: () => (<><rect x="8" y="22" width="48" height="32" rx="8" fill="#F49B75" {...S} /><circle cx="24" cy="38" r="8" fill="#fff" {...S} strokeWidth="2.5" /><path d="M38 32h12M38 40h12" {...S} strokeWidth="2.5" /><path d="M44 22 52 6" {...S} /></>),
  documents: () => (<><rect x="12" y="8" width="34" height="44" rx="5" fill="#fff" {...S} /><path d="M20 20h18M20 28h18M20 36h10" stroke="#B9C0CC" strokeWidth="3.5" strokeLinecap="round" /><rect x="30" y="34" width="26" height="24" rx="6" fill="#DDF3FA" {...S} /><path d="M36 46h14" {...S} strokeWidth="2.5" /></>),
  soap: () => (<><rect x="10" y="30" width="30" height="22" rx="8" fill="#DDF3FA" {...S} /><circle cx="46" cy="22" r="7" fill="#fff" {...S} strokeWidth="2.5" /><circle cx="34" cy="14" r="5" fill="#fff" {...S} strokeWidth="2.5" /><circle cx="54" cy="38" r="4" fill="#fff" {...S} strokeWidth="2.5" /></>),
  mask: () => (<><path d="M10 22q22-10 44 0v14q-4 14-22 18-18-4-22-18z" fill="#DDF3FA" {...S} /><path d="M18 30h28M18 38h28" stroke="#69B7D8" strokeWidth="3" strokeLinecap="round" /><path d="M10 26q-6 6 0 12M54 26q6 6 0 12" fill="none" {...S} strokeWidth="2.5" /></>),
  contacts: () => (<><rect x="10" y="8" width="38" height="48" rx="6" fill="#FFF7E9" {...S} /><path d="M10 18h38" {...S} strokeWidth="2.5" /><text x="29" y="44" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="15" fill="#B03636">112</text><circle cx="52" cy="24" r="6" fill="#A8D68D" {...S} strokeWidth="2.5" /></>),
  clothes: () => (<><path d="M22 10 8 20l8 10 6-4v28h20V26l6 4 8-10-14-10q-4 6-10 6t-10-6z" fill="#A8D68D" {...S} /></>),
  tools: () => (<><path d="M14 52 38 28" stroke={INK} strokeWidth="9" strokeLinecap="round" /><path d="M14 52 38 28" stroke="#FFD66B" strokeWidth="4" strokeLinecap="round" /><path d="M40 8a12 12 0 0 0-8 16l8 2 8-8-4-4z" fill="#69B7D8" {...S} /><path d="M50 50 38 38" {...S} strokeWidth="6" /></>),
};

export default function KitItemArt({ name, className = '' }) {
  const A = ART[name];
  return A ? <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false"><A /></svg> : null;
}
