const INK = '#344054';
const S = { stroke: INK, strokeWidth: 3.5, strokeLinecap: 'round', strokeLinejoin: 'round' };

/** A cartoon child, drawn around (0,0) at the feet. Head top is about y = -80. */
function Kid({ x, y, s = 1, skin, hair, shirt, pants, girl = false, wave = false, children }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* legs */}
      <rect x="-15" y="4" width="12" height="24" rx="5" fill={pants} {...S} />
      <rect x="3" y="4" width="12" height="24" rx="5" fill={pants} {...S} />
      <ellipse cx="-10" cy="31" rx="10" ry="5" fill="#fff" {...S} strokeWidth="3" />
      <ellipse cx="10" cy="31" rx="10" ry="5" fill="#fff" {...S} strokeWidth="3" />
      {/* arms */}
      <path d={wave ? 'M-17-20-30-4' : 'M-17-20-30 0'} stroke={INK} strokeWidth="14" strokeLinecap="round" />
      <path d={wave ? 'M-17-20-30-4' : 'M-17-20-30 0'} stroke={shirt} strokeWidth="8" strokeLinecap="round" />
      <path d={wave ? 'M17-20 32-46' : 'M17-20 30 0'} stroke={INK} strokeWidth="14" strokeLinecap="round" />
      <path d={wave ? 'M17-20 32-46' : 'M17-20 30 0'} stroke={shirt} strokeWidth="8" strokeLinecap="round" />
      <circle cx={wave ? 33 : 30} cy={wave ? -48 : 2} r="6" fill={skin} {...S} strokeWidth="3" />
      <circle cx="-30" cy={wave ? -3 : 2} r="6" fill={skin} {...S} strokeWidth="3" />
      {/* body */}
      <rect x="-19" y="-30" width="38" height="38" rx="15" fill={shirt} {...S} />
      {/* ponytail */}
      {girl && <circle cx="26" cy="-62" r="9" fill={hair} {...S} strokeWidth="3" />}
      {/* head */}
      <circle cx="0" cy="-52" r="24" fill={skin} {...S} />
      <path d="M-25-54Q-24-82 0-80Q24-82 25-54Q12-68-25-54z" fill={hair} {...S} strokeWidth="3" />
      <circle cx="-8" cy="-50" r="2.8" fill={INK} />
      <circle cx="8" cy="-50" r="2.8" fill={INK} />
      <path d="M-7-41Q0-34 7-41" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="-15" cy="-44" r="3.4" fill="#F49B75" opacity=".55" />
      <circle cx="15" cy="-44" r="3.4" fill="#F49B75" opacity=".55" />
      {children}
    </g>
  );
}

export default function HeroScene({ className = '' }) {
  return (
    <svg viewBox="0 0 560 440" className={className} role="img" aria-label="Three cartoon children smiling next to a red emergency backpack, a small house and green hills">
      <ellipse cx="280" cy="232" rx="268" ry="200" fill="#DDF3FA" />
      {/* sun */}
      <g stroke={INK} strokeWidth="3.5" strokeLinecap="round">
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i * Math.PI) / 5;
          return <line key={i} x1={448 + Math.cos(a) * 46} y1={92 + Math.sin(a) * 46} x2={448 + Math.cos(a) * 60} y2={92 + Math.sin(a) * 60} />;
        })}
      </g>
      <circle cx="448" cy="92" r="38" fill="#FFD66B" {...S} />
      <circle cx="437" cy="88" r="3" fill={INK} />
      <circle cx="459" cy="88" r="3" fill={INK} />
      <path d="M438 100Q448 110 458 100" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      {/* clouds */}
      <path d="M70 110c-12 0-14-18-2-22 0-16 22-22 30-10 8-12 32-8 32 10 12 0 15 22 0 22z" fill="#fff" {...S} />
      <path d="M300 62c-9 0-11-13-2-16 0-12 16-16 22-7 6-9 24-6 24 7 9 0 11 16 0 16z" fill="#fff" {...S} />
      {/* hills */}
      <path d="M0 350Q120 268 262 330T560 322V440H0z" fill="#A8D68D" {...S} />
      <path d="M0 404Q150 352 300 396T560 384V440H0z" fill="#C7E6B2" {...S} />
      {/* house */}
      <g transform="translate(24 232)">
        <rect x="0" y="34" width="100" height="70" rx="6" fill="#FFF7E9" {...S} />
        <path d="M-10 40 50 0l60 40z" fill="#E97878" {...S} />
        <rect x="40" y="62" width="22" height="42" rx="4" fill="#FFD66B" {...S} />
        <rect x="10" y="52" width="20" height="20" rx="3" fill="#DDF3FA" {...S} strokeWidth="3" />
        <rect x="72" y="52" width="20" height="20" rx="3" fill="#DDF3FA" {...S} strokeWidth="3" />
      </g>
      {/* trees */}
      {[[512, 310, 1], [470, 322, 0.8]].map(([x, y, sc]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${sc})`}>
          <rect x="-6" y="0" width="12" height="40" rx="4" fill="#C9A27A" {...S} />
          <circle cx="0" cy="-14" r="26" fill="#86BA68" {...S} />
        </g>
      ))}
      {/* children */}
      <Kid x={158} y={378} s={1.4} skin="#F2C9A0" hair="#5B3A29" shirt="#F49B75" pants="#69B7D8" girl />
      <Kid x={300} y={380} s={1.5} skin="#C98F63" hair="#2B2B3A" shirt="#FFD66B" pants="#4A9BBE" wave />
      <Kid x={440} y={378} s={1.4} skin="#E7B58B" hair="#7A4B2A" shirt="#A8D68D" pants="#F49B75" />
      {/* emergency backpack */}
      <g transform="translate(222 392) scale(1.2)">
        <rect x="-26" y="-58" width="52" height="58" rx="18" fill="#E97878" {...S} />
        <rect x="-18" y="-30" width="36" height="22" rx="8" fill="#F49B75" {...S} strokeWidth="3" />
        <circle cx="0" cy="-42" r="10" fill="#fff" {...S} strokeWidth="3" />
        <path d="M0-47v10M-5-42h10" stroke="#E97878" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M-12-58q12-14 24 0" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      </g>
      {/* flashlight held by the first child */}
      <g transform="translate(114 374) rotate(-20) scale(1.3)">
        <rect x="-5" y="-14" width="10" height="26" rx="4" fill="#FFD66B" {...S} strokeWidth="3" />
        <path d="M-9-14h18l-3-8h-12z" fill="#fff" {...S} strokeWidth="3" />
      </g>
      {/* little sparkles */}
      {[[120, 190], [520, 190], [330, 150]].map(([x, y]) => (
        <path key={x} d={`M${x} ${y - 10}l3 7 7 3-7 3-3 7-3-7-7-3 7-3z`} fill="#FFD66B" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      ))}
    </svg>
  );
}
