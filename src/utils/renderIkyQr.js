import QRCode from "qrcode";

/**
 * Draw the official 3-tile iKY emblem at 3x sub-module resolution
 * so letters i, K, Y and tile silhouettes read crystal clear.
 */
function buildIkySubMask(maskSize) {
  const canvas = document.createElement("canvas");
  canvas.width = maskSize;
  canvas.height = maskSize;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, maskSize, maskSize);

  // Fit 166x60 iKY emblem cleanly in center (~76% width, centered at x=87, y=34)
  const scale = (maskSize * 0.76) / 166;
  const offsetX = maskSize / 2 - 87 * scale;
  const offsetY = maskSize / 2 - 34 * scale;

  ctx.save();
  ctx.translate(offsetX, offsetY);
  ctx.scale(scale, scale);

  const fillPath = (d, color) => {
    ctx.fillStyle = color;
    ctx.fill(new Path2D(d));
  };

  // High-contrast rich brand hues so scanners read colored center dots cleanly
  // 1. Cyan i tile
  fillPath("M 16,4 L 58,4 L 46,56 Q 43,64 33,64 L 4,64 L 12,18 Q 14,4 28,4 Z", "#097eb8");
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(34.5, 17.5, 5.4, 0, Math.PI * 2);
  ctx.fill();
  fillPath("M 28.5,26 L 39,26 L 33,53.5 L 23,53.5 Z", "#ffffff");

  // 2. Purple K tile
  fillPath("M 72,4 L 114,4 L 102,56 Q 99,64 89,64 L 60,64 L 68,18 Q 70,4 84,4 Z", "#521e7d");
  fillPath(
    "M 77,14.5 L 87,14.5 L 82,34 L 98.5,14.5 L 109,14.5 L 91,35 L 102.5,53.5 L 92,53.5 L 83,38 L 79,53.5 L 70,53.5 Z",
    "#ffffff"
  );

  // 3. Magenta Y tile
  fillPath("M 128,4 L 170,4 L 158,56 Q 155,64 145,64 L 116,64 L 124,18 Q 126,4 140,4 Z", "#b3106c");
  fillPath(
    "M 130,14.5 L 141,14.5 L 145.5,33 L 158.5,14.5 L 169,14.5 L 149,40.5 L 145.5,53.5 L 136,53.5 L 139.5,40.5 Z",
    "#ffffff"
  );

  ctx.restore();
  return ctx.getImageData(0, 0, maskSize, maskSize).data;
}

function isReservedPattern(r, c, n) {
  // 3 Finder patterns + 1-module white separator
  if ((r < 8 && c < 8) || (r < 8 && c >= n - 8) || (r >= n - 8 && c < 8)) {
    return true;
  }
  // Bottom-right alignment pattern (for Version >= 2)
  if (n >= 25 && r >= n - 9 && r <= n - 5 && c >= n - 9 && c <= n - 5) {
    return true;
  }
  return false;
}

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
  ctx.fillStyle = "#0e1e44";
  drawRoundedRect(ctx, x, y, cell * 7, cell * 7, cell * 1.9);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  drawRoundedRect(ctx, x + cell, y + cell, cell * 5, cell * 5, cell * 1.2);
  ctx.fill();

  ctx.fillStyle = innerColor;
  drawRoundedRect(ctx, x + cell * 2, y + cell * 2, cell * 3, cell * 3, cell * 0.85);
  ctx.fill();
}

/**
 * Render a 3x3 sub-module halftone iKY-logo QR code onto canvas.
 * Center sub-pixel of every module strictly encodes the QR bit;
 * surrounding 8 sub-pixels form the crisp high-res iKY logo silhouette.
 */
export function renderIkyQrToCanvas(canvas, value, size = 420) {
  if (!canvas || !value) return;

  const qr = QRCode.create(value, { errorCorrectionLevel: "H" });
  const n = qr.modules.size;
  const data = qr.modules.data;

  const marginModules = 2;
  const totalModules = n + marginModules * 2;
  const cell = size / totalModules;
  const sub = cell / 3;
  const origin = marginModules * cell;

  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);

  const subN = n * 3;
  const maskData = buildIkySubMask(subN);

  const sampleSub = (sr, sc) => {
    const idx = (sr * subN + sc) * 4;
    const red = maskData[idx];
    const green = maskData[idx + 1];
    const blue = maskData[idx + 2];
    const alpha = maskData[idx + 3];
    if (alpha < 60) return { kind: "outside" };
    if (red > 220 && green > 220 && blue > 220) return { kind: "letter" };
    return { kind: "tile", color: `rgb(${red},${green},${blue})` };
  };

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if ((r < 8 && c < 8) || (r < 8 && c >= n - 8) || (r >= n - 8 && c < 8)) {
        continue;
      }

      const bit = Boolean(data[r * n + c]);
      if (isReservedPattern(r, c, n)) {
        if (bit) {
          ctx.fillStyle = "#0e1e44";
          ctx.beginPath();
          ctx.arc(origin + (c + 0.5) * cell, origin + (r + 0.5) * cell, cell * 0.44, 0, Math.PI * 2);
          ctx.fill();
        }
        continue;
      }

      // Check whether this module's center falls inside the logo area
      const centerSample = sampleSub(r * 3 + 1, c * 3 + 1);

      if (centerSample.kind === "outside") {
        // Outside logo: check if any corner sub-pixel touches a tile edge
        let touchesTile = false;
        for (let dr = 0; dr < 3 && !touchesTile; dr++) {
          for (let dc = 0; dc < 3; dc++) {
            if (sampleSub(r * 3 + dr, c * 3 + dc).kind === "tile") touchesTile = true;
          }
        }
        if (!touchesTile) {
          if (bit) {
            ctx.fillStyle = "#0e1e44";
            ctx.beginPath();
            ctx.arc(origin + (c + 0.5) * cell, origin + (r + 0.5) * cell, cell * 0.4, 0, Math.PI * 2);
            ctx.fill();
          }
          continue;
        }
      }

      // 3x3 sub-module halftone rendering inside/around the iKY emblem
      for (let dr = 0; dr < 3; dr++) {
        for (let dc = 0; dc < 3; dc++) {
          const sr = r * 3 + dr;
          const sc = c * 3 + dc;
          const sx = origin + (sc + 0.5) * sub;
          const sy = origin + (sr + 0.5) * sub;
          const isCenter = dr === 1 && dc === 1;
          const s = sampleSub(sr, sc);

          if (isCenter) {
            // Center micro-cell MUST encode the exact QR module bit for 100% scannability
            if (bit) {
              ctx.fillStyle = s.kind === "tile" ? s.color : "#0e1e44";
              ctx.beginPath();
              ctx.arc(sx, sy, sub * 0.68, 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (s.kind === "tile") {
            // Surrounding tile micro-cells form crisp slanted iKY parallelograms
            ctx.fillStyle = s.color;
            ctx.beginPath();
            ctx.arc(sx, sy, sub * 0.58, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
  }

  // 3 rounded Finder Patterns colored with the 3 iKY hues
  drawFinderPattern(ctx, origin, origin, cell, "#097eb8");
  drawFinderPattern(ctx, origin + (n - 7) * cell, origin, cell, "#b3106c");
  drawFinderPattern(ctx, origin, origin + (n - 7) * cell, cell, "#521e7d");
}
