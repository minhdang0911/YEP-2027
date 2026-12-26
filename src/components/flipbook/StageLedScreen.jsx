import ledYepBg from "../../assets/led-yep-2027.webp";
import ikyLogo from "../../assets/iky-logo-transparent.png";
import "./StageLedEffects.css";

export default function StageLedScreen() {
  return (
    <>
      <div className="stage-spotlight-layer" aria-hidden="true">
        <span className="stage-spot-beam left" />
        <span className="stage-spot-beam right" />
      </div>

      <div className="stage-led-overlay led-live" aria-label="Màn hình LED Year End Party 2026">
        <img
          src={ledYepBg}
          alt=""
          className="led-bg-img"
          decoding="sync"
          loading="eager"
          draggable={false}
        />
        <div className="led-pixel-grid" aria-hidden="true" />

        <div className="led-content-overlay">
          <img
            src={ikyLogo}
            alt="iKY"
            className="led-logo-img"
            decoding="sync"
            loading="eager"
            draggable={false}
          />
          <div className="led-title-main">YEAR END PARTY</div>
          <div className="led-year-main led-year-shine">2026</div>
          <div className="led-date-sub">Ngày 20 tháng 01 năm 2027</div>
        </div>

        <div className="led-sweep-sheen" aria-hidden="true" />
      </div>
    </>
  );
}
