import { useEffect, useRef } from "react";
import { spawnFanVolley, spawnRocket, stepAndDrawFireworks } from "./fireworksEngine";

const FINALE_PRESETS = [
  (st, w, h) => {
    spawnRocket(st, w, h, "left", "storm");
    spawnRocket(st, w, h, "right", "willow");
    spawnFanVolley(st, w, h, "w-lasers");
  },
  (st, w, h) => {
    spawnRocket(st, w, h, "left", "flower5");
    spawnRocket(st, w, h, "top", "goldRain");
    spawnRocket(st, w, h, "right", "saturn");
    spawnFanVolley(st, w, h, "x");
  },
  (st, w, h) => {
    spawnRocket(st, w, h, "left", "crossette");
    spawnRocket(st, w, h, "top", "peony");
    spawnRocket(st, w, h, "right", "spiral");
    spawnFanVolley(st, w, h, "v");
  },
];

export default function FireworksCanvas({ burstTrigger = 0, className = "fireworks-canvas" }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ rockets: [], sparks: [], blooms: [] });
  const sizeRef = useRef({ w: 0, h: 0 });
  const lastIkyRef = useRef(0);

  const trySpawnIky = (zone = "any") => {
    const st = stateRef.current;
    const now = Date.now();
    if (now - lastIkyRef.current < 5500) return false;
    if (st.rockets.some((r) => r.style === "iky")) return false;
    if (st.sparks.some((s) => s.isIky)) return false;
    lastIkyRef.current = now;
    const { w, h } = sizeRef.current;
    spawnRocket(st, w, h, zone, "iky");
    return true;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });

    const resize = () => {
      const w = canvas.parentElement?.clientWidth || window.innerWidth;
      const h = canvas.parentElement?.clientHeight || window.innerHeight;
      sizeRef.current = { w, h };
      canvas.width = w;
      canvas.height = h;
    };

    resize();
    window.addEventListener("resize", resize);

    let presetIdx = 0;
    let fanIdx = 0;
    const fanModes = ["w-lasers", "x", "v"];

    const t0 = setTimeout(() => {
      const { w, h } = sizeRef.current;
      spawnRocket(stateRef.current, w, h, "left", "willow");
      spawnRocket(stateRef.current, w, h, "right", "flower5");
      spawnFanVolley(stateRef.current, w, h, "w-lasers");
    }, 80);

    // Show 1 crisp iKY logo early, then periodically in finale waves (never 2 at once)
    const tIky = setTimeout(() => {
      trySpawnIky("any");
    }, 1600);

    let finaleTimer;
    const scheduleFinale = () => {
      finaleTimer = setTimeout(() => {
        const { w, h } = sizeRef.current;
        if (stateRef.current.sparks.length < 720) {
          FINALE_PRESETS[presetIdx++ % FINALE_PRESETS.length](stateRef.current, w, h);
          if (presetIdx % 2 === 1 || Math.random() < 0.55) {
            trySpawnIky("any");
          }
        }
        scheduleFinale();
      }, 4500 + Math.random() * 1500);
    };
    scheduleFinale();

    const rocketInterval = setInterval(() => {
      const { w, h } = sizeRef.current;
      if (stateRef.current.sparks.length < 520) {
        spawnRocket(stateRef.current, w, h);
      }
    }, 950);

    const fanInterval = setInterval(() => {
      const { w, h } = sizeRef.current;
      if (stateRef.current.sparks.length < 520) {
        spawnFanVolley(stateRef.current, w, h, fanModes[fanIdx++ % fanModes.length]);
      }
    }, 3000);

    let raf;
    let frame = 0;
    const loop = () => {
      frame++;
      const { w, h } = sizeRef.current;
      stepAndDrawFireworks(ctx, stateRef.current, w, h, frame);
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      clearTimeout(t0);
      clearTimeout(tIky);
      clearTimeout(finaleTimer);
      clearInterval(rocketInterval);
      clearInterval(fanInterval);
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    if (!burstTrigger) return;
    const { w, h } = sizeRef.current;
    spawnRocket(stateRef.current, w, h, "left", "goldRain");
    spawnRocket(stateRef.current, w, h, "right", "saturn");
    spawnFanVolley(stateRef.current, w, h, "w-lasers");
    trySpawnIky("top");
  }, [burstTrigger]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
