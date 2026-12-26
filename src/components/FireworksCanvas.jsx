import { useEffect, useRef } from "react";
import { spawnCometStep, spawnFanVolley, spawnRocket, stepAndDrawFireworks } from "./fireworksEngine";
import { LANDMARK_ORDER } from "./fireworksLandmarks";

const FINALE_PRESETS = [
  (st, w, h) => {
    spawnRocket(st, w, h, "left", "storm");
    spawnRocket(st, w, h, "right", "willow");
    spawnFanVolley(st, w, h, "peacock");
  },
  (st, w, h) => {
    spawnRocket(st, w, h, "left", "palm");
    spawnRocket(st, w, h, "top", "palm");
    spawnRocket(st, w, h, "right", "palm");
    spawnFanVolley(st, w, h, "w-lasers");
  },
  (st, w, h) => {
    spawnRocket(st, w, h, "left", "doublePetal");
    spawnRocket(st, w, h, "top", "kamuroAqua");
    spawnRocket(st, w, h, "right", "doublePetal");
    spawnFanVolley(st, w, h, "peacock");
  },
  (st, w, h) => {
    spawnRocket(st, w, h, "left", "flower5");
    spawnRocket(st, w, h, "top", "hollowRing");
    spawnRocket(st, w, h, "right", "saturn");
    spawnFanVolley(st, w, h, "x");
  },
  (st, w, h) => {
    spawnRocket(st, w, h, "left", "crossette");
    spawnRocket(st, w, h, "top", "fallingLeaves");
    spawnRocket(st, w, h, "right", "spiral");
    spawnFanVolley(st, w, h, "v");
  },
];

export default function FireworksCanvas({ burstTrigger = 0, className = "fireworks-canvas", allowThankYou = false, clearCenter = false }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ rockets: [], sparks: [], blooms: [] });
  const sizeRef = useRef({ w: 0, h: 0 });
  const lastSpecialRef = useRef(0);

  const trySpawnSpecial = (style = "iky", zone = "any") => {
    const st = stateRef.current;
    const now = Date.now();
    if (now - lastSpecialRef.current < 5500) return false;
    if (st.rockets.some((r) => r.style === "iky" || r.style === "thankYou" || r.style === "year2027" || r.style.startsWith("lm:") || r.style.startsWith("word:"))) return false;
    if (st.sparks.some((s) => s.isSpecial || s.isIky)) return false;
    lastSpecialRef.current = now;
    const { w, h } = sizeRef.current;
    if (style === "slogan") {
      // Bắn nối nhịp 4 từ BÊN -> BẠN -> KHI -> CẦN, đồng bộ thời gian giữ để bung tàn cùng lúc
      const slots = w < 760
        ? [[0.17, 0.105], [0.39, 0.105], [0.61, 0.105], [0.83, 0.105]]
        : [[0.15, 0.21], [0.24, 0.35], [0.76, 0.21], [0.85, 0.35]];
      const words = [["BÊN", "#38bdf8", 94], ["BẠN", "#c084fc", 75], ["KHI", "#f472b6", 56], ["CẦN", "#ffd56b", 38]];
      words.forEach(([txt, col, hold], idx) => {
        const t = setTimeout(() => {
          const cur = sizeRef.current;
          spawnRocket(st, cur.w, cur.h, "any", `word:${txt}:${col}:${hold}`, clearCenter, {
            tx: cur.w * slots[idx][0], ty: cur.h * slots[idx][1],
          });
        }, idx * 320);
        sloganTimersRef.current.push(t);
      });
      return true;
    }
    spawnRocket(st, w, h, zone, style, clearCenter);
    return true;
  };
  const sloganTimersRef = useRef([]);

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
    let landmarkIdx = 0;
    let specialStep = 0;
    const fanModes = ["peacock", "w-lasers", "x", "v"];
    const waveTimers = [];

    const fireCometWave = () => {
      const rev = presetIdx % 2 === 1;
      for (let i = 0; i < 7; i++) {
        waveTimers.push(setTimeout(() => {
          const { w, h } = sizeRef.current;
          if (stateRef.current.sparks.length < 740) spawnCometStep(stateRef.current, w, h, i / 6, rev);
        }, i * 85));
      }
    };

    const t0 = setTimeout(() => {
      const { w, h } = sizeRef.current;
      spawnRocket(stateRef.current, w, h, "left", "willow");
      spawnRocket(stateRef.current, w, h, "right", "flower5");
      spawnFanVolley(stateRef.current, w, h, "w-lasers");
    }, 80);

    // Show 1 crisp THANK YOU (on back cover) or iKY logo early, then cycle iKY / Landmarks / 2027 / THANK YOU
    const tIky = setTimeout(() => {
      trySpawnSpecial(allowThankYou ? "thankYou" : "iky", "any");
    }, allowThankYou ? 1200 : 1600);

    let finaleTimer;
    const scheduleFinale = () => {
      finaleTimer = setTimeout(() => {
        const { w, h } = sizeRef.current;
        if (stateRef.current.sparks.length < 720) {
          FINALE_PRESETS[presetIdx++ % FINALE_PRESETS.length](stateRef.current, w, h);
          if (presetIdx % 2 === 0) fireCometWave();
          const pickSpecial = () => {
            const slot = specialStep++ % 5;
            if (slot === 0) return "slogan";
            if (slot === 1) return `lm:${LANDMARK_ORDER[landmarkIdx++ % LANDMARK_ORDER.length]}`;
            if (slot === 2) return allowThankYou ? "thankYou" : "iky";
            if (slot === 3) return allowThankYou ? "iky" : `lm:${LANDMARK_ORDER[landmarkIdx++ % LANDMARK_ORDER.length]}`;
            return "year2027";
          };
          trySpawnSpecial(pickSpecial(), "any");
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
      waveTimers.forEach(clearTimeout);
      sloganTimersRef.current.forEach(clearTimeout);
      clearInterval(rocketInterval);
      clearInterval(fanInterval);
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [allowThankYou, clearCenter]);

  useEffect(() => {
    if (!burstTrigger) return;
    const { w, h } = sizeRef.current;
    // Bắn nối đuôi 1-2-3 khi vừa mở phong bì khớp nhịp nhạc
    spawnRocket(stateRef.current, w, h, "left", "goldRain");
    spawnFanVolley(stateRef.current, w, h, "peacock");
    const c1 = setTimeout(() => spawnRocket(stateRef.current, sizeRef.current.w, sizeRef.current.h, "right", "doublePetal"), 130);
    const c2 = setTimeout(() => spawnRocket(stateRef.current, sizeRef.current.w, sizeRef.current.h, "top", "palm"), 260);
    trySpawnSpecial(allowThankYou ? "thankYou" : "iky", "top");
    return () => { clearTimeout(c1); clearTimeout(c2); };
  }, [burstTrigger, allowThankYou]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
