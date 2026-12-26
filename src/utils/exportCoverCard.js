import { renderIkyQrToCanvas } from "./renderIkyQr";

/**
 * Composite the guest invitation cover image with a crisp QR code
 * into a single downloadable PNG file.
 */
export async function downloadInvitationCard({ coverSrc, qrValue, qrCanvas, hasEmbeddedQr = false, filename }) {
  if ((!qrValue && !qrCanvas) || !coverSrc) return;

  const coverImg = await new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = coverSrc;
  });

  const baseW = coverImg.naturalWidth || 1796;
  const baseH = coverImg.naturalHeight || 2250;
  const isAdobeHiRes = baseW >= 1600;
  const scale = isAdobeHiRes ? 1 : 2;
  const w = baseW * scale;
  const h = baseH * scale;

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;

  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(coverImg, 0, 0, w, h);

  if (!hasEmbeddedQr) {
    // Exact white QR slot matching legacy 1796x2250 or 1216x1528 cards without baked QR
    const slotX = Math.round(w * (isAdobeHiRes ? 0.5306 : 0.5288));
    const slotY = Math.round(h * (isAdobeHiRes ? 0.8204 : 0.8174));
    const slotW = Math.round(w * (isAdobeHiRes ? 0.1108 : 0.1094));
    const slotH = Math.round(h * (isAdobeHiRes ? 0.0885 : 0.087));

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(slotX, slotY, slotW, slotH);

    const qrSize = Math.min(slotW, slotH);
    const qrX = slotX + Math.round((slotW - qrSize) / 2);
    const qrY = slotY + Math.round((slotH - qrSize) / 2);

    if (qrValue) {
      const qrOffscreen = document.createElement("canvas");
      renderIkyQrToCanvas(qrOffscreen, qrValue, qrSize, { marginModules: 1.4 });
      ctx.drawImage(qrOffscreen, qrX, qrY, qrSize, qrSize);
    } else {
      ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);
    }
  }

  const link = document.createElement("a");
  link.download = filename;
  link.href = canvas.toDataURL("image/png");
  link.click();
}
