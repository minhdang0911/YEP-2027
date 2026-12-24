import { ArrowUpRight, MapPin } from "lucide-react";
import ikyLogo from "../../assets/iky-logo-transparent.png";
import heroTetDesktop from "../../assets/hero-tet-desktop.webp";
import bgTetGif from "../../assets/bg-tet-2027.webp";
import StylizedArrow from "./StylizedArrow";

const TAM_PALACE_MAPS_URL =
  "https://www.google.com/maps/dir//T%E1%BA%A5m+Palace+-+Trung+T%C3%A2m+H%E1%BB%99i+Ngh%E1%BB%8B+%26+Y%E1%BA%BFn+Ti%E1%BB%87c,+191+%C4%90.+V%C3%A0nh+%C4%90ai+Trong,+An+L%E1%BA%A1c,+H%E1%BB%93+Ch%C3%AD+Minh+70000,+Vi%E1%BB%87t+Nam/@10.747676,106.5385912,13z/data=!4m18!1m8!3m7!1s0x31752dcd06e96c5f:0x9678b421ed0e39c5!2zVOG6pW0gUGFsYWNlIC0gVHJ1bmcgVMOibSBI4buZaSBOZ2jhu4sgJiBZ4bq_biBUaeG7h2M!8m2!3d10.747676!4d106.6148089!15sClVOaMOgIGjDoG5nIFThuqVtIFBhbGFjZSwgMTkxIMSQxrDhu51uZyBWw6BuaCDEkGFpIFRyb25nLCBBbiBM4bqhYywgQsOsbmggVMOibiwgVFAuSENNWlMiUW5ow6AgaMOgbmcgdOG6pW0gcGFsYWNlIDE5MSDEkcaw4budbmcgdsOgbmggxJFhaSB0cm9uZyBhbiBs4bqhYyBiw6xuaCB0w6JuIHRwIGhjbZIBC2V2ZW50X3ZlbnVlmgFEQ2k5RFFVbFJRVU52WkVOb2RIbGpSamx2VDI1T1dGcHJjRTFhVlUweFRsVTFVVmt3Y3pSamJtaHJVekZPVEU1c1JSQULgAQD6AQQIABAn!16s%2Fg%2F11dxrtdbz0!4m8!1m0!1m5!1m1!1s0x31752dcd06e96c5f:0x9678b421ed0e39c5!2m2!1d106.6148089!2d10.747676!3e0?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D";

export default function BackCoverPage({ guestGreeting, onPrev }) {
  return (
    <div className="standalone-cover-stage">
      <img src={heroTetDesktop} alt="" className="stage-ambient-img" aria-hidden="true" />
      <img src={bgTetGif} alt="" className="stage-ambient-gif" aria-hidden="true" />
      <div className="stage-ambient-vignette" />

      <div className="card-with-cue">
        <button type="button" className="card-side-cue left" onClick={onPrev}>
          <StylizedArrow direction="left" />
          <span className="cue-text">Xem lại sơ đồ</span>
        </button>

        {/* Bìa cuối thiết kế đồng bộ 100% style với Bìa đầu */}
        <div className="standalone-backcover-card">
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

            {/* Khung viền đôi góc vàng chuẩn bìa đầu */}
            <rect x="16" y="16" width="576" height="732" fill="none" stroke="#e5c16c" strokeWidth="1.5" />
            <rect x="22" y="22" width="564" height="720" fill="none" stroke="#e5c16c" strokeWidth="0.9" strokeOpacity="0.7" />
            {/* Góc vuông trang trí */}
            <path d="M16 40 H40 V16 M592 40 H568 V16 M16 724 H40 V748 M592 724 H568 V748" stroke="#f8e396" strokeWidth="1.5" fill="none" />

            {/* Pháo hoa vàng giống bìa đầu */}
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

            {/* Cành mai mảnh 2 bên giống bìa đầu */}
            <g transform="translate(22, 225)" opacity="0.9">
              <path d="M0,0 Q45,18 96,30" stroke="#e5be62" strokeWidth="1.5" fill="none" />
              {[[25, 8], [48, 12], [68, 22], [86, 26]].map(([mx, my], i) => (
                <circle key={i} cx={mx} cy={my} r="4.5" fill="#f8e396" />
              ))}
            </g>
            <g transform="translate(586, 175)" opacity="0.9">
              <path d="M0,0 Q-48,14 -96,26" stroke="#e5be62" strokeWidth="1.5" fill="none" />
              {[[-25, 7], [-48, 12], [-70, 20], [-88, 24]].map(([mx, my], i) => (
                <circle key={i} cx={mx} cy={my} r="4.5" fill="#f8e396" />
              ))}
            </g>

            {/* Đám mây vàng 2 bên */}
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

            {/* Sóng nước xanh trắng góc dưới trái & phải giống bìa đầu */}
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
            <div className="bc-footer-actions">
              <a
                href={TAM_PALACE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bc-maps-btn"
                onMouseDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
              >
                <MapPin size={14} />
                <span>Chỉ đường Tấm Palace</span>
                <ArrowUpRight size={14} />
              </a>
              <div className="bc-pill">Rất hân hạnh được đón tiếp!</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
