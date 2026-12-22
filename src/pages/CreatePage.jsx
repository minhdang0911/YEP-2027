import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Link } from "react-router-dom";
import QrPreviewPanel from "../components/create/QrPreviewPanel";
import "./CreatePage.css";
import "./CreateControls.css";

const HONORIFICS = ["Anh", "Chị", "Anh/Chị", "Quý đối tác", "Quý khách"];
const TABLES = [
  { code: "KA", label: "Công ty Kiến An" },
  { code: "KM", label: "Khách mời" },
];

export default function CreatePage() {
  const [honorific, setHonorific] = useState("Anh");
  const [name, setName] = useState("Hoàng Xuân Phi");
  const [table, setTable] = useState("KA");
  const [copied, setCopied] = useState(false);

  const qrRef = useRef(null);

  useEffect(() => {
    document.title = "Tạo QR Thiệp Mời - Tất Niên 2027 iKY";
  }, []);

  const checkinPath = useMemo(() => {
    const params = new URLSearchParams();
    params.set("table", table);
    if (honorific.trim()) params.set("title", honorific.trim());
    if (name.trim()) params.set("name", name.trim());
    return `/checkin?${params.toString()}`;
  }, [table, honorific, name]);

  const fullUrl = useMemo(() => {
    if (typeof window === "undefined") return checkinPath;
    return `${window.location.origin}${checkinPath}`;
  }, [checkinPath]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const downloadQR = () => {
    const canvas = qrRef.current?.querySelector("canvas");
    if (!canvas) return;
    const link = document.createElement("a");
    const safeName = (name.trim() || "Khach").replace(/\s+/g, "-");
    link.download = `QR-${table}-${safeName}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const guestDisplay =
    [honorific.trim(), name.trim()].filter(Boolean).join(" ") || "Quý khách";

  return (
    <div className="qr-page">
      <div className="qr-container">
        <header className="qr-header">
          <div className="qr-header-left">
            <h1 className="qr-title">Tạo QR Thiệp Mời</h1>
            <span className="qr-event-meta">Tất Niên 2027 · 20/01/2027 · Tấm Palace</span>
          </div>
        </header>

        <div className="qr-grid">
          <section className="qr-form-col">
            <div className="qr-field">
              <label className="qr-label">Xưng hô</label>
              <div className="segmented-bar" role="group" aria-label="Xưng hô">
                {HONORIFICS.map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setHonorific(h)}
                    className={`seg-btn ${honorific === h ? "active" : ""}`}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>

            <div className="qr-field">
              <label className="qr-label" htmlFor="guest-name">
                Tên khách mời
              </label>
              <input
                id="guest-name"
                type="text"
                className="qr-input"
                placeholder="VD: Nguyễn Văn A hoặc Công ty Kiến An"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="qr-field">
              <label className="qr-label">Vị trí bàn</label>
              <div className="table-radio-list">
                {TABLES.map((t) => (
                  <button
                    key={t.code}
                    type="button"
                    onClick={() => setTable(t.code)}
                    className={`table-row-btn ${table === t.code ? "active" : ""}`}
                  >
                    <span className="row-radio">
                      <span className="row-radio-dot" />
                    </span>
                    <span className="row-code">{t.code}</span>
                    <span className="row-label">{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="qr-actions">
              <Link to={checkinPath} className="btn-solid">
                <span>Mở thiệp</span>
                <ArrowUpRight size={15} />
              </Link>
              <button type="button" onClick={copyLink} className="btn-outline">
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? "Đã chép link" : "Copy link"}</span>
              </button>
            </div>

            <div className="qr-url-preview" title={fullUrl}>
              {fullUrl}
            </div>
          </section>

          <QrPreviewPanel
            qrRef={qrRef}
            fullUrl={fullUrl}
            guestDisplay={guestDisplay}
            table={table}
            onDownload={downloadQR}
          />
        </div>
      </div>
    </div>
  );
}
