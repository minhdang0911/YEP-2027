import { detonateIkyShell, detonateLandmarkShell, detonateStandardShell, detonateTextShell, detonateYearShell, spawnCrossetteChildren } from "./fireworksShapes";

const STYLES = [
  "willow", "doublePetal", "palm", "flower5", "hollowRing",
  "saturn", "kamuroAqua", "crossette", "spiral", "fallingLeaves", "goldRain", "storm",
];
let styleCursor = 0;

export function spawnRocket(state, w, h, zone = "any", forceStyle = null, clearCenter = false, customTarget = null) {
  const isCompact = w < 760;
  const style = forceStyle || STYLES[styleCursor++ % STYLES.length];
  const isSpecial = style === "iky" || style === "thankYou" || style === "year2027" || style.startsWith("lm:") || style.startsWith("word:");

  let tx;
  let ty;
  if (customTarget) {
    tx = customTarget.tx;
    ty = customTarget.ty;
  } else {
    if (isSpecial && (style === "thankYou" || clearCenter)) {
      tx = isCompact ? w * 0.5 : zone === "left" ? w * 0.17 : zone === "right" ? w * 0.83 : w * (Math.random() < 0.5 ? 0.17 : 0.83);
    } else if (isSpecial) {
      tx = zone === "left" ? w * 0.22 : zone === "right" ? w * 0.78 : w * (isCompact ? 0.5 : Math.random() < 0.5 ? 0.22 : 0.78);
    } else if (zone === "left") {
      tx = w * (isCompact ? 0.14 + Math.random() * 0.22 : 0.1 + Math.random() * 0.24);
    } else if (zone === "right") {
      tx = w * (isCompact ? 0.64 + Math.random() * 0.22 : 0.66 + Math.random() * 0.24);
    } else if (zone === "top") {
      tx = w * (0.28 + Math.random() * 0.44);
    } else {
      const r = Math.random();
      tx = r < 0.42 ? w * (0.1 + Math.random() * 0.24) : r < 0.84 ? w * (0.66 + Math.random() * 0.24) : w * (0.32 + Math.random() * 0.36);
    }

    ty = isSpecial && (style === "thankYou" || clearCenter)
      ? h * (isCompact ? 0.115 : 0.25)
      : isSpecial
        ? h * (isCompact ? 0.2 : 0.24)
        : zone === "top"
          ? h * (0.1 + Math.random() * 0.14)
          : h * (0.13 + Math.random() * 0.26);
  }

  const sx = tx + (Math.random() - 0.5) * w * 0.08;
  const sy = h * 0.98;
  const gravity = 0.085;
  const frames = 30 + Math.random() * 10;

  state.rockets.push({
    x: sx, y: sy,
    vx: (tx - sx) / frames,
    vy: (ty - sy - 0.5 * gravity * frames * frames) / frames,
    gravity, framesLeft: frames, style,
  });
}

export function spawnCometStep(state, w, h, ratio, reverse = false) {
  const scale = Math.min(1.25, Math.max(0.7, h / 780));
  const r = reverse ? 1 - ratio : ratio;
  const ox = w * (0.14 + r * 0.72);
  const ang = -Math.PI * (0.72 - r * 0.44);
  const spd = (10.2 + Math.sin(r * Math.PI) * 2.4) * scale;
  state.sparks.push({
    x: ox, y: h * 0.98, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
    drag: 0.98, gravity: 0.082, alpha: 0.98, decay: 0.014,
    color: "#ffd56b", shiftColor: "#ffffff", shiftAt: 0.72,
    size: 2.2, twinkle: true, holdFrames: 0, split: false, phase: 0,
  });
}

export function spawnFanVolley(state, w, h, mode = "w-lasers") {
  const scale = Math.min(1.25, Math.max(0.7, h / 780));
  if (mode === "peacock") {
    for (const ox of [w * 0.22, w * 0.5, w * 0.78]) {
      for (let i = 0; i < 9; i++) {
        const ang = -Math.PI * 0.5 + (i / 8 - 0.5) * 0.86;
        for (const [spdMul, col] of [[0.68, "#a3e635"], [0.92, "#fb7185"], [1.14, "#60a5fa"]]) {
          const spd = (8.8 + Math.random() * 1.4) * scale * spdMul;
          state.sparks.push({
            x: ox, y: h * 0.98, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
            drag: 0.978, gravity: 0.082, alpha: 0.96, decay: 0.017,
            color: col, size: 1.65, twinkle: false, holdFrames: 0, split: false, phase: 0,
          });
        }
      }
    }
    return;
  }
  const sources =
    mode === "w-lasers"
      ? [
        { ox: w * 0.14, baseAng: -Math.PI * 0.36, spread: 0.42, rays: 7 },
        { ox: w * 0.27, baseAng: -Math.PI * 0.52, spread: 0.42, rays: 7 },
        { ox: w * 0.73, baseAng: -Math.PI * 0.48, spread: 0.42, rays: 7 },
        { ox: w * 0.86, baseAng: -Math.PI * 0.64, spread: 0.42, rays: 7 },
      ]
      : mode === "x"
        ? [
          { ox: w * 0.16, baseAng: -Math.PI * 0.33, spread: 0.48, rays: 10 },
          { ox: w * 0.84, baseAng: -Math.PI * 0.67, spread: 0.48, rays: 10 },
        ]
        : [
          { ox: w * 0.2, baseAng: -Math.PI * 0.5, spread: 0.62, rays: 11 },
          { ox: w * 0.8, baseAng: -Math.PI * 0.5, spread: 0.62, rays: 11 },
        ];

  for (const src of sources) {
    for (let i = 0; i < src.rays; i++) {
      const ratio = src.rays > 1 ? i / (src.rays - 1) - 0.5 : 0;
      const ang = src.baseAng + ratio * src.spread + (Math.random() - 0.5) * 0.02;
      const spd = (8.8 + Math.random() * 3.8) * scale;
      const color = i % 3 === 0 ? "#ff85a1" : i % 4 === 0 ? "#34d399" : i % 5 === 0 ? "#c084fc" : "#ffd56b";
      state.sparks.push({
        x: src.ox, y: h * 0.98, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
        drag: 0.98, gravity: 0.085, alpha: 0.96, decay: 0.015 + Math.random() * 0.004,
        color, size: 1.75, twinkle: false, holdFrames: 0, split: false, phase: 0,
      });
    }
  }
}

export function stepAndDrawFireworks(ctx, state, w, h, frame) {
  // Fade existing frame via destination-out (zero black ink, silky 150px trails!)
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  ctx.fillStyle = frame % 45 === 0 ? "rgba(0, 0, 0, 0.34)" : "rgba(0, 0, 0, 0.19)";
  ctx.fillRect(0, 0, w, h);
  ctx.restore();

  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  for (let i = state.blooms.length - 1; i >= 0; i--) {
    const b = state.blooms[i];
    b.alpha -= 0.06;
    if (b.alpha <= 0) { state.blooms.splice(i, 1); continue; }
    ctx.globalAlpha = b.alpha * 0.22;
    ctx.fillStyle = b.color;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#fff4c2";
  for (let i = state.rockets.length - 1; i >= 0; i--) {
    const r = state.rockets[i];
    r.vy += r.gravity;
    r.x += r.vx;
    r.y += r.vy;
    r.framesLeft -= 1;
    ctx.globalAlpha = 0.95;
    const tr = r.style === "palm" ? 2.4 : 1.5;
    ctx.fillRect(r.x - tr, r.y - tr, tr * 2, tr * 2);
    if (r.framesLeft <= 0) {
      if (r.style === "iky") detonateIkyShell(state, r, w, h);
      else if (r.style === "thankYou" || r.style.startsWith("word:")) detonateTextShell(state, r, w, h);
      else if (r.style === "year2027") detonateYearShell(state, r, w, h);
      else if (r.style.startsWith("lm:")) detonateLandmarkShell(state, r, w, h, r.style.slice(3));
      else detonateStandardShell(state, r, w, h);
      state.rockets.splice(i, 1);
    }
  }

  // Group sparks by color and draw one crisp batched fill per color (0 lag!)
  const buckets = Object.create(null);
  for (let i = state.sparks.length - 1; i >= 0; i--) {
    const s = state.sparks[i];
    s.vx *= s.drag;
    s.vy = s.vy * s.drag + s.gravity;
    s.x += s.vx + (s.swayAmp ? Math.sin(frame * s.swayFreq + s.phase) * s.swayAmp : 0);
    s.y += s.vy;
    if (s.holdFrames > 0) {
      s.holdFrames -= 1;
      // Bloom nhẹ ra ngoài như kim tuyến khi bắt đầu tan (tăng độ nghệ cho logo/chữ/địa danh)
      if (s.holdFrames === 0 && s.isSpecial) {
        s.vx += (Math.random() - 0.5) * 1.15;
        s.vy += (Math.random() - 0.5) * 0.85 - 0.12;
        s.drag = 0.935;
        s.gravity = 0.032;
      }
    } else {
      s.alpha -= s.decay;
    }

    if (s.alpha <= 0.03 || s.y > h + 30) {
      if (s.split && state.sparks.length < 760) spawnCrossetteChildren(state, s);
      state.sparks.splice(i, 1);
      continue;
    }
    const drawColor = s.shiftColor && s.alpha < (s.shiftAt || 0.58) ? s.shiftColor : s.color;
    (buckets[drawColor] ||= []).push(s);
  }

  for (const color in buckets) {
    const list = buckets[color];
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.92;
    for (let i = 0; i < list.length; i++) {
      const s = list[i];
      if (s.twinkle && s.holdFrames === 0) {
        if (s.isSpecial && (frame + i * 3) % 4 === 0) continue;
        if (!s.isSpecial && s.alpha < 0.7 && (frame + i) % 3 === 0) continue;
      }
      const d = s.size * Math.min(1, s.alpha + 0.25) * (s.isSpecial && s.holdFrames === 0 ? 1.15 : 1);
      ctx.fillRect(s.x - d, s.y - d, d * 2, d * 2);
    }
  }

  ctx.restore();
}
