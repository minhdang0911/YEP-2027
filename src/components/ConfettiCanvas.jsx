import { useEffect, useRef } from "react";

const COLORS = ["#fde047", "#f59e0b", "#fef3c7", "#cda06e", "#ffffff", "#fbbf24"];

export default function ConfettiCanvas({ burstTrigger }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const spawnAmbient = () => {
      if (particlesRef.current.length < 28) {
        particlesRef.current.push({
          x: Math.random() * canvas.width,
          y: -12,
          w: 4 + Math.random() * 5,
          h: 6 + Math.random() * 7,
          vx: (Math.random() - 0.5) * 0.9,
          vy: 1.0 + Math.random() * 1.4,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.08,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          alpha: 0.55 + Math.random() * 0.35,
        });
      }
    };

    let raf;
    let frame = 0;
    const loop = () => {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (frame % 12 === 0) spawnAmbient();

      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx + Math.sin(frame * 0.03 + i) * 0.35;
        p.y += p.vy;
        p.vy = Math.min(p.vy + (p.gravity || 0), 4.5);
        p.rot += p.vRot;

        if (p.y > canvas.height + 20) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.rot * 1.3)));
        ctx.restore();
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
    if (!burstTrigger || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const cx = canvas.width / 2;
    const cy = canvas.height * 0.52;

    for (let i = 0; i < 55; i++) {
      const ang = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const spd = 2.5 + Math.random() * 5.2;
      particlesRef.current.push({
        x: cx + (Math.random() - 0.5) * 40,
        y: cy,
        w: 5 + Math.random() * 6,
        h: 7 + Math.random() * 8,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        gravity: 0.08,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.16,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: 0.95,
      });
    }
  }, [burstTrigger]);

  return <canvas ref={canvasRef} className="confetti-canvas" aria-hidden="true" />;
}
