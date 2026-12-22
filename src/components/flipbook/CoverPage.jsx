import { QRCodeCanvas } from "qrcode.react";
import coverKM from "../../assets/cover-km.jpg";
import coverKA from "../../assets/cover-ka.jpg";
import heroTetDesktop from "../../assets/hero-tet-desktop.jpg";
import bgTetGif from "../../assets/bg-tet-2027.gif";
import StylizedArrow from "./StylizedArrow";

export default function CoverPage({ table, qrUrl, onNext }) {
  const coverSrc = table === "KA" ? coverKA : coverKM;

  return (
    <div className="standalone-cover-stage">
      <img src={heroTetDesktop} alt="" className="stage-ambient-img" aria-hidden="true" />
      <img src={bgTetGif} alt="" className="stage-ambient-gif" aria-hidden="true" />
      <div className="stage-ambient-vignette" />

      <div className="card-with-cue">
        <div className="standalone-cover-card">
          <img
            src={coverSrc}
            alt={`Thiệp mời Bàn ${table}`}
            className="standalone-cover-img"
            draggable={false}
          />
          <div className="cover-qr-slot">
            <QRCodeCanvas
              value={qrUrl}
              size={160}
              bgColor="#ffffff"
              fgColor="#0e1e44"
              level="M"
              style={{ width: "100%", height: "100%", display: "block" }}
            />
          </div>
        </div>

        <button type="button" className="card-side-cue right" onClick={onNext}>
          <span className="cue-text">Vuốt hoặc bấm lật →</span>
          <StylizedArrow direction="right" />
        </button>
      </div>
    </div>
  );
}
