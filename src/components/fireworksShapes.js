import ikyLogoUrl from "../assets/iky-logo-transparent.png";
import { getLandmarkPoints, getSloganWordPoints, getThankYouPoints, getYear2027Points } from "./fireworksLandmarks";
import { detonateZ121Shell } from "./fireworksZ121";

const WILLOW_COLORS = ["#fff4c2", "#ffd56b", "#f5a623", "#fde68a"];
const PALETTES = [
  ["#ff3b6b", "#ff85a1", "#fff4c2"],
  ["#8a5cff", "#c084fc", "#67e8f9"],
  ["#34d399", "#6ee7b7", "#fff4c2"],
  ["#fbbf24", "#fb7185", "#ffffff"],
  ["#38bdf8", "#a855f7", "#f472b6"],
];
const IKY_BRAND_SPARKS = ["#22b0ec", "#7c3aed", "#e11d8a", "#ffd56b", "#ffffff"];

let ikyImg = null;
let cachedIkyPoints = null;

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** Sample jittered firework star points from the REAL iKY PNG (no slogan, no ®). */
function getIkySparkPoints() {
  if (cachedIkyPoints) return cachedIkyPoints;
  if (typeof document === "undefined") return [];
  if (!ikyImg) { ikyImg = new Image(); ikyImg.src = ikyLogoUrl; }
  if (!ikyImg.complete || !ikyImg.naturalWidth) return [];

  const W = 220, H = 93;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  // Crop top 75px of 177x106 source to omit "bên bạn khi cần", then erase ®
  ctx.drawImage(ikyImg, 0, 0, ikyImg.naturalWidth, 75, 0, 0, W, H);
  ctx.clearRect(W * 0.91, H * 0.84, W * 0.1, H * 0.2);

  const img = ctx.getImageData(0, 0, W, H).data;
  const alphaAt = (px, py) => (px < 0 || py < 0 || px >= W || py >= H ? 0 : img[(py * W + px) * 4 + 3]);
  const pts = [];

  for (let y = 2; y < H - 2; y += 2) {
    for (let x = 2; x < W - 2; x += 2) {
      const idx = (y * W + x) * 4;
      if (img[idx + 3] < 130) continue;
      const isLetter = img[idx] > 205 && img[idx + 1] > 200 && img[idx + 2] > 205;
      const isRim = !isLetter && (alphaAt(x - 3, y) < 80 || alphaAt(x + 3, y) < 80 || alphaAt(x, y - 3) < 80 || alphaAt(x, y + 3) < 80);

      if (!isLetter && !isRim && Math.random() > 0.1) continue;
      if (isRim && Math.random() > 0.85) continue;

      const jx = x + (Math.random() - 0.5) * 2.2;
      const jy = y + (Math.random() - 0.5) * 2.2;
      const color = isLetter ? "#ffffff" : x < W * 0.36 ? "#38bdf8" : x < W * 0.67 ? "#c084fc" : "#f472b6";
      pts.push({ nx: (jx - W / 2) / (W / 2), ny: (jy - H / 2) / (W / 2), color, kind: isLetter ? "letter" : isRim ? "rim" : "fill" });
    }
  }
  cachedIkyPoints = pts;
  return pts;
}

if (typeof Image !== "undefined") { ikyImg = new Image(); ikyImg.src = ikyLogoUrl; }

function makeSpark(opts) {
  return { drag: 0.96, gravity: 0.05, alpha: 1, decay: 0.012, size: 1.8, twinkle: false, holdFrames: 0, split: false, phase: Math.random() * Math.PI * 2, ...opts };
}

function emitShapedBurst(state, rocket, w, h, pts, { halfW, haloColors, sizeFn, holdFn }) {
  state.blooms.push({ x: rocket.x, y: rocket.y, r: halfW * 1.15, color: "#ffd56b", alpha: 0.55 });
  for (let i = 0; i < 32; i++) {
    const ang = (i * Math.PI * 2) / 32 + (Math.random() - 0.5) * 0.1;
    const spd = 3.0 + Math.random() * 3.8;
    state.sparks.push(makeSpark({
      x: rocket.x, y: rocket.y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
      drag: 0.94, gravity: 0.045, decay: 0.018 + Math.random() * 0.008,
      color: haloColors[i % haloColors.length], size: 1.4, twinkle: true,
    }));
  }
  const k = 0.145;
  for (const pt of pts) {
    state.sparks.push(makeSpark({
      x: rocket.x, y: rocket.y,
      vx: pt.nx * halfW * k + (Math.random() - 0.5) * 0.11,
      vy: pt.ny * halfW * k + (Math.random() - 0.5) * 0.11,
      drag: 0.87, gravity: 0.02, holdFrames: holdFn(pt),
      decay: 0.016 + Math.random() * 0.009,
      color: pt.color, size: sizeFn(pt), twinkle: true, isSpecial: true,
    }));
  }
}

export function detonateLandmarkShell(state, rocket, w, h, key) {
  const pts = getLandmarkPoints(key);
  if (!pts.length) { detonateStandardShell(state, rocket, w, h); return; }
  emitShapedBurst(state, rocket, w, h, pts, {
    halfW: Math.min(138, Math.max(82, Math.min(w, h) * 0.165)),
    haloColors: ["#ffd56b", "#38bdf8", "#ff85a1"],
    sizeFn: () => 1.42,
    holdFn: () => 52,
  });
}

export function detonateYearShell(state, rocket, w, h) {
  const pts = getYear2027Points();
  if (!pts.length) { detonateStandardShell(state, rocket, w, h); return; }
  emitShapedBurst(state, rocket, w, h, pts, {
    halfW: Math.min(136, Math.max(80, Math.min(w, h) * 0.16)),
    haloColors: ["#ffd56b", "#fff4c2"],
    sizeFn: () => 1.45,
    holdFn: () => 46,
  });
}

export function detonateTextShell(state, rocket, w, h) {
  const isWord = rocket.style.startsWith("word:");
  const [, word, col, holdStr] = isWord ? rocket.style.split(":") : [];
  const pts = isWord ? getSloganWordPoints(word, col) : getThankYouPoints();
  if (!pts.length) { detonateStandardShell(state, rocket, w, h); return; }
  const halfW = isWord ? Math.min(108, Math.max(58, Math.min(w, h) * 0.125)) : Math.min(142, Math.max(88, Math.min(w, h) * 0.17));
  emitShapedBurst(state, rocket, w, h, pts, {
    halfW,
    haloColors: isWord ? [col, "#ffffff", "#ffd56b"] : ["#ffd56b", "#ff85a1"],
    sizeFn: () => (isWord ? 1.48 : 1.38),
    holdFn: () => (isWord ? Number(holdStr) || 54 : 46),
  });
}

export function detonateIkyShell(state, rocket, w, h) {
  const pts = getIkySparkPoints();
  if (!pts.length) { detonateStandardShell(state, rocket, w, h); return; }
  emitShapedBurst(state, rocket, w, h, pts, {
    halfW: Math.min(138, Math.max(82, Math.min(w, h) * 0.165)),
    haloColors: IKY_BRAND_SPARKS,
    sizeFn: (pt) => (pt.kind === "letter" ? 1.45 : pt.kind === "rim" ? 1.2 : 0.8),
    holdFn: (pt) => (pt.kind === "letter" ? 42 : 36),
  });
}

export function spawnCrossetteChildren(state, parent) {
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI * 2) / 6 + Math.random() * 0.35;
    const spd = 2.6 + Math.random() * 1.4;
    state.sparks.push(makeSpark({
      x: parent.x, y: parent.y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
      drag: 0.945, gravity: 0.05, decay: 0.02, color: parent.color, size: 1.6, twinkle: true,
    }));
  }
}

export function detonateStandardShell(state, rocket, w, h) {
  const scale = Math.min(1.32, Math.max(0.7, Math.min(w, h) / 700));
  const pal = pick(PALETTES);
  const style = rocket.style;
  state.blooms.push({ x: rocket.x, y: rocket.y, r: 90 * scale, color: pal[0], alpha: 0.72 });

  if (detonateZ121Shell(state, rocket, scale, pal, makeSpark)) return;

  if (style === "willow" || style === "goldRain") {
    const count = style === "goldRain" ? 115 : 88;
    for (let i = 0; i < count; i++) {
      const ang = (i * Math.PI * 2) / count + (Math.random() - 0.5) * 0.14;
      const spd = (style === "goldRain" ? 2.4 + Math.random() * 5.8 : 3.5 + Math.random() * 4.8) * scale;
      state.sparks.push(makeSpark({
        x: rocket.x, y: rocket.y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
        drag: 0.97, gravity: 0.078, decay: 0.0072 + Math.random() * 0.003,
        color: pick(WILLOW_COLORS), size: 1.55, twinkle: true,
      }));
    }
    return;
  }

  if (style === "flower5") {
    for (let i = 0; i < 85; i++) {
      const ang = (i * Math.PI * 2) / 85;
      const r = (4.2 + 2.4 * Math.cos(5 * ang)) * scale;
      state.sparks.push(makeSpark({
        x: rocket.x, y: rocket.y, vx: Math.cos(ang) * r, vy: Math.sin(ang) * r,
        drag: 0.958, gravity: 0.04, decay: 0.011, color: i % 5 === 0 ? "#fff4c2" : pal[0],
        size: 1.9, twinkle: true,
      }));
    }
    return;
  }

  if (style === "saturn") {
    const tilt = (Math.random() - 0.5) * 0.85;
    const cosT = Math.cos(tilt), sinT = Math.sin(tilt);
    for (let i = 0; i < 56; i++) {
      const a = (i * Math.PI * 2) / 56;
      const rx = Math.cos(a) * 6.8 * scale;
      const ry = Math.sin(a) * 2.3 * scale;
      state.sparks.push(makeSpark({
        x: rocket.x, y: rocket.y, vx: rx * cosT - ry * sinT, vy: rx * sinT + ry * cosT,
        drag: 0.958, gravity: 0.036, decay: 0.011, color: pal[1], size: 1.9, twinkle: true,
      }));
    }
    for (let i = 0; i < 36; i++) {
      const a = (i * Math.PI * 2) / 36;
      const spd = (1.5 + Math.random() * 1.8) * scale;
      state.sparks.push(makeSpark({
        x: rocket.x, y: rocket.y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
        drag: 0.955, gravity: 0.04, decay: 0.012, color: "#fff4c2", size: 1.8, twinkle: true,
      }));
    }
    return;
  }

  if (style === "crossette") {
    for (let i = 0; i < 15; i++) {
      const ang = (i * Math.PI * 2) / 15 + (Math.random() - 0.5) * 0.1;
      const spd = (5.6 + Math.random() * 1.4) * scale;
      state.sparks.push(makeSpark({
        x: rocket.x, y: rocket.y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
        drag: 0.966, gravity: 0.055, decay: 0.024, split: true,
        color: pal[i % pal.length], size: 2.3,
      }));
    }
    return;
  }

  if (style === "spiral") {
    for (let i = 0; i < 76; i++) {
      const ang = i * 0.4;
      const spd = (1.6 + (i / 76) * 5.8) * scale;
      state.sparks.push(makeSpark({
        x: rocket.x, y: rocket.y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
        drag: 0.96, gravity: 0.042, decay: 0.011, color: pal[i % pal.length], size: 1.85, twinkle: true,
      }));
    }
    return;
  }

  // Huge dense Peony / Storm stardust cloud
  const isStorm = style === "storm";
  const count = isStorm ? 125 : 95;
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const shell = Math.pow(Math.random(), 0.44);
    const spd = (1.6 + shell * (isStorm ? 7.2 : 5.6)) * scale;
    state.sparks.push(makeSpark({
      x: rocket.x, y: rocket.y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
      drag: 0.954, gravity: 0.042, decay: 0.01 + Math.random() * 0.004,
      color: shell < 0.34 ? "#fff4c2" : pick(pal), size: 1.85, twinkle: true,
    }));
  }
}
