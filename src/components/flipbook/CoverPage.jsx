import { QRCodeCanvas } from "qrcode.react";
import heroTetDesktop from "../../assets/hero-tet-desktop.webp";
import bgTetGif from "../../assets/bg-tet-2027.webp";
import StylizedArrow from "./StylizedArrow";

export default function CoverPage({ table, guestGreeting, coverImage, qrUrl, onNext }) {
  return (
    <div className="standalone-cover-stage">
      <img src={heroTetDesktop} alt="" className="stage-ambient-img" aria-hidden="true" />
      <img src={bgTetGif} alt="" className="stage-ambient-gif" aria-hidden="true" />
      <div className="stage-ambient-vignette" />

      <div className="card-with-cue">
        <div className="standalone-cover-card">
          <img
            src={coverImage}
            alt={`Thiệp mời ${guestGreeting} - Bàn ${table}`}
            className="standalone-cover-img"
            decoding="sync"
            loading="eager"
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
