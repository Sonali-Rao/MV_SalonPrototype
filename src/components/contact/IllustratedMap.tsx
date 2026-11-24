/**
 * A hand-drawn style map of the neighbourhood, in brand colours.
 * Chosen over an embedded map: no API key, no third-party tracking, and it matches the design.
 * The "Directions" link next to it opens a real map for navigation.
 */
export function IllustratedMap() {
  return (
    <svg viewBox="0 0 500 625" role="img" aria-labelledby="map-title map-desc" className="block h-full w-full">
      <title id="map-title">Illustrated map of Indiranagar</title>
      <desc id="map-desc">
        Maison Velour is on 12th Main Road, between 100 Feet Road and CMH Road, a short walk from Indiranagar Metro station.
      </desc>
      <rect width="500" height="625" fill="var(--color-bone)" />
      {/* city blocks */}
      <g fill="#dfd4c4">
        <rect x="40" y="60" width="150" height="120" />
        <rect x="230" y="60" width="230" height="120" />
        <rect x="40" y="220" width="150" height="160" />
        <rect x="310" y="220" width="150" height="160" />
        <rect x="40" y="420" width="420" height="160" />
      </g>
      <rect x="230" y="220" width="40" height="160" fill="#cfc6b2" />
      {/* roads */}
      <g stroke="var(--color-ivory)" strokeLinecap="round" fill="none">
        <path d="M0 200H500" strokeWidth="22" />
        <path d="M210 0V625" strokeWidth="16" />
        <path d="M290 0V625" strokeWidth="10" />
        <path d="M0 400H500" strokeWidth="10" />
        <path d="M0 40H500" strokeWidth="8" />
        <path d="M30 625L470 0" strokeWidth="5" opacity=".7" />
      </g>
      {/* street names */}
      <g fill="var(--color-taupe)" fontFamily="var(--font-sans)" fontSize="10" fontWeight="600" letterSpacing="2.5">
        <text x="322" y="196">100 FEET ROAD</text>
        <text x="216" y="560" transform="rotate(-90 216 560)">12TH MAIN</text>
        <text x="300" y="396">CMH ROAD</text>
        <text x="76" y="36">INDIRANAGAR METRO</text>
      </g>
      <rect x="60" y="27" width="10" height="10" fill="var(--color-espresso)" />
      {/* pin with a soft pulse */}
      <circle cx="250" cy="300" r="10" fill="var(--color-gold)" className="motion-safe:animate-[map-pulse_2.4s_var(--ease-out-expo)_infinite]" />
      <circle cx="250" cy="300" r="9" fill="var(--color-espresso)" />
      <circle cx="250" cy="300" r="3" fill="var(--color-gold)" />
      <text x="266" y="296" fontFamily="var(--font-serif)" fontSize="20" fontStyle="italic" fill="var(--color-espresso)">
        Maison Velour
      </text>
      <text x="266" y="314" fontFamily="var(--font-sans)" fontSize="9" fontWeight="600" letterSpacing="2" fill="var(--color-taupe)">
        14, 12TH MAIN
      </text>
    </svg>
  );
}
