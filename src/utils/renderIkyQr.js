import QRCode from "qrcode";

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawFinderPattern(ctx, x, y, cell, innerColor) {
  ctx.fillStyle = "#09173a";
  drawRoundedRect(ctx, x, y, cell * 7, cell * 7, cell * 1.65);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  drawRoundedRect(ctx, x + cell, y + cell, cell * 5, cell * 5, cell * 1.05);
  ctx.fill();

  ctx.fillStyle = innerColor;
  drawRoundedRect(ctx, x + cell * 2, y + cell * 2, cell * 3, cell * 3, cell * 0.72);
  ctx.fill();
}

function isFinderZone(r, c, n) {
  return (r < 8 && c < 8) || (r < 8 && c >= n - 8) || (r >= n - 8 && c < 8);
}

function isFunctionalModule(r, c, n) {
  if (isFinderZone(r, c, n)) return true;
  if (r === 6 || c === 6) return true; // Timing patterns
  if (n >= 25 && r >= n - 9 && r <= n - 5 && c >= n - 9 && c <= n - 5) return true; // Alignment
  return false;
}

function pickModuleColor(r, c, n) {
  const nx = c / (n - 1);
  const ny = r / (n - 1);
  // Subtle dark iKY corner tints (luminance stays very dark for >8:1 contrast)
  if (nx < 0.42 && ny < 0.42) return "#074a75";
  if (nx > 0.58 && ny < 0.42) return "#7a0c4b";
  if (nx < 0.42 && ny > 0.58) return "#3d1563";
  return "#0b1a40";
}

function drawIkyCenterBadge(ctx, size, badgeW, badgeH) {
  const cx = size / 2;
  const cy = size / 2;

  // Clean white halo pad around the center logo (strictly inside EC Level H safe zone)
  const padX = badgeW * 0.08;
  const padY = badgeH * 0.16;
  ctx.fillStyle = "#ffffff";
  drawRoundedRect(
    ctx,
    cx - badgeW / 2 - padX,
    cy - badgeH / 2 - padY,
    badgeW + padX * 2,
    badgeH + padY * 2,
    badgeH * 0.28
  );
  ctx.fill();

  // Official 3-tile iKY emblem (166x60 coordinate space, centered at x=87, y=34)
  const scale = badgeW / 166;
  ctx.save();
  ctx.translate(cx - 87 * scale, cy - 34 * scale);
  ctx.scale(scale, scale);

  const fillPath = (d, color) => {
    ctx.fillStyle = color;
    ctx.fill(new Path2D(d));
  };

  // 1. Cyan i tile
  fillPath("M 16,4 L 58,4 L 46,56 Q 43,64 33,64 L 4,64 L 12,18 Q 14,4 28,4 Z", "#0ea5e9");
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(34.5, 17.5, 5.4, 0, Math.PI * 2);
  ctx.fill();
  fillPath("M 28.5,26 L 39,26 L 33,53.5 L 23,53.5 Z", "#ffffff");

  // 2. Purple K tile
  fillPath("M 72,4 L 114,4 L 102,56 Q 99,64 89,64 L 60,64 L 68,18 Q 70,4 84,4 Z", "#5b21b6");
  fillPath(
    "M 77,14.5 L 87,14.5 L 82,34 L 98.5,14.5 L 109,14.5 L 91,35 L 102.5,53.5 L 92,53.5 L 83,38 L 79,53.5 L 70,53.5 Z",
    "#ffffff"
  );

  // 3. Magenta Y tile
  fillPath("M 128,4 L 170,4 L 158,56 Q 155,64 145,64 L 116,64 L 124,18 Q 126,4 140,4 Z", "#db2777");
  fillPath(
    "M 130,14.5 L 141,14.5 L 145.5,33 L 158.5,14.5 L 169,14.5 L 149,40.5 L 145.5,53.5 L 136,53.5 L 139.5,40.5 Z",
    "#ffffff"
  );

  ctx.restore();
}

/**
 * Render a 100%-scannable custom iKY QR code onto canvas.
 * Preserves quiet zone, finder/timing/alignment patterns, and high-contrast
 * dark dots while placing the crisp iKY emblem inside EC Level H's safe zone.
 */
export function renderIkyQrToCanvas(canvas, value, size = 420) {
  if (!canvas || !value) return;

  const qr = QRCode.create(value, { errorCorrectionLevel: "H" });
  const n = qr.modules.size;
  const data = qr.modules.data;

  const marginModules = 3;
  const totalModules = n + marginModules * 2;
  const cell = size / totalModules;
  const origin = marginModules * cell;
  const qrSpan = n * cell;

  // Compact center logo (~40% width of QR matrix -> covers <10% of modules; EC-H repairs 30%)
  const badgeW = qrSpan * 0.4;
  const badgeH = badgeW * (60 / 166);
  const clearHalfW = badgeW / 2 + badgeW * 0.08 + cell * 0.35;
  const clearHalfH = badgeH / 2 + badgeH * 0.16 + cell * 0.35;
  const cx = size / 2;
  const cy = size / 2;

  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (isFinderZone(r, c, n)) continue;
      if (!data[r * n + c]) continue;

      const mx = origin + (c + 0.5) * cell;
      const my = origin + (r + 0.5) * cell;

      // Skip modules directly behind center emblem (timing/alignment are safe outside it)
      if (
        !isFunctionalModule(r, c, n) &&
        Math.abs(mx - cx) < clearHalfW &&
        Math.abs(my - cy) < clearHalfH
      ) {
        continue;
      }

      ctx.fillStyle = isFunctionalModule(r, c, n) ? "#09173a" : pickModuleColor(r, c, n);
      ctx.beginPath();
      ctx.arc(mx, my, cell * 0.45, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 3 rounded Finder Patterns colored with deep high-contrast iKY hues
  drawFinderPattern(ctx, origin, origin, cell, "#076599");
  drawFinderPattern(ctx, origin + (n - 7) * cell, origin, cell, "#990d5c");
  drawFinderPattern(ctx, origin, origin + (n - 7) * cell, cell, "#45176e");

  drawIkyCenterBadge(ctx, size, badgeW, badgeH);
}
