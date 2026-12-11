import type { WorkItem } from '../data/work';

export function HeroGeometricPlate() {
  return (
    <div className="hero-plate" aria-hidden="true">
      <svg
        viewBox="0 0 460 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hero-plate__svg"
      >
        {/* Outer architectural frame */}
        <rect
          x="16"
          y="16"
          width="428"
          height="468"
          rx="4"
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeWidth="1"
        />

        {/* Editorial crosshairs & grid divisions */}
        <line
          x1="16"
          y1="172"
          x2="444"
          y2="172"
          stroke="currentColor"
          strokeOpacity="0.1"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <line
          x1="16"
          y1="328"
          x2="444"
          y2="328"
          stroke="currentColor"
          strokeOpacity="0.1"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <line
          x1="230"
          y1="16"
          x2="230"
          y2="484"
          stroke="currentColor"
          strokeOpacity="0.1"
          strokeWidth="1"
        />

        {/* 01 — OBSERVE: Wide open horizon & concentric aperture */}
        <circle
          cx="230"
          cy="250"
          r="156"
          stroke="currentColor"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
        <circle
          cx="230"
          cy="250"
          r="112"
          stroke="#F97316"
          strokeOpacity="0.48"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />

        {/* 02 — ANALYSE: Precision intersecting axes & prism geometry */}
        <polygon
          points="230,94 356,250 230,406 104,250"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="1.2"
          fill="none"
        />
        <rect
          x="166"
          y="186"
          width="128"
          height="128"
          stroke="currentColor"
          strokeOpacity="0.72"
          strokeWidth="1.35"
        />

        {/* 03 — DECIDE: Focal red vector & solid core */}
        <line
          x1="104"
          y1="376"
          x2="356"
          y2="124"
          stroke="#E11D2A"
          strokeWidth="1.6"
        />
        <circle cx="230" cy="250" r="32" fill="#0A0A0B" />
        <circle cx="230" cy="250" r="10" fill="#E11D2A" />
        <circle cx="356" cy="124" r="5" fill="#F97316" />

        {/* Coordinate labels */}
        <text
          x="32"
          y="42"
          fill="currentColor"
          fillOpacity="0.52"
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.8"
        >
          01 / OBSERVE
        </text>
        <text
          x="32"
          y="196"
          fill="currentColor"
          fillOpacity="0.52"
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.8"
        >
          02 / ANALYSE
        </text>
        <text
          x="32"
          y="352"
          fill="#E11D2A"
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.8"
        >
          03 / DECIDE
        </text>
        <text
          x="328"
          y="466"
          fill="currentColor"
          fillOpacity="0.45"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.4"
        >
          NSE · BSE · NIFTY
        </text>
      </svg>
    </div>
  );
}

export function WorkCardMotif({ motif }: { motif: WorkItem['motif'] }) {
  switch (motif) {
    case 'grid':
      return (
        <svg viewBox="0 0 80 48" fill="none" className="work-motif" aria-hidden="true">
          <rect x="2" y="2" width="76" height="44" rx="2" stroke="currentColor" strokeOpacity="0.2" />
          <line x1="27" y1="2" x2="27" y2="46" stroke="currentColor" strokeOpacity="0.16" />
          <line x1="53" y1="2" x2="53" y2="46" stroke="currentColor" strokeOpacity="0.16" />
          <line x1="2" y1="24" x2="78" y2="24" stroke="currentColor" strokeOpacity="0.16" />
          <circle cx="53" cy="24" r="5" fill="#E11D2A" />
          <circle cx="27" cy="24" r="3" fill="#F97316" />
        </svg>
      );
    case 'layers':
      return (
        <svg viewBox="0 0 80 48" fill="none" className="work-motif" aria-hidden="true">
          <rect x="8" y="8" width="44" height="26" stroke="currentColor" strokeOpacity="0.28" />
          <rect x="18" y="14" width="44" height="26" stroke="currentColor" strokeOpacity="0.52" />
          <rect x="28" y="20" width="44" height="22" stroke="#F97316" strokeWidth="1.25" />
          <circle cx="64" cy="26" r="3.5" fill="#E11D2A" />
        </svg>
      );
    case 'aperture':
      return (
        <svg viewBox="0 0 80 48" fill="none" className="work-motif" aria-hidden="true">
          <circle cx="40" cy="24" r="19" stroke="currentColor" strokeOpacity="0.24" />
          <circle cx="40" cy="24" r="11" stroke="#F97316" strokeDasharray="3 3" />
          <circle cx="40" cy="24" r="4" fill="#E11D2A" />
          <line x1="12" y1="24" x2="68" y2="24" stroke="currentColor" strokeOpacity="0.18" />
        </svg>
      );
    case 'vectors':
      return (
        <svg viewBox="0 0 80 48" fill="none" className="work-motif" aria-hidden="true">
          <line x1="10" y1="38" x2="70" y2="10" stroke="#E11D2A" strokeWidth="1.5" />
          <line x1="10" y1="24" x2="70" y2="24" stroke="currentColor" strokeOpacity="0.25" />
          <polygon points="40,8 54,24 40,40 26,24" stroke="currentColor" strokeOpacity="0.6" />
          <circle cx="70" cy="10" r="3" fill="#F97316" />
        </svg>
      );
    case 'compass':
    default:
      return (
        <svg viewBox="0 0 80 48" fill="none" className="work-motif" aria-hidden="true">
          <circle cx="40" cy="24" r="18" stroke="currentColor" strokeOpacity="0.25" />
          <path d="M40 10L45 24L40 38L35 24L40 10Z" stroke="currentColor" strokeOpacity="0.7" />
          <circle cx="40" cy="24" r="3" fill="#E11D2A" />
          <circle cx="56" cy="14" r="2.5" fill="#F97316" />
        </svg>
      );
  }
}
