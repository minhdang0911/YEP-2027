function linePts(x1, y1, x2, y2, color, step = 0.042) {
  const dist = Math.hypot(x2 - x1, y2 - y1);
  const n = Math.max(2, Math.round(dist / step));
  const out = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    out.push({
      nx: x1 + (x2 - x1) * t + (Math.random() - 0.5) * 0.012,
      ny: y1 + (y2 - y1) * t + (Math.random() - 0.5) * 0.012,
      color,
    });
  }
  return out;
}

function arcPts(cx, cy, r, a0, a1, color, step = 0.04) {
  const len = Math.abs(a1 - a0) * r;
  const n = Math.max(4, Math.round(len / step));
  const out = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    out.push({
      nx: cx + Math.cos(a) * r + (Math.random() - 0.5) * 0.01,
      ny: cy + Math.sin(a) * r + (Math.random() - 0.5) * 0.01,
      color,
    });
  }
  return out;
}

function buildFromSpecs(lines = [], arcs = []) {
  const pts = [];
  for (const [x1, y1, x2, y2, col, step] of lines) pts.push(...linePts(x1, y1, x2, y2, col, step));
  for (const [cx, cy, r, a0, a1, col, step] of arcs) pts.push(...arcPts(cx, cy, r, a0, a1, col, step));
  return pts;
}

// 5 biểu tượng TP.HCM nổi bật + 2 Di sản thế giới VN (xuất hiện lâu lâu xen kẽ)
export const LANDMARK_ORDER = [
  "landmark81",
  "bitexco",
  "benThanh",
  "dinhDocLap",
  "benNhaRong",
  "landmark81",
  "hue",
  "bitexco",
  "haLong",
];

const LANDMARK_BUILDERS = {
  landmark81: () => buildFromSpecs([
    [-0.44, 0.58, 0.44, 0.58, "#38bdf8"],
    // Cụm tháp chụm ống tre giật cấp đối xứng
    [-0.3, 0.58, -0.3, 0.14, "#67e8f9"], [-0.3, 0.14, -0.2, 0.14, "#67e8f9"],
    [-0.2, 0.58, -0.2, -0.14, "#fff4c2"], [-0.2, -0.14, -0.11, -0.14, "#fff4c2"],
    [-0.11, 0.58, -0.11, -0.44, "#ffd56b"], [-0.11, -0.44, -0.04, -0.44, "#ffd56b"],
    [0.3, 0.58, 0.3, 0.2, "#67e8f9"], [0.3, 0.2, 0.2, 0.2, "#67e8f9"],
    [0.2, 0.58, 0.2, -0.08, "#fff4c2"], [0.2, -0.08, 0.11, -0.08, "#fff4c2"],
    [0.11, 0.58, 0.11, -0.38, "#ffd56b"], [0.11, -0.38, 0.04, -0.38, "#ffd56b"],
    // Lõi tháp cao nhất & ăng-ten đỉnh phát sáng
    [-0.04, 0.58, -0.04, -0.66, "#ffffff"], [0.04, 0.58, 0.04, -0.66, "#ffffff"],
    [-0.04, -0.66, 0.04, -0.66, "#ffffff"], [0, -0.66, 0, -0.88, "#ffd56b"],
    [-0.16, 0.25, 0.16, 0.25, "#38bdf8", 0.06], [-0.09, -0.05, 0.09, -0.05, "#ffd56b", 0.05],
  ]),
  bitexco: () => buildFromSpecs([
    [-0.4, 0.62, 0.36, 0.62, "#38bdf8"],
    // Thân tháp búp sen uốn cong vát đỉnh
    [-0.17, 0.62, -0.23, 0.15, "#67e8f9"], [-0.23, 0.15, -0.2, -0.35, "#fff4c2"], [-0.2, -0.35, -0.1, -0.68, "#ffd56b"],
    [0.15, 0.62, 0.21, 0.1, "#67e8f9"], [0.21, 0.1, 0.16, -0.42, "#fff4c2"], [0.16, -0.42, 0.08, -0.78, "#ffd56b"],
    [-0.1, -0.68, 0.08, -0.78, "#ffffff"],
    // Đường gân búp sen & sân đỗ trực thăng nhô ngang tầng 52 đặc trưng!
    [0, 0.6, 0, -0.66, "#38bdf8", 0.07],
    [0.18, -0.24, 0.56, -0.24, "#ffd56b"], [0.2, -0.18, 0.54, -0.18, "#ffffff"], [0.56, -0.24, 0.54, -0.18, "#ffd56b"],
    [0.19, -0.18, 0.38, -0.08, "#ff85a1"],
  ]),
  benThanh: () => buildFromSpecs([
    [-0.78, 0.48, 0.78, 0.48, "#ffd56b"],
    // Tháp đồng hồ trung tâm & mái nhọn
    [-0.16, 0.48, -0.16, -0.34, "#fff4c2"], [0.16, 0.48, 0.16, -0.34, "#fff4c2"],
    [-0.19, -0.34, 0, -0.62, "#ffd56b"], [0, -0.62, 0.19, -0.34, "#ffd56b"], [-0.19, -0.34, 0.19, -0.34, "#ffd56b"],
    // Kim đồng hồ
    [0, -0.14, 0, -0.22, "#ffffff"], [0, -0.14, 0.06, -0.11, "#ffffff"],
    // 2 cánh mái chợ đối xứng hai bên
    [-0.76, 0.48, -0.76, 0.16, "#ff85a1"], [-0.76, 0.16, -0.16, 0.04, "#ffd56b"],
    [0.76, 0.48, 0.76, 0.16, "#ff85a1"], [0.76, 0.16, 0.16, 0.04, "#ffd56b"],
  ], [
    [0, -0.14, 0.1, 0, Math.PI * 2, "#ffd56b", 0.035],
    [0, 0.48, 0.1, Math.PI, Math.PI * 2, "#fff4c2", 0.038],
    [-0.46, 0.48, 0.08, Math.PI, Math.PI * 2, "#ff85a1", 0.04],
    [0.46, 0.48, 0.08, Math.PI, Math.PI * 2, "#ff85a1", 0.04],
  ]),
  dinhDocLap: () => buildFromSpecs([
    // Nền bậc tam cấp & mái tầng trệt
    [-0.86, 0.44, 0.86, 0.44, "#6ee7b7"],
    [-0.78, 0.18, 0.78, 0.18, "#fff4c2"],
    // Khối chính tầng 2-3 & mái vươn ngang
    [-0.84, -0.2, 0.84, -0.2, "#ffd56b"], [-0.84, -0.2, -0.84, -0.02, "#ffd56b"],
    [0.84, -0.2, 0.84, -0.02, "#ffd56b"], [-0.84, -0.02, 0.84, -0.02, "#fff4c2"],
    // Cột cờ trung tâm trên nóc
    [-0.36, -0.2, -0.36, -0.34, "#ffd56b"], [0.36, -0.2, 0.36, -0.34, "#ffd56b"], [-0.36, -0.34, 0.36, -0.34, "#ffd56b"],
    [0, -0.34, 0, -0.62, "#ffffff"], [0, -0.62, 0.16, -0.54, "#ff85a1"], [0.16, -0.54, 0, -0.46, "#ff85a1"],
    // Hàng rèm hoa đá & cột đứng đặc trưng
    ...[-0.56, -0.42, -0.28, -0.14, 0, 0.14, 0.28, 0.42, 0.56].map((x) => [x, -0.02, x, 0.18, "#ffd56b", 0.04]),
    ...[-0.68, -0.4, 0.4, 0.68].map((x) => [x, 0.18, x, 0.44, "#fff4c2", 0.045]),
  ]),
  benNhaRong: () => buildFromSpecs([
    [-0.78, 0.48, 0.78, 0.48, "#ffd56b"],
    [-0.74, 0.12, 0.74, 0.12, "#fff4c2"],
    // Mái ngói & cặp rồng chầu nguyệt trên đỉnh nóc
    [-0.78, 0.12, -0.62, -0.22, "#fb7185"], [0.78, 0.12, 0.62, -0.22, "#fb7185"], [-0.62, -0.22, 0.62, -0.22, "#ffd56b"],
    [-0.68, 0.28, 0.68, 0.28, "#ffd56b", 0.06],
    [-0.3, -0.22, -0.22, -0.42, "#ffd56b"], [-0.22, -0.42, -0.1, -0.36, "#ffd56b"],
    [0.3, -0.22, 0.22, -0.42, "#ffd56b"], [0.22, -0.42, 0.1, -0.36, "#ffd56b"],
    ...[-0.68, -0.45, -0.22, 0, 0.22, 0.45, 0.68].map((x) => [x, 0.12, x, 0.48, "#fff4c2", 0.05]),
  ], [
    [0, -0.38, 0.06, 0, Math.PI * 2, "#ffffff", 0.035],
    ...[-0.34, 0, 0.34].map((x) => [x, 0.3, 0.09, Math.PI, Math.PI * 2, "#ffd56b", 0.04]),
  ]),
  hue: () => buildFromSpecs([
    [-0.82, 0.48, 0.82, 0.48, "#fb7185"], [-0.74, 0.16, 0.74, 0.16, "#ffd56b"],
    [-0.74, 0.48, -0.74, 0.16, "#fb7185"], [0.74, 0.48, 0.74, 0.16, "#fb7185"],
    // Lầu Ngũ Phụng mái cong 2 tầng
    [-0.58, 0.16, -0.46, -0.1, "#ffd56b"], [0.58, 0.16, 0.46, -0.1, "#ffd56b"], [-0.46, -0.1, 0.46, -0.1, "#ffd56b"],
    [-0.38, -0.1, -0.26, -0.38, "#fff4c2"], [0.38, -0.1, 0.26, -0.38, "#fff4c2"], [-0.26, -0.38, 0.26, -0.38, "#fff4c2"],
    [-0.32, -0.38, 0, -0.58, "#ffd56b"], [0, -0.58, 0.32, -0.38, "#ffd56b"],
  ], [
    [0, 0.48, 0.12, Math.PI, Math.PI * 2, "#fff4c2", 0.038],
    [-0.44, 0.48, 0.08, Math.PI, Math.PI * 2, "#ffd56b", 0.04],
    [0.44, 0.48, 0.08, Math.PI, Math.PI * 2, "#ffd56b", 0.04],
  ]),
  haLong: () => buildFromSpecs([
    [-0.62, 0.36, -0.42, -0.32, "#34d399"], [-0.42, -0.32, -0.22, -0.18, "#67e8f9"], [-0.22, -0.18, -0.12, 0.36, "#34d399"],
    [0.06, 0.36, 0.24, -0.42, "#34d399"], [0.24, -0.42, 0.44, -0.24, "#67e8f9"], [0.44, -0.24, 0.6, 0.36, "#34d399"],
    [-0.84, 0.44, -0.28, 0.48, "#38bdf8"], [-0.28, 0.48, 0.28, 0.42, "#67e8f9"], [0.28, 0.42, 0.84, 0.46, "#38bdf8"],
  ], [[0, -0.48, 0.11, 0, Math.PI * 2, "#ffd56b", 0.04]]),
};

const cachedLandmarks = Object.create(null);

export function getLandmarkPoints(key) {
  if (!cachedLandmarks[key]) {
    cachedLandmarks[key] = (LANDMARK_BUILDERS[key] || LANDMARK_BUILDERS.landmark81)();
  }
  return cachedLandmarks[key];
}

function sampleCanvasText(W, H, drawFn, colorFn) {
  if (typeof document === "undefined") return [];
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  drawFn(ctx, W, H);
  const img = ctx.getImageData(0, 0, W, H).data;
  const pts = [];
  for (let y = 2; y < H - 2; y += 2) {
    for (let x = 2; x < W - 2; x += 2) {
      if (img[(y * W + x) * 4 + 3] < 140 || Math.random() > 0.85) continue;
      const jx = x + (Math.random() - 0.5) * 1.9, jy = y + (Math.random() - 0.5) * 1.9;
      pts.push({ nx: (jx - W / 2) / (W / 2), ny: (jy - H / 2) / (W / 2), color: colorFn(x, y) });
    }
  }
  return pts;
}

let cachedYearPts = null;
export function getYear2027Points() {
  return (cachedYearPts ||= sampleCanvasText(
    190, 64,
    (ctx, W, H) => { ctx.font = "800 44px Montserrat, Arial, sans-serif"; ctx.fillText("2027", W / 2, H / 2); },
    (x, y) => ((x + y) % 3 === 0 ? "#ffffff" : "#ffd56b")
  ));
}

let cachedThankYouPts = null;
export function getThankYouPoints() {
  return (cachedThankYouPts ||= sampleCanvasText(
    192, 86,
    (ctx, W) => {
      ctx.font = "800 32px Montserrat, Arial, sans-serif"; ctx.fillText("THANK", W / 2, 24);
      ctx.font = "800 34px Montserrat, Arial, sans-serif"; ctx.fillText("YOU", W / 2, 60);
    },
    (x, y) => (y < 42 ? (x % 4 === 0 ? "#fff4c2" : "#ffd56b") : (x % 4 === 0 ? "#fde68a" : "#ffffff"))
  ));
}

const cachedWords = Object.create(null);
export function getSloganWordPoints(word, accentColor = "#ffd56b") {
  const key = `${word}:${accentColor}`;
  if (!cachedWords[key]) {
    cachedWords[key] = sampleCanvasText(
      148, 66,
      (ctx, W, H) => {
        ctx.font = '800 36px "Be Vietnam Pro", Montserrat, Arial, sans-serif';
        ctx.fillText(word, W / 2, H / 2 + 2);
      },
      (x, y) => ((x + y) % 5 === 0 ? "#ffffff" : accentColor)
    );
  }
  return cachedWords[key];
}
