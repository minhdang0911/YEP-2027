import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { findGuestById } from "../data/guests";
import { preloadImages } from "../utils/imagePreload";
import EnvelopeHero from "../components/envelope/EnvelopeHero";
import InvitationFlipbook from "../components/InvitationFlipbook";
import map01 from "../assets/map-01-desktop.webp";
import map02 from "../assets/map-02-desktop.webp";
import mobileMap01 from "../assets/map-01-mobile.webp";
import mobileMap02 from "../assets/map-02-mobile.webp";
import ledYepBg from "../assets/led-yep-2027.webp";
import ikyLogo from "../assets/iky-logo-transparent.png";
import heroTetDesktop from "../assets/hero-tet-desktop.webp";
import bgTetWebp from "../assets/bg-tet-2027.webp";

export default function CheckinPage() {
  const [searchParams] = useSearchParams();
  const rawTable = (searchParams.get("table") || "KM").toUpperCase();
  const table = rawTable === "KA" ? "KA" : "KM";

  const guestParam = searchParams.get("guest") || "";
  const matchedGuest = findGuestById(guestParam);

  const title = searchParams.get("title") || "";
  const name = searchParams.get("name") || "";

  const guestGreeting = matchedGuest
    ? matchedGuest.greeting
    : [title.trim(), name.trim()].filter(Boolean).join(" ") || "Quý khách";

  const guestId = matchedGuest ? matchedGuest.id : table === "KA" ? "kien-an" : "lipers";
  const coverImage = `/covers/${guestId}.webp`;
  const thanksImage = "/thanks/common.webp";
  const hasEmbeddedQr = matchedGuest ? Boolean(matchedGuest.hasEmbeddedQr) : true;

  const qrUrl =
    typeof window !== "undefined" ? window.location.href : `/checkin?table=${table}`;

  const [phase, setPhase] = useState("envelope");
  const audioRef = useRef(null);

  useEffect(() => {
    const hasGuest = Boolean(matchedGuest || title.trim() || name.trim());
    document.title = hasGuest
      ? `Kính gửi ${guestGreeting} · Bàn ${table} - Tất Niên 2026 iKY`
      : `Thiệp Mời Tất Niên 2026 · Bàn ${table} - iKY`;
  }, [matchedGuest, guestGreeting, table, title, name]);

  // Tải & giải mã sẵn toàn bộ ảnh của thiệp + sơ đồ bàn ngay khi vừa vào trang
  useEffect(() => {
    const isPortrait = window.matchMedia("(orientation: portrait)").matches;
    const mapSrc =
      table === "KA"
        ? isPortrait
          ? mobileMap02
          : map02
        : isPortrait
          ? mobileMap01
          : map01;

    preloadImages([coverImage, thanksImage, mapSrc, ledYepBg, ikyLogo, heroTetDesktop, bgTetWebp]);
  }, [coverImage, thanksImage, table]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.75;

    const cleanup = () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("touchend", unlock);
      window.removeEventListener("click", unlock);
      window.removeEventListener("keydown", unlock);
    };

    const tryPlay = () => {
      const p = audio.play();
      if (p && typeof p.then === "function") {
        p.then(cleanup).catch(() => { });
      } else if (!audio.paused) {
        cleanup();
      }
    };

    tryPlay();

    const unlock = () => {
      if (audio.paused) tryPlay();
      else cleanup();
    };

    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("touchstart", unlock, { passive: true });
    window.addEventListener("touchend", unlock, { passive: true });
    window.addEventListener("click", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });

    return () => {
      audio.pause();
      audio.currentTime = 0;
      cleanup();
    };
  }, []);

  const ensureAudio = () => {
    if (audioRef.current?.paused) {
      audioRef.current.play().catch(() => { });
    }
  };

  return (
    <div style={{ position: "relative", width: "100vw", height: "100dvh", overflow: "hidden", background: "#071024" }}>
      <audio ref={audioRef} src="/media/musiccc.mp3" autoPlay loop preload="auto" playsInline />

      {phase === "envelope" && (
        <EnvelopeHero
          table={table}
          guestGreeting={guestGreeting}
          coverImage={coverImage}
          qrUrl={qrUrl}
          hasEmbeddedQr={hasEmbeddedQr}
          onAudioStart={ensureAudio}
          onComplete={() => setPhase("book")}
        />
      )}

      {phase === "book" && (
        <InvitationFlipbook
          table={table}
          guestGreeting={guestGreeting}
          coverImage={coverImage}
          thanksImage={thanksImage}
          qrUrl={qrUrl}
          hasEmbeddedQr={hasEmbeddedQr}
        />
      )}
    </div>
  );
}
