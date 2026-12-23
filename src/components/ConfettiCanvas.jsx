import { useEffect, useRef } from "react";

const FOIL_COLORS = ["#fde047", "#f59e0b", "#fef08a", "#fb7185", "#ef4444", "#38bdf8", "#ffffff"];
const PETAL_COLORS = ["#fde047", "#facc15", "#fda4af", "#fb7185"];
const STREAMER_COLORS = ["#fde047", "#f59e0b", "#ef4444", "#fb7185", "#fef3c7"];
const SPARKLE_COLORS = ["#fef9c3", "#fde047", "#ffffff", "#f6c96c"];

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function createAmbientParticle(width, height, randomY = false) {
  const roll = Math.random();
  const kind = roll < 0.42 ? "petal" : roll < 0.74 ? "sparkle" : "ribbon";
  const color =
    kind === "petal" ? pick(PETAL_COLORS) : kind === "sparkle" ? pick(SPARKLE_COLORS) : pick(FOIL_COLORS);

  return {
    kind,
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -20,
    size: kind === "ribbon" ? 8 + Math.random() * 6 : kind === "petal" ? 6 + Math.random() * 5 : 4 + Math.random() * 4,
    vx: (Math.random() - 0.5) * 0.7,
    vy: kind === "sparkle" ? 0.5 + Math.random() * 0.8 : 0.85 + Math.random() * 1.25,
    gravity: 0,
    drag: 0.996,
    swayAmp: 0.4 + Math.random() * 0.6,
    swayFreq: 0.018 + Math.random() * 0.02,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.05,
    tilt: Math.random() * Math.PI * 2,
    vTilt: 0.045 + Math.random() * 0.055,
    color,
    alpha: kind === "sparkle" ? 0.5 + Math.random() * 0.45 : 0.72 + Math.random() * 0.25,
    twinkle: kind === "sparkle",
    life: 1,
    decay: 0,
  };
}

function createBurstParticle(x, y, angle, speed, kind) {
  const color =
    kind === "streamer"
      ? pick(STREAMER_COLORS)
      : kind === "petal"
        ? pick(PETAL_COLORS)
        : kind === "sparkle"
          ? pick(SPARKLE_COLORS)
          : pick(FOIL_COLORS);

  const size =
    kind === "streamer"
      ? 14 + Math.random() * 12
      : kind === "ribbon"
        ? 9 + Math.random() * 7
        : kind === "petal"
          ? 7 + Math.random() * 6
          : 5 + Math.random() * 5;

  return {
    kind,
    x,
    y,
    size,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    gravity: kind === "sparkle" ? 0.045 : kind === "petal" ? 0.08 : 0.125,
    drag: kind === "streamer" ? 0.976 : 0.982,
    swayAmp: kind === "streamer" ? 0.85 : 0.55 + Math.random() * 0.65,
    swayFreq: 0.03 + Math.random() * 0.03,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.2,
    tilt: Math.random() * Math.PI * 2,
    vTilt: 0.09 + Math.random() * 0.11,
    color,
    alpha: 0.98,
    twinkle: kind === "sparkle",
    life: 1,
    decay: kind === "streamer" ? 0.0022 : 0.0024 + Math.random() * 0.0018,
  };
}

function drawFourPointStar(ctx, r) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : r * 0.26;
    const a = (i * Math.PI) / 4;
    if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
    else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fill();
}

function drawParticle(ctx, p, frame) {
  const flutter = Math.cos(p.tilt);
  const twinkleAlpha = p.twinkle ? 0.45 + 0.55 * Math.sin(frame * 0.14 + p.phase) : 1;
  const alpha = Math.max(0, p.alpha * p.life * twinkleAlpha);
  if (alpha <= 0.01) return;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = p.color;

  if (p.kind === "sparkle") {
    drawFourPointStar(ctx, p.size);
    ctx.globalAlpha = alpha * 0.35;
    ctx.beginPath();
    ctx.arc(0, 0, p.size * 1.15, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.kind === "streamer") {
    const half = p.size;
    const wave = Math.sin(frame * 0.14 + p.phase) * 5;
    ctx.strokeStyle = p.color;
    ctx.lineWidth = 2.6 + Math.abs(flutter) * 1.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-half, 0);
    ctx.bezierCurveTo(-half * 0.35, -6 + wave, half * 0.35, 6 - wave, half, 0);
    ctx.stroke();
  } else if (p.kind === "petal") {
    ctx.scale(1, 0.42 + 0.58 * Math.abs(flutter));
    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.bezierCurveTo(p.size * 0.95, -p.size * 0.45, p.size * 0.78, p.size * 0.7, 0, p.size);
    ctx.bezierCurveTo(-p.size * 0.78, p.size * 0.7, -p.size * 0.95, -p.size * 0.45, 0, -p.size);
    ctx.fill();
  } else {
    ctx.scale(1, 0.25 + 0.75 * Math.abs(flutter));
    const w = p.size * 1.25;
    const h = p.size * 0.52;
    ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.globalAlpha = alpha * (flutter > 0 ? 0.55 : 0.2);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(-w * 0.4, -h * 0.32, w * 0.8, h * 0.28);
  }

  ctx.restore();
}

export default function ConfettiCanvas({ burstTrigger }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const sizeRef = useRef({ w: 0, h: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      const w = canvas.parentElement?.clientWidth || window.innerWidth;
      const h = canvas.parentElement?.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      sizeRef.current = { w, h };
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    if (particlesRef.current.length === 0) {
      const { w, h } = sizeRef.current;
      for (let i = 0; i < 54; i++) {
        particlesRef.current.push(createAmbientParticle(w, h, true));
      }
    }
    window.addEventListener("resize", resize);

    let raf;
    let frame = 0;
    const loop = () => {
      frame++;
      const { w, h } = sizeRef.current;
      ctx.clearRect(0, 0, w, h);

      if (frame % 9 === 0 && particlesRef.current.length < 56) {
        particlesRef.current.push(createAmbientParticle(w, h, false));
      }

      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx + Math.sin(frame * p.swayFreq + p.phase) * p.swayAmp;
        p.y += p.vy;
        p.rot += p.vRot;
        p.tilt += p.vTilt;
        p.life -= p.decay;

        if (p.y > h + 32 || p.life <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }
        drawParticle(ctx, p, frame);
      }
      raf = requestAnimationFrame(loop);
    };

    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    if (!burstTrigger) return;
    const { w, h } = sizeRef.current;
    const spawnWave = (ox, oy, count, angleBase, spread, speedMin, speedMax) => {
      for (let i = 0; i < count; i++) {
        const ang = angleBase + (Math.random() - 0.5) * spread;
        const spd = speedMin + Math.random() * (speedMax - speedMin);
        const r = Math.random();
        const kind = r < 0.24 ? "streamer" : r < 0.62 ? "ribbon" : r < 0.84 ? "petal" : "sparkle";
        particlesRef.current.push(createBurstParticle(ox, oy, ang, spd, kind));
      }
    };

    spawnWave(w * 0.5, h * 0.54, 110, -Math.PI / 2, Math.PI * 1.35, 5.5, 14.5);

    const t1 = setTimeout(() => {
      spawnWave(w * 0.16, h * 0.72, 55, -Math.PI * 0.32, 0.85, 7, 15.5);
      spawnWave(w * 0.84, h * 0.72, 55, -Math.PI * 0.68, 0.85, 7, 15.5);
    }, 180);

    const t2 = setTimeout(() => {
      for (let i = 0; i < 40; i++) {
        const kind = i % 3 === 0 ? "sparkle" : i % 2 === 0 ? "petal" : "ribbon";
        particlesRef.current.push(createBurstParticle(Math.random() * w, -12, Math.PI / 2, 1.8 + Math.random() * 2.5, kind));
      }
    }, 520);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [burstTrigger]);

  return <canvas ref={canvasRef} className="confetti-canvas" aria-hidden="true" />;
}
