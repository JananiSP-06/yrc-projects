import DisasterArt from './DisasterArt';
import StageArt from './StageArt';
import KitItemArt from './KitItemArt';

/** Picks the cartoon for an awareness day. */
export default function EventArt({ art, className = '' }) {
  if (art === 'before') return <StageArt stage="before" className={className} />;
  if (art === 'firstaid') return (<svg viewBox="0 0 160 120" className={className} aria-hidden="true"><rect width="160" height="120" rx="10" fill="#FDE4E4" /><g transform="translate(40 8) scale(1.3)"><KitItemArt name="firstaid" /></g></svg>);
  return <DisasterArt slug={art} className={className} />;
}
