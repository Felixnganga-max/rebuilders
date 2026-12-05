// Simple brand doodles (purple / pink line art). Decorative only.

export const Squiggle = ({ className = "" }) => (
  <svg className={className} width="96" height="36" viewBox="0 0 96 36" fill="none" aria-hidden="true">
    <path d="M2 18 12 6l10 12L32 6l10 12L52 6l10 12L72 6l10 12L92 6" stroke="#EC4899" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M2 30 12 18l10 12L32 18l10 12L52 18l10 12L72 18l10 12L92 18" stroke="#7C3AED" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Star = ({ className = "" }) => (
  <svg className={className} width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path d="M32 4l8.5 18.5L60 25l-14.5 13.5L49.5 58 32 48 14.5 58l4-19.5L4 25l19.5-2.5z" stroke="#EC4899" strokeWidth="3" strokeLinejoin="round" />
  </svg>
);

export const Dots = ({ className = "" }) => (
  <svg className={className} width="72" height="72" viewBox="0 0 72 72" fill="#7C3AED" aria-hidden="true">
    {[0, 1, 2, 3].flatMap((r) =>
      [0, 1, 2, 3].map((c) => <circle key={`${r}${c}`} cx={9 + c * 18} cy={9 + r * 18} r="3" opacity={0.35 + ((r + c) % 3) * 0.2} />)
    )}
  </svg>
);

export const Burst = ({ className = "" }) => (
  <svg className={className} width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden="true">
    <path d="M36 6v16M36 50v16M6 36h16M50 36h16M15 15l11 11M46 46l11 11M57 15 46 26M26 46 15 57" stroke="#7C3AED" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export const Blob = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
    <path fill="currentColor" d="M43.6,-58.9C55.6,-49.6,63.6,-35.1,67.7,-19.7C71.8,-4.3,72,11.9,65.4,24.6C58.8,37.3,45.4,46.5,31.3,54.4C17.2,62.3,2.4,68.9,-13.4,68.1C-29.2,67.3,-46,59.1,-56.5,46.2C-67,33.3,-71.2,15.7,-69.6,-1C-68,-17.7,-60.6,-33.4,-49.2,-42.8C-37.8,-52.2,-22.4,-55.3,-6.2,-47.9C10,-40.5,31.6,-68.2,43.6,-58.9Z" transform="translate(100 100)" />
  </svg>
);
