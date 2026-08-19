// Original decorative motifs inspired by South Asian folk-art geometry
// (diamond lattice, sunburst, wave border) — used as subtle texture, never as
// a substitute for real cultural photography.

export function Sunburst({ className = "" }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <g opacity="0.9">
        {Array.from({ length: 16 }).map((_, i) => (
          <rect
            key={i}
            x="98"
            y="10"
            width="4"
            height="34"
            rx="2"
            fill="currentColor"
            transform={`rotate(${i * 22.5} 100 100)`}
          />
        ))}
      </g>
      <circle cx="100" cy="100" r="46" fill="currentColor" opacity="0.15" />
      <circle cx="100" cy="100" r="46" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function DiamondLattice({ className = "" }) {
  return (
    <svg viewBox="0 0 120 40" className={className} preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M0 20 L10 0 L20 20 L30 0 L40 20 L50 0 L60 20 L70 0 L80 20 L90 0 L100 20 L110 0 L120 20 L110 40 L100 20 L90 40 L80 20 L70 40 L60 20 L50 40 L40 20 L30 40 L20 20 L10 40 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.6"
      />
    </svg>
  );
}

export function PetalMark({ className = "" }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {Array.from({ length: 6 }).map((_, i) => (
        <ellipse
          key={i}
          cx="50"
          cy="28"
          rx="10"
          ry="22"
          fill="currentColor"
          opacity="0.85"
          transform={`rotate(${i * 60} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="7" fill="currentColor" />
    </svg>
  );
}

export function WaveBorder({ className = "" }) {
  return (
    <svg viewBox="0 0 200 20" className={className} preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M0 10 Q 12.5 0, 25 10 T 50 10 T 75 10 T 100 10 T 125 10 T 150 10 T 175 10 T 200 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}
