const LEAF_COLORS = ["#fb7185", "#f43f5e", "#ffd56b", "#fde68a"];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** Z121 DIFF 2025 aerial styles: Double-Petal, Palm Tree, Hollow Ring, Kamuro-Aqua, Falling Leaves. */
export function detonateZ121Shell(state, rocket, scale, pal, makeSpark) {
  const { style, x, y } = rocket;

  if (style === "doublePetal") {
    const outerStart = pal[0] === "#34d399" ? "#34d399" : "#f8fafc";
    const outerShift = pal[0] === "#34d399" ? "#f472b6" : "#c084fc";
    for (let i = 0; i < 64; i++) {
      const a = (i * Math.PI * 2) / 64 + (Math.random() - 0.5) * 0.08;
      const spd = (5.2 + Math.random() * 1.4) * scale;
      state.sparks.push(makeSpark({
        x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
        drag: 0.958, gravity: 0.04, decay: 0.011,
        color: outerStart, shiftColor: outerShift, shiftAt: 0.56, size: 1.85, twinkle: true,
      }));
    }
    for (let i = 0; i < 32; i++) {
      const a = (i * Math.PI * 2) / 32;
      const spd = (2.4 + Math.random() * 0.8) * scale;
      state.sparks.push(makeSpark({
        x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
        drag: 0.946, gravity: 0.036, decay: 0.012,
        color: pal[1] || "#ffd56b", size: 1.75, twinkle: true,
      }));
    }
    return true;
  }

  if (style === "palm") {
    const fronds = 8;
    for (let f = 0; f < fronds; f++) {
      const a = (f * Math.PI * 2) / fronds + (Math.random() - 0.5) * 0.14;
      for (let k = 0; k < 6; k++) {
        const spd = (2.5 + k * 0.62) * scale;
        state.sparks.push(makeSpark({
          x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
          drag: 0.962, gravity: 0.072, decay: 0.011 + k * 0.001,
          color: k > 3 ? "#ffffff" : "#ffd56b", size: k > 3 ? 2.1 : 1.7, twinkle: true,
        }));
      }
    }
    return true;
  }

  if (style === "hollowRing") {
    const ringCol = Math.random() < 0.5 ? "#c084fc" : "#86efac";
    for (let i = 0; i < 44; i++) {
      const a = (i * Math.PI * 2) / 44;
      const spd = (4.8 + (Math.random() - 0.5) * 0.25) * scale;
      state.sparks.push(makeSpark({
        x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
        drag: 0.956, gravity: 0.038, decay: 0.012, color: ringCol, size: 1.95, twinkle: true,
      }));
    }
    for (let i = 0; i < 22; i++) {
      const a = (i * Math.PI * 2) / 22;
      const spd = 2.4 * scale;
      state.sparks.push(makeSpark({
        x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
        drag: 0.952, gravity: 0.038, decay: 0.013, color: "#fff4c2", size: 1.5, twinkle: true,
      }));
    }
    return true;
  }

  if (style === "kamuroAqua") {
    for (let i = 0; i < 72; i++) {
      const a = (i * Math.PI * 2) / 72 + (Math.random() - 0.5) * 0.14;
      const spd = (2.6 + Math.random() * 5.2) * scale;
      state.sparks.push(makeSpark({
        x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
        drag: 0.974, gravity: 0.075, decay: 0.0075 + Math.random() * 0.003,
        color: "#ffd56b", shiftColor: "#e2e8f0", shiftAt: 0.62, size: 1.55, twinkle: true,
      }));
    }
    for (let i = 0; i < 24; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = (1.8 + Math.random() * 3.8) * scale;
      state.sparks.push(makeSpark({
        x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
        drag: 0.954, gravity: 0.042, decay: 0.01 + Math.random() * 0.004,
        color: "#22d3ee", size: 1.9, twinkle: true,
      }));
    }
    return true;
  }

  if (style === "fallingLeaves") {
    for (let i = 0; i < 44; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = (1.8 + Math.random() * 2.4) * scale;
      state.sparks.push(makeSpark({
        x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
        drag: 0.93, gravity: 0.025, decay: 0.0075 + Math.random() * 0.003,
        color: pick(LEAF_COLORS), size: 2.0, twinkle: true, swayAmp: 0.55, swayFreq: 0.09,
      }));
    }
    return true;
  }

  return false;
}
