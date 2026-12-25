import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import heroTetFrame from "../../assets/hero-tet-frame.webp";
import heroTetDesktop from "../../assets/hero-tet-desktop.webp";
import ConfettiCanvas from "../ConfettiCanvas";
import FireworksCanvas from "../FireworksCanvas";
import IkyLogoMark from "../IkyLogoMark";
import IkyQrCanvas from "../IkyQrCanvas";
import HeroGalaOverlay from "./HeroGalaOverlay";
import StylizedArrow from "../flipbook/StylizedArrow";
import { playEnvelopeOpenAnimation, setupInitialCardInEnvelope } from "./animateEnvelopeOpen";
import "./EnvelopeHero.css";
import "./EnvelopeCard.css";
import "../flipbook/FlipbookCovers.css";

const DATE_CHARS = "20.01.2027".split("");

export default function EnvelopeHero({
  table,
  guestGreeting,
  coverImage,
  qrUrl,
  onAudioStart,
  onComplete,
}) {
  const [isOpening, setIsOpening] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [burstCount, setBurstCount] = useState(0);

  const stageRef = useRef(null);
  const headerRef = useRef(null);
  const envelopeRef = useRef(null);
  const flapRef = useRef(null);
  const maskRef = useRef(null);
  const cardRef = useRef(null);
  const sealRef = useRef(null);
  const hintRef = useRef(null);
  const tlRef = useRef(null);
  const doneRef = useRef(false);
  const dragXRef = useRef(null);

  const finishToNext = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    gsap.to(stageRef.current, { opacity: 0, duration: 0.45, ease: "power2.inOut", onComplete });
  }, [onComplete]);

  useEffect(() => {
    if (!stageRef.current || !cardRef.current || !envelopeRef.current || !maskRef.current) return;
    const ctx = gsap.context(() => {
      gsap.set(flapRef.current, { rotateX: 0, zIndex: 4 });
      setupInitialCardInEnvelope(envelopeRef.current, maskRef.current, cardRef.current);
      gsap.set(sealRef.current, { scale: 1, opacity: 1 });
      gsap.set(hintRef.current, { opacity: 1, y: 0 });
      gsap.set(envelopeRef.current, { y: 0, opacity: 1 });
      gsap.set(headerRef.current, { opacity: 1, y: 0 });
      gsap.set(stageRef.current, { opacity: 1 });

      gsap.fromTo(
        ".date-char",
        { y: 12, opacity: 0, scale: 0.85 },
        { y: 0, opacity: 1, scale: 1, duration: 0.55, stagger: 0.055, ease: "back.out(1.7)" }
      );

      const idleTl = gsap.timeline({ repeat: -1, repeatDelay: 0.45 });
      idleTl
        .to(envelopeRef.current, { y: -10, scale: 1.03, rotation: -5, duration: 0.28, ease: "sine.inOut" })
        .to(envelopeRef.current, { y: -6, scale: 1.03, rotation: 5, duration: 0.24, ease: "sine.inOut" })
        .to(envelopeRef.current, { y: -10, scale: 1.02, rotation: -4, duration: 0.24, ease: "sine.inOut" })
        .to(envelopeRef.current, { y: -5, scale: 1.01, rotation: 3.2, duration: 0.22, ease: "sine.inOut" })
        .to(envelopeRef.current, { y: 0, scale: 1, rotation: 0, duration: 0.4, ease: "power2.out" });
    }, stageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => () => tlRef.current?.kill(), []);

  useEffect(() => {
    if (!isExpanded) return;
    const delay = 5000 + Math.random() * 3000;
    const timer = setTimeout(finishToNext, delay);
    const onKey = (e) => { if (e.key === "ArrowRight") finishToNext(); };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [isExpanded, finishToNext]);

  const handleOpen = () => {
    if (isOpening || !cardRef.current || !envelopeRef.current) return;
    setIsOpening(true);
    setBurstCount((c) => c + 1);
    onAudioStart?.();

    tlRef.current = playEnvelopeOpenAnimation({
      stageEl: stageRef.current,
      headerEl: headerRef.current,
      envelopeEl: envelopeRef.current,
      maskEl: maskRef.current,
      flapEl: flapRef.current,
      cardEl: cardRef.current,
      sealEl: sealRef.current,
      hintEl: hintRef.current,
      onExpanded: () => setIsExpanded(true),
    });
  };

  const onSwipeStart = (x) => { if (isExpanded) dragXRef.current = x; };
  const onSwipeEnd = (x) => {
    if (!isExpanded || dragXRef.current === null) return;
    const dx = x - dragXRef.current;
    dragXRef.current = null;
    if (dx < -48) finishToNext();
  };

  return (
    <div
      ref={stageRef}
      className="hero-invite-backdrop"
      onTouchStart={(e) => onSwipeStart(e.touches[0].clientX)}
      onTouchEnd={(e) => onSwipeEnd(e.changedTouches[0].clientX)}
      onMouseDown={(e) => onSwipeStart(e.clientX)}
      onMouseUp={(e) => onSwipeEnd(e.clientX)}
    >
      <div className="hero-invite-card-frame">
        <picture className="hero-frame-picture">
          <source media="(orientation: portrait)" srcSet={heroTetFrame} />
          <img src={heroTetDesktop} alt="" className="hero-frame-bg" aria-hidden="true" />
        </picture>
        <HeroGalaOverlay />
        <FireworksCanvas burstTrigger={burstCount} />
        <ConfettiCanvas burstTrigger={burstCount} />

        <div className="hero-content-layer">
          <div ref={headerRef} className="hero-header-info">
            <div className="hero-event-tag">YEAR END PARTY 2026</div>
            <div
              className={`hero-guest-script${
                guestGreeting.length > 22 ||
                (guestGreeting.length > 2 && guestGreeting === guestGreeting.toUpperCase())
                  ? " is-company-name"
                  : ""
              }`}
            >
              {guestGreeting}
            </div>
            <div className="hero-ornament-line"><span /><i>✦</i><span /></div>
            <div className="hero-animated-date" aria-label="20.01.2027">
              {DATE_CHARS.map((ch, idx) => <span key={idx} className="date-char">{ch}</span>)}
            </div>
            <div className="hero-venue">NHÀ HÀNG TẤM PALACE</div>
          </div>

          <div
            className="envelope-container"
            onClick={handleOpen}
            role={isOpening ? undefined : "button"}
            tabIndex={isOpening ? -1 : 0}
            onKeyDown={(e) => e.key === "Enter" && handleOpen()}
            aria-label="Mở thiệp mời Tất Niên 2026"
          >
            <div ref={hintRef} className="tap-hint">Chạm để mở thiệp</div>
            <div ref={envelopeRef} className="luxury-envelope">
              <div className="env-back-panel" />
              <div ref={flapRef} className="env-flap-wrap">
                <svg viewBox="0 0 360 140" className="env-svg-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#264b99" /><stop offset="100%" stopColor="#142b61" />
                    </linearGradient>
                  </defs>
                  <path d="M 2,2 L 358,2 L 180,134 Z" fill="url(#flapGrad)" stroke="#cda06e" strokeWidth="2.2" strokeLinejoin="round" />
                </svg>
              </div>

              <div ref={maskRef} className="env-card-pocket-mask">
                <div ref={cardRef} className={`env-invite-card${isExpanded ? " is-expanded" : ""}`}>
                  <div className="env-invite-surface">
                    <img src={coverImage} alt={`Thiệp mời ${guestGreeting} - Bàn ${table}`} className="standalone-cover-img" decoding="sync" loading="eager" draggable={false} />
                    <div className="cover-qr-slot">
                      <IkyQrCanvas value={qrUrl} size={360} marginModules={1.4} style={{ width: "100%", height: "100%", display: "block" }} />
                    </div>
                  </div>
                  {isExpanded && (
                    <button type="button" className="card-side-cue right" onClick={(e) => { e.stopPropagation(); finishToNext(); }}>
                      <span className="cue-text">Vuốt hoặc bấm lật →</span>
                      <StylizedArrow direction="right" />
                    </button>
                  )}
                </div>
              </div>

              <div className="env-front-pocket">
                <svg viewBox="0 0 360 240" className="env-svg-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="pocketGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1f418a" /><stop offset="55%" stopColor="#152e66" /><stop offset="100%" stopColor="#0c1d45" />
                    </linearGradient>
                  </defs>
                  <path d="M 0,10 L 180,128 L 360,10 L 360,228 Q 360,240 348,240 L 12,240 Q 0,240 0,228 Z" fill="url(#pocketGrad)" stroke="#cda06e" strokeWidth="2.2" strokeLinejoin="round" />
                  <path d="M 0,236 L 142,104 M 360,236 L 218,104" stroke="#cda06e" strokeOpacity="0.3" strokeWidth="1.2" />
                </svg>
              </div>
              <div ref={sealRef} className="env-wax-seal"><IkyLogoMark width={38} /></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
