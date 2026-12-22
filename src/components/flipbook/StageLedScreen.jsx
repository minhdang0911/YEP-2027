import ledYepBg from "../../assets/led-yep-2027.webp";
import ikyLogo from "../../assets/iky-logo-transparent.png";

export default function StageLedScreen() {
  return (
    <div className="stage-led-overlay" aria-label="Màn hình LED Year End Party 2026">
      <svg
        viewBox="0 0 480 220"
        className="led-svg"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="ledGoldTitle" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff9d6" />
            <stop offset="50%" stopColor="#f6d16b" />
            <stop offset="100%" stopColor="#d4952a" />
          </linearGradient>
          <filter id="ledTextShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#2d0306" floodOpacity="0.85" />
          </filter>
        </defs>

        <image
          href={ledYepBg}
          x="0"
          y="0"
          width="480"
          height="220"
          preserveAspectRatio="xMidYMid slice"
        />

        <image
          href={ikyLogo}
          x="208"
          y="20"
          width="64"
          height="38"
          preserveAspectRatio="xMidYMid meet"
          filter="url(#ledTextShadow)"
        />

        <text
          x="240"
          y="96"
          textAnchor="middle"
          fill="url(#ledGoldTitle)"
          fontSize="26"
          fontWeight="800"
          fontFamily="Montserrat, system-ui, sans-serif"
          letterSpacing="1.8"
          filter="url(#ledTextShadow)"
        >
          YEAR END PARTY
        </text>

        <text
          x="240"
          y="142"
          textAnchor="middle"
          fill="url(#ledGoldTitle)"
          fontSize="44"
          fontWeight="800"
          fontFamily="Montserrat, system-ui, sans-serif"
          letterSpacing="4"
          filter="url(#ledTextShadow)"
        >
          2026
        </text>

        <text
          x="240"
          y="168"
          textAnchor="middle"
          fill="#fff7e6"
          fontSize="14.5"
          fontWeight="700"
          fontFamily="Playfair Display, Georgia, serif"
          fontStyle="italic"
          letterSpacing="1.5"
          filter="url(#ledTextShadow)"
        >
          Ngày 20 tháng 01 năm 2027
        </text>
      </svg>
    </div>
  );
}
