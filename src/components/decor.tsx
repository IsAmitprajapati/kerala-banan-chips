import type { CSSProperties } from "react";

/** A single coconut palm silhouette. */
export function Palm({ className, style, flip }: { className?: string; style?: CSSProperties; flip?: boolean }) {
  return (
    <svg viewBox="0 0 200 320" className={className} style={{ ...style, transform: flip ? "scaleX(-1)" : undefined }} aria-hidden>
      <path d="M98 320 C 96 240, 92 170, 112 92" stroke="currentColor" strokeWidth="10" fill="none" strokeLinecap="round" />
      {[...Array(6)].map((_, i) => (
        <path key={i} d="M98 300 l6 -2" stroke="currentColor" strokeWidth="3" transform={`translate(${i * 1.8} ${-i * 34})`} opacity="0.5" />
      ))}
      <g fill="currentColor">
        <path d="M112 92 C 80 60, 40 62, 2 96 C 40 80, 74 82, 112 98 Z" />
        <path d="M112 92 C 140 56, 178 56, 200 84 C 170 72, 140 80, 112 100 Z" />
        <path d="M112 92 C 92 40, 60 18, 26 20 C 62 34, 86 58, 108 98 Z" />
        <path d="M112 92 C 130 36, 160 14, 188 18 C 158 34, 136 60, 116 98 Z" />
        <path d="M112 92 C 104 50, 112 16, 124 0 C 122 30, 120 60, 118 96 Z" />
        <path d="M112 92 C 70 110, 40 140, 30 176 C 56 140, 84 118, 114 100 Z" />
        <path d="M112 92 C 150 110, 176 138, 184 172 C 160 140, 138 120, 110 102 Z" />
        <circle cx="106" cy="104" r="7" />
        <circle cx="118" cy="106" r="7" />
      </g>
    </svg>
  );
}

/** Row of palms for horizons. */
export function PalmRow({ className, count = 9, color = "currentColor" }: { className?: string; count?: number; color?: string }) {
  return (
    <div className={`pointer-events-none flex items-end justify-between ${className ?? ""}`} style={{ color }} aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className="animate-sway h-full shrink-0"
          style={{ height: `${70 + ((i * 37) % 45)}%`, animationDelay: `${-i * 0.7}s`, marginLeft: i ? "-3%" : 0 }}
        >
          <Palm flip={i % 2 === 1} className="h-full w-auto" />
        </div>
      ))}
    </div>
  );
}

/** Seamless animated wave band. */
export function Waves({ className, color = "#174a20", slow }: { className?: string; color?: string; slow?: boolean }) {
  const d = "M0 40 C 150 80, 350 0, 600 40 C 850 80, 1050 0, 1200 40 L1200 120 L0 120 Z";
  return (
    <div className={`pointer-events-none overflow-hidden ${className ?? ""}`} aria-hidden>
      <svg viewBox="0 0 2400 120" preserveAspectRatio="none" className={`h-full w-[200%] ${slow ? "animate-wave-slow" : "animate-wave"}`}>
        <path d={d} fill={color} />
        <path d={d} fill={color} transform="translate(1200 0)" />
      </svg>
    </div>
  );
}

/** Small decorative banana chip (2D). */
export function ChipIcon({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 80" className={className} style={style} aria-hidden>
      <defs>
        <radialGradient id="chipg" cx="45%" cy="40%" r="60%">
          <stop offset="0" stopColor="#FFF3B0" />
          <stop offset="0.6" stopColor="#F2C94C" />
          <stop offset="1" stopColor="#C4800F" />
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="40" rx="46" ry="34" fill="url(#chipg)" stroke="#A8650A" strokeWidth="2.5" />
      <g fill="#9a5a08" opacity="0.45">
        <ellipse cx="44" cy="36" rx="5" ry="3" transform="rotate(30 44 36)" />
        <ellipse cx="56" cy="36" rx="5" ry="3" transform="rotate(-30 56 36)" />
        <ellipse cx="50" cy="46" rx="5" ry="3" />
      </g>
    </svg>
  );
}
