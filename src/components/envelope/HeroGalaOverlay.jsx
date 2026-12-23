import { useId } from "react";
import "./HeroGalaOverlay.css";

const SUN_RAYS = Array.from({ length: 12 }, (_, i) => i * 30);
const SAW_TEETH = Array.from({ length: 48 }, (_, i) => i * 7.5);
const LAC_BIRDS = Array.from({ length: 8 }, (_, i) => i * 45);
const OUTER_DOTS = Array.from({ length: 72 }, (_, i) => i * 5);

function FineFirework({ className, rays = 20, scale = 1 }) {
  const uid = useId().replace(/:/g, "");
  const glowId = `fwGlow-${uid}`;
  const rayId = `fwRay-${uid}`;
  const angles = Array.from({ length: rays }, (_, i) => (i * 360) / rays);

  return (
    <svg
      className={`gala-firework ${className}`}
      viewBox="-100 -100 200 200"
      style={{ "--fw-scale": scale }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.9" />
          <stop offset="35%" stopColor="#fde047" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={rayId} gradientUnits="userSpaceOnUse" x1="0" y1="-12" x2="0" y2="-86">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.12" />
          <stop offset="65%" stopColor="#fde68a" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.98" />
        </linearGradient>
      </defs>

      <circle cx="0" cy="0" r="42" fill={`url(#${glowId})`} />

      {angles.map((deg, idx) => {
        const len = idx % 2 === 0 ? 82 : 54;
        const inner = idx % 2 === 0 ? 14 : 20;
        return (
          <g key={deg} transform={`rotate(${deg})`}>
            <line
              x1="0"
              y1={-inner}
              x2="0"
              y2={-len}
              stroke={`url(#${rayId})`}
              strokeWidth={idx % 2 === 0 ? "1.35" : "0.95"}
              strokeLinecap="round"
            />
            <circle cx="0" cy={-len - 3} r={idx % 2 === 0 ? 1.8 : 1.1} fill="#fef9c3" />
          </g>
        );
      })}

      {/* Inner sparkle ring */}
      {angles
        .filter((_, idx) => idx % 2 === 1)
        .map((deg) => (
          <circle
            key={`dot-${deg}`}
            cx="0"
            cy="-34"
            r="1.15"
            fill="#fde68a"
            transform={`rotate(${deg + 9})`}
          />
        ))}
    </svg>
  );
}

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
            {/* Tâm mặt trời 12 cánh Đông Sơn */}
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

            {/* Các vòng tròn đồng tâm mảnh */}
            <circle cx="0" cy="0" r="64" strokeWidth="1.1" />
            <circle cx="0" cy="0" r="76" strokeWidth="0.8" strokeDasharray="3 5" />
            <circle cx="0" cy="0" r="102" strokeWidth="1.1" />
            <circle cx="0" cy="0" r="148" strokeWidth="1.1" />
            <circle cx="0" cy="0" r="196" strokeWidth="1.15" />
            <circle cx="0" cy="0" r="228" strokeWidth="0.85" strokeDasharray="4 6" />

            {/* Vành răng cưa truyền thống */}
            {SAW_TEETH.map((deg) => (
              <path
                key={deg}
                d="M -3.5,-78 L 0,-96 L 3.5,-78"
                strokeWidth="0.85"
                transform={`rotate(${deg})`}
              />
            ))}

            {/* Vành chim Lạc bay */}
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

            {/* Vành họa tiết chấm tròn tiếp tuyến ngoài */}
            {OUTER_DOTS.map((deg) => (
              <circle
                key={deg}
                cx="0"
                cy="-172"
                r="2.1"
                fill="#f6d98e"
                fillOpacity="0.35"
                stroke="none"
                transform={`rotate(${deg})`}
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Chùm pháo hoa nét mảnh ánh vàng kim ở khoảng trời tối 2 bên */}
      <FineFirework className="fw-left-main" rays={22} scale={1} />
      <FineFirework className="fw-left-sub" rays={16} scale={0.72} />
      <FineFirework className="fw-right-main" rays={22} scale={1.05} />
      <FineFirework className="fw-right-sub" rays={16} scale={0.76} />
    </div>
  );
}
