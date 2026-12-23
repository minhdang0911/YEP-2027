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
  ctx.fillStyle = "#07112b";
  drawRoundedRect(ctx, x, y, cell * 7, cell * 7, cell * 1.45);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  drawRoundedRect(ctx, x + cell, y + cell, cell * 5, cell * 5, cell * 0.95);
  ctx.fill();

  ctx.fillStyle = innerColor;
  drawRoundedRect(ctx, x + cell * 2, y + cell * 2, cell * 3, cell * 3, cell * 0.65);
  ctx.fill();
}

function isFinderZone(r, c, n) {
  return (r < 8 && c < 8) || (r < 8 && c >= n - 8) || (r >= n - 8 && c < 8);
}

function isFunctionalModule(r, c, n) {
  if (isFinderZone(r, c, n)) return true;
  if (r === 6 || c === 6) return true;
  if (n >= 25 && r >= n - 9 && r <= n - 5 && c >= n - 9 && c <= n - 5) return true;
  return false;
}

function drawIkyCenterBadge(ctx, size, badgeW, badgeH) {
  const cx = size / 2;
  const cy = size / 2;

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

  fillPath("M 16,4 L 58,4 L 46,56 Q 43,64 33,64 L 4,64 L 12,18 Q 14,4 28,4 Z", "#0ea5e9");
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(34.5, 17.5, 5.4, 0, Math.PI * 2);
  ctx.fill();
  fillPath("M 28.5,26 L 39,26 L 33,53.5 L 23,53.5 Z", "#ffffff");

  fillPath("M 72,4 L 114,4 L 102,56 Q 99,64 89,64 L 60,64 L 68,18 Q 70,4 84,4 Z", "#5b21b6");
  fillPath(
    "M 77,14.5 L 87,14.5 L 82,34 L 98.5,14.5 L 109,14.5 L 91,35 L 102.5,53.5 L 92,53.5 L 83,38 L 79,53.5 L 70,53.5 Z",
    "#ffffff"
  );

  fillPath("M 128,4 L 170,4 L 158,56 Q 155,64 145,64 L 116,64 L 124,18 Q 126,4 140,4 Z", "#db2777");
  fillPath(
    "M 130,14.5 L 141,14.5 L 145.5,33 L 158.5,14.5 L 169,14.5 L 149,40.5 L 145.5,53.5 L 136,53.5 L 139.5,40.5 Z",
    "#ffffff"
  );

  ctx.restore();
}

/**
 * Render a fast-scanning custom iKY QR code onto canvas.
 * Uses EC Level M (larger 33x33 modules like standard QR) + solid connected
 * midnight-ink squares + iKY corner eyes + compact center emblem (~5% area, well
 * within EC-M's 15% recovery budget).
 */
export function renderIkyQrToCanvas(canvas, value, size = 420, options = {}) {
  if (!canvas || !value) return;

  const qr = QRCode.create(value, { errorCorrectionLevel: "M" });
  const n = qr.modules.size;
  const data = qr.modules.data;

  const marginModules = options.marginModules ?? 2;
  const totalModules = n + marginModules * 2;
  const cell = size / totalModules;
  const origin = marginModules * cell;
  const qrSpan = n * cell;

  // Compact center emblem (~26% width -> <5% module area; EC-M repairs 15%)
  const badgeW = qrSpan * 0.26;
  const badgeH = badgeW * (60 / 166);
  const clearHalfW = badgeW / 2 + badgeW * 0.08 + cell * 0.2;
  const clearHalfH = badgeH / 2 + badgeH * 0.16 + cell * 0.2;
  const cx = size / 2;
  const cy = size / 2;

  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);

  // Solid connected squares with slight sub-pixel overlap prevent white seams
  const overlap = Math.max(0.4, cell * 0.03);
  ctx.fillStyle = "#07112b";

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (isFinderZone(r, c, n)) continue;
      if (!data[r * n + c]) continue;

      const x = origin + c * cell;
      const y = origin + r * cell;
      const mx = x + cell / 2;
      const my = y + cell / 2;

      if (
        !isFunctionalModule(r, c, n) &&
        Math.abs(mx - cx) < clearHalfW &&
        Math.abs(my - cy) < clearHalfH
      ) {
        continue;
      }

      ctx.fillRect(x, y, cell + overlap, cell + overlap);
    }
  }

  drawFinderPattern(ctx, origin, origin, cell, "#0284c7");
  drawFinderPattern(ctx, origin + (n - 7) * cell, origin, cell, "#990d5c");
  drawFinderPattern(ctx, origin, origin + (n - 7) * cell, cell, "#5b21b6");

  drawIkyCenterBadge(ctx, size, badgeW, badgeH);
}
