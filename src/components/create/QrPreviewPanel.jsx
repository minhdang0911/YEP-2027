import { Download, ImageDown } from "lucide-react";
import IkyQrCanvas from "../IkyQrCanvas";
import "./QrPreviewPanel.css";

export default function QrPreviewPanel({
  qrRef,
  fullUrl,
  guestDisplay,
  table,
  onDownloadQr,
  onDownloadCard,
  exportingCard,
}) {
  return (
    <section className="qr-output-col">
      <div className="qr-canvas-box" ref={qrRef}>
        <IkyQrCanvas
          value={fullUrl}
          size={640}
          style={{ width: 210, height: 210, display: "block" }}
        />
      </div>

      <div className="qr-summary">
        <div className="qr-summary-name">{guestDisplay}</div>
        <div className="qr-summary-table">Bàn {table}</div>
      </div>

      <div className="qr-download-group">
        <button type="button" onClick={onDownloadQr} className="btn-outline full">
          <Download size={15} />
          <span>Tải mã QR</span>
        </button>

        <button
          type="button"
          onClick={onDownloadCard}
          disabled={exportingCard}
          className="btn-solid full"
        >
          <ImageDown size={15} />
          <span>{exportingCard ? "Đang xuất ảnh..." : "Tải thiệp kèm QR"}</span>
        </button>
      </div>
    </section>
  );
}
