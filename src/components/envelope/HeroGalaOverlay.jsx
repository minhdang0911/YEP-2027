import "./HeroGalaOverlay.css";

const SUN_RAYS = Array.from({ length: 12 }, (_, i) => i * 30);
const SAW_TEETH = Array.from({ length: 48 }, (_, i) => i * 7.5);
const LAC_BIRDS = Array.from({ length: 8 }, (_, i) => i * 45);
const OUTER_DOTS = Array.from({ length: 72 }, (_, i) => i * 5);

export default function HeroGalaOverlay() {
  return (
    <div className="hero-gala-overlay" aria-hidden="true">
      {/* Họa tiết Trống Đồng Đông Sơn chìm mờ 6-8% sau lưng phong bì */}
      <div className="trong-dong-wrap">
        <svg className="trong-dong-svg" viewBox="-250 -250 500 500" fill="none">
          <defs>
            <radialGradient id="tdFadeMask" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="68%" stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <mask id="tdMask">
              <rect x="-250" y="-250" width="500" height="500" fill="url(#tdFadeMask)" />
            </mask>
          </defs>

          <g mask="url(#tdMask)" stroke="#f6d98e" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="0" cy="0" r="18" strokeWidth="1.2" fill="#f6d98e" fillOpacity="0.22" />
            {SUN_RAYS.map((deg) => (
              <polygon
                key={deg}
                points="-4,-22 0,-56 4,-22"
                fill="#f6d98e"
                fillOpacity="0.32"
                strokeWidth="0.9"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle cx="0" cy="0" r="64" strokeWidth="1.1" />
            <circle cx="0" cy="0" r="76" strokeWidth="0.8" strokeDasharray="3 5" />
            <circle cx="0" cy="0" r="102" strokeWidth="1.1" />
            <circle cx="0" cy="0" r="148" strokeWidth="1.1" />
            <circle cx="0" cy="0" r="196" strokeWidth="1.15" />
            <circle cx="0" cy="0" r="228" strokeWidth="0.85" strokeDasharray="4 6" />
            {SAW_TEETH.map((deg) => (
              <path key={deg} d="M -3.5,-78 L 0,-96 L 3.5,-78" strokeWidth="0.85" transform={`rotate(${deg})`} />
            ))}
            {LAC_BIRDS.map((deg) => (
              <g key={deg} transform={`rotate(${deg}) translate(0, -125)`}>
                <path
                  d="M -18,3 C -8,-3 2,-4 12,-1 L 20,-4 L 14,2 C 5,4 -4,4 -14,7 Z"
                  fill="#f6d98e"
                  fillOpacity="0.28"
                  strokeWidth="0.9"
                />
                <path d="M -3,0 L -11,-11 L 2,-3" strokeWidth="0.9" />
              </g>
            ))}
            {OUTER_DOTS.map((deg) => (
              <circle key={deg} cx="0" cy="-172" r="2.1" fill="#f6d98e" fillOpacity="0.35" stroke="none" transform={`rotate(${deg})`} />
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
