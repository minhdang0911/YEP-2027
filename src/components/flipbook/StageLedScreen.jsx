import ledYepBg from "../../assets/led-yep-2027.webp";
import ikyLogo from "../../assets/iky-logo-transparent.png";

export default function StageLedScreen() {
  return (
    <div className="stage-led-overlay" aria-label="Màn hình LED Year End Party 2026">
      <img
        src={ledYepBg}
        alt=""
        className="led-bg-img"
        decoding="sync"
        loading="eager"
        draggable={false}
      />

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
        <div className="led-year-main">2026</div>
        <div className="led-date-sub">Ngày 20 tháng 01 năm 2027</div>
      </div>
    </div>
  );
}
