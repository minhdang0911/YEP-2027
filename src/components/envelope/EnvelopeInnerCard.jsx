import IkyLogoMark from "../IkyLogoMark";

const CORNER_POSITIONS = ["tl", "tr", "bl", "br"];

function CornerFiligree({ pos }) {
  return (
    <svg
      className={`card-filigree ${pos}`}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 26V7C2 4.24 4.24 2 7 2H26"
        stroke="#c59348"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M6 22V9.5C6 7.57 7.57 6 9.5 6H22"
        stroke="#d8b06a"
        strokeWidth="0.9"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />
      <polygon points="6,2 8.2,4.2 6,6.4 3.8,4.2" fill="#c59348" />
    </svg>
  );
}

export default function EnvelopeInnerCard({ guestGreeting, table, isRevealed }) {
  return (
    <div className={`env-card-inner${isRevealed ? " is-revealed" : ""}`}>
      <div className="card-inner-rim" aria-hidden="true" />
      <div className="card-watermark" aria-hidden="true" />
      <div className="card-foil-sheen" aria-hidden="true" />

      {CORNER_POSITIONS.map((pos) => (
        <CornerFiligree key={pos} pos={pos} />
      ))}

      <div className="card-crest-row">
        <span className="crest-line" />
        <span className="crest-diamond">✦</span>
        <div className="card-org-logo">
          <IkyLogoMark width={40} />
        </div>
        <span className="crest-diamond">✦</span>
        <span className="crest-line" />
      </div>

      <div className="card-host-company">CÔNG TY CỔ PHẦN CÔNG NGHỆ TIỆN ÍCH THÔNG MINH</div>
      <div className="card-kicker">TRÂN TRỌNG KÍNH MỜI</div>

      <div className="card-name-frame">
        <div className={`card-name${guestGreeting.length > 22 ? " is-long" : ""}`}>
          {guestGreeting}
        </div>
      </div>

      <div className="card-event-banner">
        <span className="card-event-sub">── ĐẾN THAM DỰ ──</span>
        <span className="card-event-title">Tiệc Tất Niên 2026</span>
      </div>

      <div className="card-meta">
        <span>17:00</span>
        <span className="meta-dot">•</span>
        <span>20.01.2027</span>
        <span className="meta-dot">•</span>
        <span>NHÀ HÀNG TẤM PALACE</span>
      </div>

      <div className="card-table-badge">
        <span className="badge-star">✦</span>
        <span>Vị trí: Bàn {table}</span>
        <span className="badge-star">✦</span>
      </div>
    </div>
  );
}
