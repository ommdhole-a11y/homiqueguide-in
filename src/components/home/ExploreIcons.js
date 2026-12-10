// Hand-drawn 3D-style illustrations for the "explore options" cards.
// Each uses its own gradient ids (prefixed) so several can sit on one page.

const Shadow = () => <ellipse cx="48" cy="86" rx="30" ry="5" fill="#1B1466" opacity="0.12" />;

export function HouseIcon() {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <defs>
        <linearGradient id="hs-roof" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#4C1DDB" />
        </linearGradient>
        <linearGradient id="hs-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F5F3FF" />
          <stop offset="1" stopColor="#DDD6FE" />
        </linearGradient>
        <linearGradient id="hs-side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C4B5FD" />
          <stop offset="1" stopColor="#A78BFA" />
        </linearGradient>
      </defs>
      <Shadow />
      <circle cx="18" cy="74" r="9" fill="#4ADE80" />
      <circle cx="80" cy="74" r="8" fill="#22C55E" />
      <path d="M26 46 L48 30 L70 46 V82 H26 Z" fill="url(#hs-wall)" />
      <path d="M70 46 L80 40 V76 L70 82 Z" fill="url(#hs-side)" />
      <path d="M20 48 L48 22 L76 48 L70 50 L48 30 L26 50 Z" fill="url(#hs-roof)" />
      <path d="M48 22 L76 48 L86 42 L58 17 Z" fill="#3B1BB8" />
      <rect x="42" y="60" width="13" height="22" rx="2" fill="#6633EC" />
      <circle cx="52" cy="72" r="1.2" fill="#FDE68A" />
      <rect x="30" y="54" width="9" height="9" rx="1.5" fill="#93C5FD" />
      <rect x="58" y="54" width="9" height="9" rx="1.5" fill="#93C5FD" />
      <path d="M30 54 h9 v3 h-9z M58 54 h9 v3 h-9z" fill="#fff" opacity="0.6" />
    </svg>
  );
}

export function KeyIcon() {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <defs>
        <linearGradient id="ky-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FDE68A" />
          <stop offset="0.5" stopColor="#F59E0B" />
          <stop offset="1" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id="ky-house" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#5B21B6" />
        </linearGradient>
      </defs>
      <Shadow />
      <g transform="rotate(-35 40 40)">
        <circle cx="32" cy="34" r="17" fill="url(#ky-gold)" />
        <circle cx="32" cy="34" r="7" fill="#FFF7ED" />
        <rect x="46" y="30" width="34" height="8" rx="3" fill="url(#ky-gold)" />
        <rect x="66" y="37" width="5" height="9" rx="1.5" fill="#D97706" />
        <rect x="74" y="37" width="5" height="12" rx="1.5" fill="#D97706" />
        <path d="M22 26 a14 14 0 0 1 12 -6" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
      </g>
      <path d="M52 66 L66 54 L80 66 V84 H52 Z" fill="url(#ky-house)" />
      <path d="M48 67 L66 50 L84 67 L81 69 L66 56 L51 69 Z" fill="#3B1BB8" />
      <rect x="62" y="72" width="8" height="12" rx="1.5" fill="#FDE68A" />
    </svg>
  );
}

export function ChartIcon() {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <defs>
        <linearGradient id="ch-bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4ADE80" />
          <stop offset="1" stopColor="#15803D" />
        </linearGradient>
        <linearGradient id="ch-coin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FDE047" />
          <stop offset="1" stopColor="#CA8A04" />
        </linearGradient>
      </defs>
      <Shadow />
      <rect x="14" y="62" width="11" height="22" rx="2" fill="url(#ch-bar)" />
      <rect x="29" y="52" width="11" height="32" rx="2" fill="url(#ch-bar)" />
      <rect x="44" y="42" width="11" height="42" rx="2" fill="url(#ch-bar)" />
      <path d="M12 56 L32 42 L46 48 L72 22" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M62 20 L76 18 L74 32 Z" fill="#16A34A" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <ellipse cx="72" cy={82 - i * 6} rx="12" ry="4" fill="#A16207" />
          <rect x="60" y={76 - i * 6} width="24" height="6" fill="url(#ch-coin)" />
          <ellipse cx="72" cy={76 - i * 6} rx="12" ry="4" fill="#FDE047" />
        </g>
      ))}
      <text x="72" y="60" textAnchor="middle" fontSize="6" fontWeight="700" fill="#A16207">₹</text>
    </svg>
  );
}

export function SellSignIcon() {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <defs>
        <linearGradient id="sl-wood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#B45309" />
          <stop offset="1" stopColor="#78350F" />
        </linearGradient>
        <linearGradient id="sl-board" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7C4DFF" />
          <stop offset="1" stopColor="#372BD8" />
        </linearGradient>
      </defs>
      <Shadow />
      <rect x="22" y="12" width="7" height="74" rx="2" fill="url(#sl-wood)" />
      <rect x="22" y="16" width="56" height="6" rx="2" fill="url(#sl-wood)" />
      <rect x="40" y="22" width="2" height="10" fill="#57534E" />
      <rect x="66" y="22" width="2" height="10" fill="#57534E" />
      <rect x="34" y="31" width="42" height="30" rx="4" fill="url(#sl-board)" />
      <rect x="34" y="31" width="42" height="30" rx="4" fill="none" stroke="#fff" strokeWidth="1.5" opacity="0.5" />
      <text x="55" y="44" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff" fontFamily="Arial, sans-serif">SELL /</text>
      <text x="55" y="55" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff" fontFamily="Arial, sans-serif">RENT</text>
      <path d="M14 86 q10 -8 20 0 z" fill="#4ADE80" />
    </svg>
  );
}

export function LandIcon() {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <defs>
        <linearGradient id="ld-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#86EFAC" />
          <stop offset="1" stopColor="#22C55E" />
        </linearGradient>
        <linearGradient id="ld-pin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FB7185" />
          <stop offset="1" stopColor="#E11D48" />
        </linearGradient>
      </defs>
      <path d="M8 58 L48 40 L88 58 L48 76 Z" fill="url(#ld-top)" />
      <path d="M8 58 L48 76 V86 L8 68 Z" fill="#92400E" />
      <path d="M88 58 L48 76 V86 L88 68 Z" fill="#78350F" />
      <path d="M8 58 L48 76 L88 58" stroke="#15803D" strokeWidth="1" fill="none" opacity="0.5" />
      <path d="M22 58 L48 46 M34 64 L62 51 M48 70 L74 58" stroke="#16A34A" strokeWidth="1" opacity="0.5" />
      <ellipse cx="50" cy="58" rx="7" ry="3" fill="#14532D" opacity="0.25" />
      <path d="M50 58 C38 44 36 38 36 32 a14 14 0 0 1 28 0 c0 6 -2 12 -14 26 Z" fill="url(#ld-pin)" />
      <circle cx="50" cy="32" r="5.5" fill="#fff" />
      <path d="M41 26 a10 10 0 0 1 6 -6" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />
    </svg>
  );
}

export function BuildingsIcon() {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <defs>
        <linearGradient id="bd-a" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#60A5FA" />
          <stop offset="1" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="bd-b" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#93C5FD" />
          <stop offset="1" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
      <Shadow />
      <rect x="34" y="14" width="26" height="72" rx="2" fill="url(#bd-a)" />
      <rect x="14" y="40" width="22" height="46" rx="2" fill="url(#bd-b)" />
      <rect x="58" y="32" width="24" height="54" rx="2" fill="url(#bd-b)" />
      {[0, 1, 2, 3, 4, 5, 6].map((r) =>
        [0, 1, 2].map((c) => (
          <rect key={`a${r}${c}`} x={38 + c * 7} y={20 + r * 9} width="4" height="5" rx="0.8" fill="#DBEAFE" opacity={0.55 + ((r + c) % 3) * 0.15} />
        ))
      )}
      {[0, 1, 2, 3].map((r) =>
        [0, 1].map((c) => (
          <rect key={`b${r}${c}`} x={18 + c * 8} y={46 + r * 9} width="5" height="5" rx="0.8" fill="#EFF6FF" opacity="0.8" />
        ))
      )}
      {[0, 1, 2, 3, 4].map((r) =>
        [0, 1].map((c) => (
          <rect key={`c${r}${c}`} x={63 + c * 8} y={38 + r * 9} width="5" height="5" rx="0.8" fill="#EFF6FF" opacity="0.8" />
        ))
      )}
      <circle cx="12" cy="80" r="6" fill="#22C55E" />
      <circle cx="86" cy="80" r="6" fill="#4ADE80" />
    </svg>
  );
}

export function CalculatorIcon() {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <defs>
        <linearGradient id="cl-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#4C1DDB" />
        </linearGradient>
        <linearGradient id="cl-badge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FDE047" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <Shadow />
      <rect x="20" y="12" width="48" height="72" rx="9" fill="#3B1BB8" />
      <rect x="18" y="10" width="48" height="72" rx="9" fill="url(#cl-body)" />
      <rect x="25" y="17" width="34" height="14" rx="3" fill="#E0E7FF" />
      <text x="56" y="28" textAnchor="end" fontSize="9" fontWeight="700" fill="#372BD8" fontFamily="Arial, sans-serif">2,450</text>
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2].map((c) => (
          <rect key={`${r}${c}`} x={25 + c * 12} y={37 + r * 10} width="9" height="7" rx="2" fill="#fff" opacity={c === 2 && r === 3 ? 1 : 0.85} />
        ))
      )}
      <rect x="54" y="52" width="30" height="30" rx="8" fill="url(#cl-badge)" />
      <text x="69" y="74" textAnchor="middle" fontSize="18" fontWeight="800" fill="#1B1466" fontFamily="Arial, sans-serif">%</text>
    </svg>
  );
}

export function NewsIcon() {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <defs>
        <linearGradient id="nw-page" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E0E7FF" />
        </linearGradient>
      </defs>
      <Shadow />
      <rect x="22" y="18" width="56" height="64" rx="5" fill="#6633EC" transform="rotate(6 50 50)" />
      <rect x="16" y="16" width="58" height="66" rx="5" fill="url(#nw-page)" stroke="#C7D2FE" />
      <rect x="22" y="23" width="46" height="8" rx="2" fill="#372BD8" />
      <rect x="22" y="36" width="20" height="16" rx="2" fill="#A5B4FC" />
      <path d="M24 50 l6 -7 l5 5 l3 -3 l4 5 z" fill="#6633EC" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x="46" y={37 + i * 6} width="22" height="3" rx="1.5" fill="#94A3B8" />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="22" y={58 + i * 6} width={i === 3 ? 30 : 46} height="3" rx="1.5" fill="#CBD5E1" />
      ))}
      <rect x="66" y="58" width="16" height="22" rx="3" fill="#6633EC" transform="rotate(-10 74 69)" />
    </svg>
  );
}
