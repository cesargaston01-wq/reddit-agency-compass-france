import type { Cluster } from "@/content/types";

/** Illustrations originales en SVG : légères, nettes, sans requête réseau. Purement décoratives. */
export function Art({ variant, className }: { variant: Cluster | "hero"; className?: string | undefined }) {
  const common = { viewBox: "0 0 320 220", "aria-hidden": true, className, width: 320, height: 220 } as const;
  const ink = "var(--color-foreground)";
  const orange = "var(--color-primary)";
  const soft = "var(--color-brand-soft)";
  const paper = "var(--color-card)";

  switch (variant) {
    case "seo-ia":
      return (
        <svg {...common}>
          <rect width="320" height="220" rx="20" fill="var(--color-accent)" />
          <rect x="28" y="30" width="264" height="40" rx="20" fill={paper} stroke={ink} strokeWidth="2" />
          <circle cx="52" cy="50" r="8" fill="none" stroke={ink} strokeWidth="3" />
          <path d="M58 56l8 8" stroke={ink} strokeWidth="3" strokeLinecap="round" />
          <rect x="78" y="44" width="120" height="12" rx="6" fill={soft} />
          <rect x="28" y="88" width="200" height="30" rx="8" fill={orange} />
          <rect x="28" y="128" width="264" height="24" rx="8" fill={paper} stroke={ink} strokeWidth="1.5" />
          <rect x="28" y="162" width="232" height="24" rx="8" fill={paper} stroke={ink} strokeWidth="1.5" />
          <path d="M262 92l10 10 16-18" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "communautes":
      return (
        <svg {...common}>
          <rect width="320" height="220" rx="20" fill="var(--color-accent)" />
          <circle cx="160" cy="110" r="34" fill={orange} />
          {[
            [70, 60], [250, 60], [60, 160], [260, 160], [160, 30], [160, 190],
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
              <path d={`M160 110L${cx} ${cy}`} stroke={ink} strokeWidth="2" strokeDasharray="4 5" />
              <circle cx={cx} cy={cy} r="18" fill={paper} stroke={ink} strokeWidth="2" />
            </g>
          ))}
          <path d="M146 110h28M160 96v28" stroke={ink} strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case "ads":
      return (
        <svg {...common}>
          <rect width="320" height="220" rx="20" fill="var(--color-accent)" />
          <rect x="36" y="34" width="150" height="152" rx="14" fill={paper} stroke={ink} strokeWidth="2" />
          <rect x="50" y="48" width="58" height="14" rx="7" fill={soft} />
          <rect x="50" y="72" width="122" height="62" rx="8" fill={orange} />
          <rect x="50" y="144" width="80" height="10" rx="5" fill={ink} />
          <rect x="50" y="162" width="52" height="10" rx="5" fill={soft} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={206 + i * 22} y={150 - i * 28} width="14" height={36 + i * 28} rx="4" fill={i === 3 ? orange : ink} />
          ))}
        </svg>
      );
    case "agences":
      return (
        <svg {...common}>
          <rect width="320" height="220" rx="20" fill="var(--color-accent)" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="36" y={34 + i * 54} width="248" height="42" rx="12" fill={i === 0 ? orange : paper} stroke={ink} strokeWidth="2" />
              <text x="56" y={62 + i * 54} fontFamily="var(--font-display)" fontWeight="700" fontSize="20" fill={ink}>
                {`0${i + 1}`}
              </text>
              <rect x="96" y={49 + i * 54} width={150 - i * 26} height="12" rx="6" fill={i === 0 ? ink : soft} />
            </g>
          ))}
        </svg>
      );
    case "guides":
    case "site":
      return (
        <svg {...common}>
          <rect width="320" height="220" rx="20" fill="var(--color-accent)" />
          <rect x="70" y="30" width="180" height="160" rx="12" fill={paper} stroke={ink} strokeWidth="2" />
          <rect x="70" y="30" width="26" height="160" rx="12" fill={orange} />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x="112" y={56 + i * 24} width={i % 2 ? 90 : 118} height="10" rx="5" fill={i === 0 ? ink : soft} />
          ))}
        </svg>
      );
    case "marketing":
    case "hero":
    default:
      return (
        <svg {...common}>
          <rect width="320" height="220" rx="20" fill="var(--color-accent)" />
          <rect x="30" y="30" width="200" height="54" rx="14" fill={paper} stroke={ink} strokeWidth="2" />
          <path d="M48 62l8-12 8 12" fill="none" stroke={orange} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="78" y="46" width="128" height="10" rx="5" fill={ink} />
          <rect x="78" y="62" width="88" height="8" rx="4" fill={soft} />
          <rect x="70" y="96" width="200" height="44" rx="14" fill={orange} />
          <rect x="90" y="112" width="120" height="10" rx="5" fill={ink} />
          <rect x="110" y="152" width="180" height="40" rx="14" fill={paper} stroke={ink} strokeWidth="2" />
          <rect x="128" y="167" width="96" height="10" rx="5" fill={soft} />
          <path d="M50 84v34a12 12 0 0012 12h8M90 140v20a12 12 0 0012 12h8" fill="none" stroke={ink} strokeWidth="2" />
        </svg>
      );
  }
}
