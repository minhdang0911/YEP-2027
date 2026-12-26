import IkyQrCanvas from "../IkyQrCanvas";
import heroTetDesktop from "../../assets/hero-tet-desktop.webp";
import heroTetFrame from "../../assets/hero-tet-frame.webp";
import bgTetGif from "../../assets/bg-tet-2027.webp";
import HeroGalaOverlay from "../envelope/HeroGalaOverlay";
import ConfettiCanvas from "../ConfettiCanvas";
import FireworksCanvas from "../FireworksCanvas";
import StylizedArrow from "./StylizedArrow";
import "./BackCoverEffects.css";

export default function CoverPage({ table, guestGreeting, coverImage, qrUrl, hasEmbeddedQr = false, onNext }) {
  return (
    <div className="standalone-cover-stage gala-card-stage">
      <picture className="hero-frame-picture" aria-hidden="true">
        <source media="(orientation: portrait)" srcSet={heroTetFrame} />
        <img src={heroTetDesktop} alt="" className="stage-ambient-img" draggable={false} />
      </picture>
      <img src={bgTetGif} alt="" className="stage-ambient-gif" aria-hidden="true" />
      <div className="stage-ambient-vignette" />
      <HeroGalaOverlay />
      <FireworksCanvas className="backcover-fireworks-canvas" clearCenter />
      <ConfettiCanvas />

      <div className="card-with-cue">
        <div className="standalone-cover-card gala-gold-card">
          <img
            src={coverImage}
            alt={`Thiệp mời ${guestGreeting} - Bàn ${table}`}
            className="standalone-cover-img"
            decoding="sync"
            loading="eager"
            draggable={false}
          />

          {!hasEmbeddedQr && (
            <div className="cover-qr-slot">
              <IkyQrCanvas
                value={qrUrl}
                size={360}
                marginModules={1.4}
                style={{ width: "100%", height: "100%", display: "block" }}
              />
            </div>
          )}
          <div className="gala-card-shimmer" aria-hidden="true" />
        </div>

        <button type="button" className="card-side-cue right" onClick={onNext}>
          <span className="cue-text">Vuốt hoặc bấm lật →</span>
          <StylizedArrow direction="right" />
        </button>
      </div>
    </div>
  );
}
