import map01 from "../../assets/map-01-desktop.webp";
import map02 from "../../assets/map-02-desktop.webp";
import mobileMap01 from "../../assets/map-01-mobile.webp";
import mobileMap02 from "../../assets/map-02-mobile.webp";
import bgTetGif from "../../assets/bg-tet-2027.webp";
import StageLedScreen from "./StageLedScreen";
import TableHaloOverlay from "./TableHaloOverlay";
import StylizedArrow from "./StylizedArrow";

const LEGEND = [
  { code: "BGĐ", text: "Ban giám đốc" },
  { code: "KM", text: "Khách mời" },
  { code: "KA", text: "Công ty Kiến An" },
  { code: "QL", text: "Quản lý" },
  { code: "NV", text: "Nhân viên" },
];

export default function SeatingMapPage({ table, guestGreeting, onPrev, onNext }) {
  const desktopMapSrc = table === "KA" ? map02 : map01;
  const mobileMapSrc = table === "KA" ? mobileMap02 : mobileMap01;

  return (
    <div className="map-wrapper">
      <img src={bgTetGif} alt="" className="map-bg-gif" aria-hidden="true" draggable={false} />

      <div className="stage-guest-greeting">
        <span className="sgg-kicker">KÍNH GỬI</span>
        <span className="sgg-name">{guestGreeting}</span>
        <span className="sgg-table">VỊ TRÍ · BÀN {table}</span>
      </div>

      <div className="map-stage">
        <picture className="map-picture">
          <source media="(orientation: portrait)" srcSet={mobileMapSrc} />
          <img
            src={desktopMapSrc}
            alt={`Sơ đồ chỗ ngồi Tất Niên 2026 - Bàn ${table}`}
            className="map-image"
            decoding="sync"
            loading="eager"
            draggable={false}
          />
        </picture>
        <StageLedScreen />
        <TableHaloOverlay table={table} />
      </div>

      <div className="mobile-legend">
        <div className="mobile-legend-title">CHÚ THÍCH</div>
        <div className="mobile-legend-grid">
          {LEGEND.map((item) => (
            <div
              key={item.code}
              className={`mobile-legend-item ${item.code === table ? "highlight" : ""}`}
            >
              <span className="legend-code">{item.code}</span>
              <span className="legend-text">{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      <button type="button" className="map-edge-cue left" onClick={onPrev}>
        <StylizedArrow direction="left" />
        <span className="cue-text">Bìa thiệp</span>
      </button>

      <button type="button" className="map-edge-cue right" onClick={onNext}>
        <span className="cue-text">Lật trang cảm ơn</span>
        <StylizedArrow direction="right" />
      </button>
    </div>
  );
}
