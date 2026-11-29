const INK = '#344054';
export default function PledgeBadge({ className = '' }) {
  return (
    <svg viewBox="0 0 160 180" className={className} role="img" aria-label="Disaster Preparedness Pledge badge">
      <path d="M50 110 36 168l30-14 14 22 14-22 30 14-14-58z" fill="#69B7D8" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="80" cy="74" r="58" fill="#FFD66B" stroke={INK} strokeWidth="3.5" />
      <circle cx="80" cy="74" r="44" fill="#FFF7E9" stroke={INK} strokeWidth="3" />
      <path d="M80 42 108 53v20c0 18-11 28-28 34-17-6-28-16-28-34V53z" fill="#69B7D8" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="m66 74 10 10 20-22" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
