const S = {
  viewBox: '0 0 32 32',
  fill: 'none' as const,
  stroke: 'currentColor' as const,
  strokeWidth: '1.75' as const,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true as const,
};

/** Magnifying glass with brain-hint squiggles — Alzheimer's Screening */
export function IconBrainSearch() {
  return (
    <svg {...S}>
      <circle cx="13" cy="13" r="8" />
      <line x1="19" y1="19" x2="27" y2="27" strokeWidth="2.25" />
      {/* Brain-like arcs inside the lens */}
      <path d="M9 11c1.5-2.5 6.5-2.5 8 0" strokeOpacity="0.5" strokeWidth="1.5" />
      <path d="M9 15c1.5 2.5 6.5 2.5 8 0" strokeOpacity="0.5" strokeWidth="1.5" />
      <line x1="13" y1="5.5" x2="13" y2="20.5" strokeOpacity="0.25" strokeWidth="1.25" />
    </svg>
  );
}

/** Clipboard with two checkmarks — Geriatric Assessment */
export function IconChecklist() {
  return (
    <svg {...S}>
      <rect x="6" y="7" width="20" height="21" rx="2" />
      <path d="M12 7V5a1 1 0 011-1h6a1 1 0 011 1v2" />
      <polyline points="11,14 13.5,17 21,11" />
      <polyline points="11,21 13.5,24 21,18" />
    </svg>
  );
}

/** Head outline with a small filled heart — Old Age Psychiatry */
export function IconMindHeart() {
  return (
    <svg {...S}>
      <circle cx="16" cy="13" r="7" />
      <path d="M9 27c0-5 3-8 7-8s7 3 7 8" />
      {/* Heart */}
      <path
        d="M13.5 11.5c0-1.5 1-2.5 2-2s2 1 1 3L14.5 15l-2-2.5c-1-1.5 0-2.5 1-3z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

/** Three connected nodes (molecule) — Anti-Amyloid Therapy */
export function IconMolecule() {
  return (
    <svg {...S}>
      <circle cx="16" cy="7" r="3" />
      <circle cx="7" cy="23" r="3" />
      <circle cx="25" cy="23" r="3" />
      <line x1="13.6" y1="9.8" x2="9.4" y2="20.2" />
      <line x1="18.4" y1="9.8" x2="22.6" y2="20.2" />
      <line x1="10" y1="23" x2="22" y2="23" />
      <circle cx="16" cy="17" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Balance scales — Capacity Assessment */
export function IconScales() {
  return (
    <svg {...S}>
      {/* Post */}
      <line x1="16" y1="7" x2="16" y2="28" />
      {/* Arm */}
      <line x1="5" y1="11" x2="27" y2="11" />
      {/* Left string and pan */}
      <line x1="5" y1="11" x2="5" y2="20" />
      <path d="M3 20 Q6.5 25 10 20" />
      {/* Right string and pan */}
      <line x1="27" y1="11" x2="27" y2="20" />
      <path d="M23 20 Q26.5 25 30 20" />
      {/* Base */}
      <line x1="12" y1="28" x2="20" y2="28" />
    </svg>
  );
}
