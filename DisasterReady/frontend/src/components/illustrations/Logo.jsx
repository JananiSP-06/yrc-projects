/** DisasterReady badge: a shield sheltering a little house. */
export default function LogoMark({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 4 56 13v18c0 16-10 26-24 30C18 57 8 47 8 31V13z" fill="#69B7D8" stroke="#344054" strokeWidth="3" strokeLinejoin="round" />
      <path d="M20 33 32 22l12 11v11H20z" fill="#fff" stroke="#344054" strokeWidth="3" strokeLinejoin="round" />
      <rect x="28" y="36" width="8" height="8" rx="2" fill="#FFD66B" />
      <circle cx="46" cy="16" r="3" fill="#FFD66B" />
    </svg>
  );
}
