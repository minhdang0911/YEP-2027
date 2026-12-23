/**
 * Composite the guest invitation cover image with the generated QR code
 * into a single downloadable PNG file.
 */
export async function downloadInvitationCard({ coverSrc, qrCanvas, filename }) {
  if (!qrCanvas || !coverSrc) return;

  const coverImg = await new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = coverSrc;
  });

  const w = coverImg.naturalWidth || 1216;
  const h = coverImg.naturalHeight || 1528;

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;

  const ctx = canvas.getContext("2d");
  ctx.drawImage(coverImg, 0, 0, w, h);

  // Exact white QR slot matching FlipbookCovers.css (.cover-qr-slot)
  const slotX = Math.round(w * 0.5288);
  const slotY = Math.round(h * 0.8174);
  const slotW = Math.round(w * 0.1094);
  const slotH = Math.round(h * 0.087);

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(slotX, slotY, slotW, slotH);

  const pad = Math.max(2, Math.round(Math.min(slotW, slotH) * 0.03));
  const qrSize = Math.min(slotW, slotH) - pad * 2;
  const qrX = slotX + Math.round((slotW - qrSize) / 2);
  const qrY = slotY + Math.round((slotH - qrSize) / 2);

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);

  const link = document.createElement("a");
  link.download = filename;
  link.href = canvas.toDataURL("image/png");
  link.click();
}
