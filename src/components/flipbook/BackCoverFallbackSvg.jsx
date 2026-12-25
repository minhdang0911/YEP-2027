import ikyLogo from "../../assets/iky-logo-transparent.png";

export default function BackCoverFallbackSvg({ guestGreeting }) {
  return (
    <>
      <svg
        viewBox="0 0 608 764"
        className="backcover-svg"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="bcRoyalBg" cx="50%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#3c62b3" />
            <stop offset="55%" stopColor="#264385" />
            <stop offset="100%" stopColor="#182d5e" />
          </radialGradient>
          <pattern id="bcWaves" width="76" height="38" patternUnits="userSpaceOnUse">
            <circle cx="38" cy="38" r="36" fill="none" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1" />
            <circle cx="38" cy="38" r="26" fill="none" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1" />
            <circle cx="38" cy="38" r="16" fill="none" stroke="#ffffff" strokeOpacity="0.04" strokeWidth="1" />
          </pattern>
          <linearGradient id="bcGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f8e396" />
            <stop offset="50%" stopColor="#e5be62" />
            <stop offset="100%" stopColor="#c4943a" />
          </linearGradient>
        </defs>

        <rect width="608" height="764" fill="url(#bcRoyalBg)" />
        <rect width="608" height="764" fill="url(#bcWaves)" />
        <rect x="16" y="16" width="576" height="732" fill="none" stroke="#e5c16c" strokeWidth="1.5" />
        <rect x="22" y="22" width="564" height="720" fill="none" stroke="#e5c16c" strokeWidth="0.9" strokeOpacity="0.7" />
        <path d="M16 40 H40 V16 M592 40 H568 V16 M16 724 H40 V748 M592 724 H568 V748" stroke="#f8e396" strokeWidth="1.5" fill="none" />

        <g transform="translate(495, 295)" opacity="0.9">
          {Array.from({ length: 16 }, (_, i) => (
            <line
              key={i}
              x1="0"
              y1="14"
              x2="0"
              y2={i % 2 === 0 ? "50" : "36"}
              stroke="url(#bcGold)"
              strokeWidth="2.2"
              strokeLinecap="round"
              transform={`rotate(${i * 22.5})`}
            />
          ))}
        </g>

        {[
          [22, 225, 1],
          [586, 175, -1],
        ].map(([x, y, sx], i) => (
          <g key={i} transform={`translate(${x}, ${y}) scale(${sx}, 1)`} opacity="0.9">
            <path d="M0,0 Q45,18 96,30" stroke="#e5be62" strokeWidth="1.5" fill="none" />
            {[[25, 8], [48, 12], [68, 22], [86, 26]].map(([mx, my], j) => (
              <circle key={j} cx={mx} cy={my} r="4.5" fill="#f8e396" />
            ))}
          </g>
        ))}

        {[
          [78, 505],
          [530, 505],
        ].map(([cx, cy], idx) => (
          <path
            key={idx}
            d="M-26,6 C-26,-6 -10,-12 0,-4 C10,-14 26,-6 24,6 C32,12 22,22 0,20 C-22,22 -32,12 -26,6 Z"
            transform={`translate(${cx}, ${cy})`}
            fill="#1d356e"
            stroke="#e5be62"
            strokeWidth="1.8"
          />
        ))}

        {[
          [22, 742, 1],
          [586, 742, -1],
        ].map(([wx, wy, sx], idx) => (
          <g key={idx} transform={`translate(${wx}, ${wy}) scale(${sx}, 1)`} opacity="0.9">
            {[
              [28, -10, 28],
              [68, -22, 30],
              [112, -12, 26],
              [48, -38, 24],
              [92, -36, 22],
            ].map(([cx, cy, r], j) => (
              <g key={j}>
                <circle cx={cx} cy={cy} r={r} fill="#1b3a7a" stroke="#93c5fd" strokeWidth="1.8" />
                <circle cx={cx} cy={cy} r={r * 0.66} fill="none" stroke="#dbeafe" strokeWidth="1.5" />
                <circle cx={cx} cy={cy} r={r * 0.34} fill="none" stroke="#93c5fd" strokeWidth="1.4" />
              </g>
            ))}
          </g>
        ))}
      </svg>

      <div className="backcover-content">
        <img src={ikyLogo} alt="iKY" className="bc-logo" />
        <div className="bc-company">CÔNG TY CỔ PHẦN CÔNG NGHỆ TIỆN ÍCH THÔNG MINH</div>
        <div className="bc-kicker">TIỆC TẤT NIÊN 2026</div>
        <div className="bc-title">Trân Trọng Cảm Ơn</div>
        <div className="bc-divider" />
        <div className="bc-guest">Kính chúc {guestGreeting}</div>
        <p className="bc-message">
          Một năm mới An Khang – Thịnh Vượng – Vạn Sự Như Ý.
          <br />
          Sự hiện diện của Quý khách là niềm vinh hạnh lớn của chúng tôi!
        </p>
        <div className="bc-pill">Rất hân hạnh được đón tiếp!</div>
      </div>
    </>
  );
}
