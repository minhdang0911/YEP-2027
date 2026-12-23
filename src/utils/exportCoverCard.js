import { renderIkyQrToCanvas } from "./renderIkyQr";

/**
 * Composite the guest invitation cover image with a crisp 2x HD QR code
 * into a single downloadable PNG file so small card QR codes scan effortlessly.
 */
export async function downloadInvitationCard({ coverSrc, qrValue, qrCanvas, filename }) {
  if ((!qrValue && !qrCanvas) || !coverSrc) return;

  const coverImg = await new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = coverSrc;
  });

  const scale = 2;
  const w = (coverImg.naturalWidth || 1216) * scale;
  const h = (coverImg.naturalHeight || 1528) * scale;

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;

  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(coverImg, 0, 0, w, h);

  // Exact white QR slot matching FlipbookCovers.css (.cover-qr-slot)
  const slotX = Math.round(w * 0.5288);
  const slotY = Math.round(h * 0.8174);
  const slotW = Math.round(w * 0.1094);
  const slotH = Math.round(h * 0.087);

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(slotX, slotY, slotW, slotH);

  // Built-in marginModules = 1.4 provides clean quiet zone without double padding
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

  const link = document.createElement("a");
  link.download = filename;
  link.href = canvas.toDataURL("image/png");
  link.click();
}
