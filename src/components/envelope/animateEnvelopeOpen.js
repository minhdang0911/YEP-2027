import gsap from "gsap";

export function setupInitialCardInEnvelope(envelopeEl, maskEl, cardEl) {
  const envW = envelopeEl.offsetWidth || 440;
  const envH = envelopeEl.offsetHeight || 290;
  const maskH = maskEl.offsetHeight || window.innerHeight;
  const cardW = cardEl.offsetWidth || 400;
  const widthScale = (envW * 0.88) / cardW;

  gsap.set(maskEl, { zIndex: 2, overflow: "hidden" });
  gsap.set(cardEl, {
    xPercent: -50,
    yPercent: 0,
    top: maskH - envH * 0.84,
    y: 0,
    scale: widthScale,
    autoAlpha: 0,
  });
}

export function playEnvelopeOpenAnimation({
  stageEl,
  headerEl,
  envelopeEl,
  maskEl,
  flapEl,
  cardEl,
  sealEl,
  hintEl,
  onExpanded,
}) {
  gsap.killTweensOf(envelopeEl);
  gsap.set(envelopeEl, { y: 0, rotation: 0, scale: 1 });
  setupInitialCardInEnvelope(envelopeEl, maskEl, cardEl);
  gsap.set(cardEl, { autoAlpha: 1 });

  const envRect = envelopeEl.getBoundingClientRect();
  const envW = envelopeEl.offsetWidth || 440;
  const envH = envelopeEl.offsetHeight || 290;
  const cardW = cardEl.offsetWidth || 400;
  const cardH = cardEl.offsetHeight || 500;
  const envScale = (envW * 0.88) / cardW;
  const envDropY = envH * 0.34;
  const isCompactCue = window.innerWidth <= 920 || window.innerHeight > window.innerWidth;
  const targetViewportY = window.innerHeight / 2 - (isCompactCue ? 22 : 0);
  const finalY = (targetViewportY - cardH / 2) - (envRect.top + envH * 0.12 + envDropY);

  const tl = gsap.timeline();
  tl.to([hintEl, sealEl], { opacity: 0, scale: 0.72, duration: 0.32, ease: "power2.in" }, 0)
    .to(
      flapEl,
      {
        rotateX: 180,
        duration: 0.75,
        ease: "power2.inOut",
        onUpdate() {
          if (this.progress() >= 0.45 && flapEl) flapEl.style.zIndex = "1";
        },
      },
      0.1
    )
    .to(cardEl, { y: -envH * 0.42, scale: envScale, duration: 0.65, ease: "power2.out" }, 0.36)
    .to(headerEl, { opacity: 0, y: -24, duration: 0.75, ease: "power2.out" }, 1.0)
    .to(envelopeEl, { y: envDropY, duration: 0.85, ease: "power2.inOut" }, 1.0)
    .to(cardEl, { y: -envH * 1.1, scale: envScale, duration: 0.85, ease: "power2.inOut" }, 1.0)
    .call(() => {
      if (maskEl) {
        maskEl.style.zIndex = "10";
        maskEl.style.overflow = "visible";
      }
    }, null, 1.85)
    .to(
      stageEl?.querySelectorAll(".env-back-panel, .env-flap-wrap, .env-front-pocket"),
      { opacity: 0, duration: 0.65, ease: "power2.out" },
      1.88
    )
    .to(
      cardEl,
      { y: finalY, scale: 1, duration: 0.9, ease: "power3.out", onComplete: onExpanded },
      1.88
    );

  return tl;
}
