import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import EnvelopeHero from "../components/envelope/EnvelopeHero";
import InvitationFlipbook from "../components/InvitationFlipbook";

export default function CheckinPage() {
  const [searchParams] = useSearchParams();
  const rawTable = (searchParams.get("table") || "KM").toUpperCase();
  const table = rawTable === "KA" ? "KA" : "KM";
  const title = searchParams.get("title") || "";
  const name = searchParams.get("name") || "";

  const guestGreeting =
    [title.trim(), name.trim()].filter(Boolean).join(" ") || "Quý khách";

  const qrUrl = typeof window !== "undefined" ? window.location.href : `/checkin?table=${table}`;

  // "envelope" -> "book" (3-page flipbook)
  const [phase, setPhase] = useState("envelope");
  const audioRef = useRef(null);

  useEffect(() => {
    const hasGuest = Boolean(title.trim() || name.trim());
    document.title = hasGuest
      ? `Kính gửi ${guestGreeting} · Bàn ${table} - Tất Niên 2027 iKY`
      : `Thiệp Mời Tất Niên 2027 · Bàn ${table} - iKY`;
  }, [guestGreeting, table, title, name]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.75;

    const tryPlay = () => {
      const p = audio.play();
      if (p && typeof p.catch === "function") p.catch(() => { });
    };

    tryPlay();

    const unlock = () => {
      if (audio.paused) tryPlay();
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("keydown", unlock);
    };

    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("touchstart", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });

    return () => {
      audio.pause();
      audio.currentTime = 0;
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  const ensureAudio = () => {
    if (audioRef.current?.paused) {
      audioRef.current.play().catch(() => { });
    }
  };

  return (
    <div style={{ position: "relative", width: "100vw", height: "100dvh", overflow: "hidden", background: "#071024" }}>
      <audio ref={audioRef} src="/media/musicc.mp3" autoPlay loop preload="auto" />

      {phase === "envelope" && (
        <EnvelopeHero
          table={table}
          guestGreeting={guestGreeting}
          onAudioStart={ensureAudio}
          onComplete={() => setPhase("book")}
        />
      )}

      {phase === "book" && (
        <InvitationFlipbook
          table={table}
          guestGreeting={guestGreeting}
          qrUrl={qrUrl}
        />
      )}
    </div>
  );
}
