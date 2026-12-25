import { useEffect, useState } from "react";
import heroTetDesktop from "../../assets/hero-tet-desktop.webp";
import heroTetFrame from "../../assets/hero-tet-frame.webp";
import bgTetGif from "../../assets/bg-tet-2027.webp";
import HeroGalaOverlay from "../envelope/HeroGalaOverlay";
import ConfettiCanvas from "../ConfettiCanvas";
import FireworksCanvas from "../FireworksCanvas";
import StylizedArrow from "./StylizedArrow";
import BackCoverFallbackSvg from "./BackCoverFallbackSvg";
import "./BackCoverEffects.css";

export default function BackCoverPage({ guestGreeting, thanksImage, onPrev }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [thanksImage]);

  const showAdobeImage = Boolean(thanksImage && !imgFailed);

  return (
    <div className="standalone-cover-stage gala-card-stage">
      <picture className="hero-frame-picture" aria-hidden="true">
        <source media="(orientation: portrait)" srcSet={heroTetFrame} />
        <img src={heroTetDesktop} alt="" className="stage-ambient-img" draggable={false} />
      </picture>
      <img src={bgTetGif} alt="" className="stage-ambient-gif" aria-hidden="true" />
      <div className="stage-ambient-vignette" />
      <HeroGalaOverlay />
      <FireworksCanvas className="backcover-fireworks-canvas" allowThankYou clearCenter />
      <ConfettiCanvas />

      <div className="card-with-cue">
        <button type="button" className="card-side-cue left" onClick={onPrev}>
          <StylizedArrow direction="left" />
          <span className="cue-text">Xem lại sơ đồ</span>
        </button>

        <div className="standalone-backcover-card gala-gold-card">
          {showAdobeImage ? (
            <img
              src={thanksImage}
              alt={`Thư cảm ơn ${guestGreeting}`}
              className="standalone-cover-img"
              decoding="sync"
              loading="eager"
              draggable={false}
              onError={() => setImgFailed(true)}
            />
          ) : (
            <BackCoverFallbackSvg guestGreeting={guestGreeting} />
          )}
          <div className="gala-card-shimmer" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
