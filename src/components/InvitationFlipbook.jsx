import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { preloadImages } from "../utils/imagePreload";
import map01 from "../assets/map-01-desktop.webp";
import map02 from "../assets/map-02-desktop.webp";
import mobileMap01 from "../assets/map-01-mobile.webp";
import mobileMap02 from "../assets/map-02-mobile.webp";
import ledYepBg from "../assets/led-yep-2027.webp";
import ikyLogo from "../assets/iky-logo-transparent.png";
import CoverPage from "./flipbook/CoverPage";
import SeatingMapPage from "./flipbook/SeatingMapPage";
import BackCoverPage from "./flipbook/BackCoverPage";
import "./InvitationFlipbook.css";
import "./flipbook/FlipbookCovers.css";
import "./flipbook/SeatingMapPage.css";

export default function InvitationFlipbook({ table, guestGreeting, coverImage, thanksImage, qrUrl, hasEmbeddedQr = false }) {
  const [pageIdx, setPageIdx] = useState(1); // Bắt đầu trực tiếp ở Sơ đồ (bìa thiệp đã mở từ phong bì)
  const [isFlipping, setIsFlipping] = useState(false);

  const pageRef = useRef(null);
  const isFlippingRef = useRef(false);
  const dragRef = useRef({ active: false, startX: 0, startY: 0, startAt: 0, lastDx: 0, lockedHorizontal: null });

  // Nối tiếp nửa sau của cú lật trang 3D từ màn mở phong bì sang Sơ đồ bàn
  useEffect(() => {
    if (!pageRef.current) return;
    isFlippingRef.current = true;
    setIsFlipping(true);
    gsap.fromTo(
      pageRef.current,
      { rotateY: 90, opacity: 0.25, scale: 0.95, transformOrigin: "right center" },
      {
        rotateY: 0,
        opacity: 1,
        scale: 1,
        duration: 0.36,
        ease: "power2.out",
        clearProps: "transform",
        onComplete: () => {
          isFlippingRef.current = false;
          setIsFlipping(false);
        },
      }
    );
  }, []);

  const ensurePageReady = (idx) => {
    if (idx === 0) return preloadImages([coverImage]);
    if (idx === 1) {
      const isPortrait = window.matchMedia("(orientation: portrait)").matches;
      const mapSrc = table === "KA" ? (isPortrait ? mobileMap02 : map02) : isPortrait ? mobileMap01 : map01;
      return preloadImages([mapSrc, ledYepBg, ikyLogo]);
    }
    if (idx === 2) return preloadImages([thanksImage]);
    return Promise.resolve();
  };

  const completeFlipTo = (nextIdx, dir) => {
    isFlippingRef.current = true;
    setIsFlipping(true);
    const readyPromise = ensurePageReady(nextIdx);

    gsap.to(pageRef.current, {
      rotateY: dir > 0 ? -90 : 90,
      opacity: 0.25,
      scale: 0.95,
      transformOrigin: dir > 0 ? "left center" : "right center",
      duration: 0.28,
      ease: "power2.in",
      onComplete: async () => {
        await readyPromise;
        setPageIdx(nextIdx);
        gsap.fromTo(
          pageRef.current,
          { rotateY: dir > 0 ? 90 : -90, opacity: 0.25, scale: 0.95, transformOrigin: dir > 0 ? "right center" : "left center" },
          {
            rotateY: 0,
            opacity: 1,
            scale: 1,
            duration: 0.38,
            ease: "power2.out",
            clearProps: "transform",
            onComplete: () => {
              isFlippingRef.current = false;
              setIsFlipping(false);
            },
          }
        );
      },
    });
  };

  const goToPage = (nextIdx) => {
    if (isFlippingRef.current || nextIdx < 0 || nextIdx > 2 || nextIdx === pageIdx) return;
    completeFlipTo(nextIdx, nextIdx > pageIdx ? 1 : -1);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") goToPage(pageIdx + 1);
      if (e.key === "ArrowLeft") goToPage(pageIdx - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Tự động lật từ sơ đồ bàn (trang 1) sang thư cảm ơn (trang 2) sau 20s
  useEffect(() => {
    if (pageIdx !== 1) return;
    const timer = setTimeout(() => {
      if (!isFlippingRef.current && !dragRef.current.active) {
        completeFlipTo(2, 1);
      }
    }, 20000);
    return () => clearTimeout(timer);
  }, [pageIdx]);

  const onDragStart = (clientX, clientY) => {
    if (isFlippingRef.current) return;
    dragRef.current = { active: true, startX: clientX, startY: clientY, startAt: Date.now(), lastDx: 0, lockedHorizontal: null };
  };

  const onDragMove = (clientX, clientY) => {
    const d = dragRef.current;
    if (!d.active || isFlippingRef.current || !pageRef.current) return;
    const dx = clientX - d.startX;
    const dy = clientY - d.startY;
    if (d.lockedHorizontal === null && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
      d.lockedHorizontal = Math.abs(dx) >= Math.abs(dy);
    }
    if (!d.lockedHorizontal) return;

    const blocked = (pageIdx === 0 && dx > 0) || (pageIdx === 2 && dx < 0);
    const effectiveDx = blocked ? dx * 0.18 : dx;
    d.lastDx = effectiveDx;
    const ratio = Math.max(-1, Math.min(1, effectiveDx / (window.innerWidth * 0.6)));

    gsap.set(pageRef.current, {
      rotateY: ratio * 55,
      scale: 1 - Math.abs(ratio) * 0.05,
      opacity: 1 - Math.abs(ratio) * 0.25,
      transformOrigin: effectiveDx < 0 ? "left center" : "right center",
    });
  };

  const onDragEnd = () => {
    const d = dragRef.current;
    if (!d.active) return;
    d.active = false;
    const quick = Date.now() - d.startAt < 280;
    if ((d.lastDx < -28 || (quick && d.lastDx < -16)) && pageIdx < 2) completeFlipTo(pageIdx + 1, 1);
    else if ((d.lastDx > 28 || (quick && d.lastDx > 16)) && pageIdx > 0) completeFlipTo(pageIdx - 1, -1);
    else if (pageRef.current) {
      gsap.to(pageRef.current, { rotateY: 0, scale: 1, opacity: 1, duration: 0.28, ease: "power2.out", clearProps: "transform" });
    }
  };

  return (
    <div
      className="book-viewport"
      onTouchStart={(e) => onDragStart(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchMove={(e) => onDragMove(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchEnd={onDragEnd}
      onTouchCancel={onDragEnd}
      onMouseDown={(e) => e.button === 0 && onDragStart(e.clientX, e.clientY)}
      onMouseMove={(e) => onDragMove(e.clientX, e.clientY)}
      onMouseUp={onDragEnd}
      onMouseLeave={onDragEnd}
    >
      <div ref={pageRef} className={`book-page-sheet${isFlipping ? " is-flipping" : ""}`}>
        {pageIdx === 0 && (
          <CoverPage
            table={table}
            guestGreeting={guestGreeting}
            coverImage={coverImage}
            qrUrl={qrUrl}
            hasEmbeddedQr={hasEmbeddedQr}
            onNext={() => goToPage(1)}
          />
        )}
        {pageIdx === 1 && (
          <SeatingMapPage
            table={table}
            guestGreeting={guestGreeting}
            onPrev={() => goToPage(0)}
            onNext={() => goToPage(2)}
          />
        )}
        {pageIdx === 2 && (
          <BackCoverPage
            table={table}
            guestGreeting={guestGreeting}
            thanksImage={thanksImage}
            onPrev={() => goToPage(1)}
          />
        )}
      </div>
    </div>
  );
}
