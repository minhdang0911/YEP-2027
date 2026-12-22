import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import heroTetFrame from "../../assets/hero-tet-frame.webp";
import heroTetDesktop from "../../assets/hero-tet-desktop.webp";
import ConfettiCanvas from "../ConfettiCanvas";
import IkyLogoMark from "../IkyLogoMark";
import "./EnvelopeHero.css";
import "./EnvelopeCard.css";

const DATE_CHARS = "20.01.2027".split("");

export default function EnvelopeHero({ table, guestGreeting, onAudioStart, onComplete }) {
  const [isOpening, setIsOpening] = useState(false);
  const [burstCount, setBurstCount] = useState(0);

  const stageRef = useRef(null);
  const headerRef = useRef(null);
  const envelopeRef = useRef(null);
  const flapRef = useRef(null);
  const cardRef = useRef(null);
  const sealRef = useRef(null);
  const hintRef = useRef(null);
  const tlRef = useRef(null);

  useEffect(() => {
    if (!stageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.set(flapRef.current, { rotateX: 0, zIndex: 4 });
      gsap.set(cardRef.current, { y: 12, scale: 0.96, opacity: 1 });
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

      // Hiệu ứng nhấp nhô & lắc rõ hơn thu hút bấm mở thiệp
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

  useEffect(() => {
    return () => tlRef.current?.kill();
  }, []);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    setBurstCount((c) => c + 1);
    onAudioStart?.();

    gsap.killTweensOf(envelopeRef.current);
    gsap.set(envelopeRef.current, { rotation: 0, scale: 1 });

    const tl = gsap.timeline({ onComplete });
    tlRef.current = tl;

    tl.to([hintRef.current, sealRef.current], {
      opacity: 0,
      scale: 0.75,
      duration: 0.35,
      ease: "power2.in",
    })
      .to(
        flapRef.current,
        {
          rotateX: 180,
          duration: 0.75,
          ease: "power2.inOut",
          onUpdate: function () {
            if (this.progress() >= 0.45 && flapRef.current) {
              flapRef.current.style.zIndex = "1";
            }
          },
        },
        0.1
      )
      .to(cardRef.current, { y: -38, duration: 0.7, ease: "power2.out" }, 0.35)
      .to(headerRef.current, { opacity: 0.15, y: -16, duration: 0.9, ease: "power2.out" }, 1.05)
      .to(cardRef.current, { y: -148, scale: 1.12, duration: 1.4, ease: "power3.out" }, 1.05)
      .to(envelopeRef.current, { y: 62, duration: 1.4, ease: "power3.out" }, 1.05)
      .to(stageRef.current, { opacity: 0, duration: 0.55, ease: "power2.inOut" }, "+=2.0");
  };

  return (
    <div ref={stageRef} className="hero-invite-backdrop">
      <div className="hero-invite-card-frame">
        <picture className="hero-frame-picture">
          <source media="(orientation: portrait)" srcSet={heroTetFrame} />
          <img src={heroTetDesktop} alt="" className="hero-frame-bg" aria-hidden="true" />
        </picture>

        <ConfettiCanvas burstTrigger={burstCount} />

        <div className="hero-content-layer">
          <div ref={headerRef} className="hero-header-info">
            <div className="hero-event-tag">YEAR END PARTY 2026</div>
            <div className="hero-guest-script">{guestGreeting}</div>
            <div className="hero-ornament-line">
              <span />
              <i>✦</i>
              <span />
            </div>
            <div className="hero-animated-date" aria-label="20.01.2027">
              {DATE_CHARS.map((ch, idx) => (
                <span key={idx} className="date-char">
                  {ch}
                </span>
              ))}
            </div>
            <div className="hero-venue">NHÀ HÀNG TẤM PALACE</div>
          </div>

          <div
            className="envelope-container"
            onClick={handleOpen}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && handleOpen()}
            aria-label="Mở thiệp mời Tất Niên 2026"
          >
            <div ref={hintRef} className="tap-hint">
              Chạm để mở thiệp
            </div>

            <div ref={envelopeRef} className="luxury-envelope">
              <div className="env-back-panel" />

              <div ref={flapRef} className="env-flap-wrap">
                <svg viewBox="0 0 360 140" className="env-svg-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#264b99" />
                      <stop offset="100%" stopColor="#142b61" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 2,2 L 358,2 L 180,134 Z"
                    fill="url(#flapGrad)"
                    stroke="#cda06e"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div ref={cardRef} className="env-card">
                <div className="env-card-inner">
                  <div className="card-corner tl" />
                  <div className="card-corner tr" />
                  <div className="card-corner bl" />
                  <div className="card-corner br" />
                  <div className="card-org-logo">
                    <IkyLogoMark width={54} />
                  </div>
                  <div className="card-org">YEAR END PARTY 2026</div>
                  <div className="card-divider" />
                  <div className="card-kicker">TRÂN TRỌNG KÍNH MỜI</div>
                  <div className="card-name">{guestGreeting}</div>
                  <div className="card-meta">20/01/2027 • Nhà hàng Tấm Palace</div>
                  <div className="card-table-badge">Vị trí: Bàn {table}</div>
                </div>
              </div>

              <div className="env-front-pocket">
                <svg viewBox="0 0 360 240" className="env-svg-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="pocketGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1f418a" />
                      <stop offset="55%" stopColor="#152e66" />
                      <stop offset="100%" stopColor="#0c1d45" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 0,10 L 180,128 L 360,10 L 360,228 Q 360,240 348,240 L 12,240 Q 0,240 0,228 Z"
                    fill="url(#pocketGrad)"
                    stroke="#cda06e"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 0,236 L 142,104 M 360,236 L 218,104"
                    stroke="#cda06e"
                    strokeOpacity="0.3"
                    strokeWidth="1.2"
                  />
                </svg>
              </div>

              <div ref={sealRef} className="env-wax-seal">
                <IkyLogoMark width={38} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
