import { useEffect, useState } from "react";
import heroTetDesktop from "../../assets/hero-tet-desktop.webp";
import bgTetGif from "../../assets/bg-tet-2027.webp";
import FireworksCanvas from "../FireworksCanvas";
import StylizedArrow from "./StylizedArrow";
import BackCoverFallbackSvg from "./BackCoverFallbackSvg";

export default function BackCoverPage({ guestGreeting, thanksImage, onPrev }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [thanksImage]);

  const showAdobeImage = Boolean(thanksImage && !imgFailed);

  return (
    <div className="standalone-cover-stage">
      <img src={heroTetDesktop} alt="" className="stage-ambient-img" aria-hidden="true" />
      <img src={bgTetGif} alt="" className="stage-ambient-gif" aria-hidden="true" />
      <div className="stage-ambient-vignette" />
      <FireworksCanvas className="backcover-fireworks-canvas" />

      <div className="card-with-cue">
        <button type="button" className="card-side-cue left" onClick={onPrev}>
          <StylizedArrow direction="left" />
          <span className="cue-text">Xem lại sơ đồ</span>
        </button>

        <div className="standalone-backcover-card">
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
        </div>
      </div>
    </div>
  );
}
