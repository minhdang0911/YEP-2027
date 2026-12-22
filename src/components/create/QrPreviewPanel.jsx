import { QRCodeCanvas } from "qrcode.react";
import { Download } from "lucide-react";
import "./QrPreviewPanel.css";

export default function QrPreviewPanel({ qrRef, fullUrl, guestDisplay, table, onDownload }) {
  return (
    <section className="qr-output-col">
      <div className="qr-canvas-box" ref={qrRef}>
        <QRCodeCanvas
          value={fullUrl}
          size={210}
          bgColor="#ffffff"
          fgColor="#09090b"
          level="H"
          includeMargin={false}
        />
      </div>

      <div className="qr-summary">
        <div className="qr-summary-name">{guestDisplay}</div>
        <div className="qr-summary-table">Bàn {table}</div>
      </div>

      <button type="button" onClick={onDownload} className="btn-outline full">
        <Download size={15} />
        <span>Tải PNG</span>
      </button>
    </section>
  );
}
