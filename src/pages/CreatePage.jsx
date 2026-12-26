import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Link } from "react-router-dom";
import { GUEST_LIST } from "../data/guests";
import { downloadInvitationCard } from "../utils/exportCoverCard";
import GuestSelect from "../components/create/GuestSelect";
import QrPreviewPanel from "../components/create/QrPreviewPanel";
import "./CreatePage.css";
import "./CreateControls.css";

const TABLES = [
  { code: "KA", label: "Công ty Kiến An" },
  { code: "KM", label: "Khách mời" },
];

export default function CreatePage() {
  const [guestId, setGuestId] = useState(GUEST_LIST[0].id);
  const [table, setTable] = useState(GUEST_LIST[0].defaultTable);
  const [copied, setCopied] = useState(false);
  const [exportingCard, setExportingCard] = useState(false);

  const qrRef = useRef(null);

  useEffect(() => {
    document.title = "Tạo QR Thiệp Mời - Tất Niên 2026 iKY";
  }, []);

  const selectedGuest = useMemo(
    () => GUEST_LIST.find((g) => g.id === guestId) || GUEST_LIST[0],
    [guestId]
  );

  const handleGuestChange = (nextId) => {
    setGuestId(nextId);
    const found = GUEST_LIST.find((g) => g.id === nextId);
    if (found) setTable(found.defaultTable);
  };

  const checkinPath = useMemo(() => {
    const params = new URLSearchParams();
    params.set("guest", selectedGuest.id);
    params.set("table", table);
    return `/checkin?${params.toString()}`;
  }, [selectedGuest.id, table]);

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
    link.download = `QR-${table}-${selectedGuest.id}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const downloadCardWithQr = async () => {
    const canvas = qrRef.current?.querySelector("canvas");
    if (!canvas || exportingCard) return;
    setExportingCard(true);
    try {
      await downloadInvitationCard({
        coverSrc: `/covers/${selectedGuest.id}.webp`,
        qrValue: fullUrl,
        qrCanvas: canvas,
        hasEmbeddedQr: Boolean(selectedGuest.hasEmbeddedQr),
        filename: `Thiep-${table}-${selectedGuest.id}.png`,
      });
    } finally {
      setExportingCard(false);
    }
  };

  return (
    <div className="qr-page">
      <div className="qr-container">
        <header className="qr-header">
          <div className="qr-header-left">
            <h1 className="qr-title">Tạo QR Thiệp Mời</h1>
            <span className="qr-event-meta">Tất Niên 2026 · 20/01/2027 · Tấm Palace</span>
          </div>
        </header>

        <div className="qr-grid">
          <section className="qr-form-col">
            <div className="qr-field">
              <label className="qr-label" htmlFor="guest-select">
                Khách mời / Đối tác ({GUEST_LIST.length})
              </label>
              <GuestSelect
                guests={GUEST_LIST}
                value={guestId}
                onChange={handleGuestChange}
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
            guestDisplay={selectedGuest.greeting}
            table={table}
            onDownloadQr={downloadQR}
            onDownloadCard={downloadCardWithQr}
            exportingCard={exportingCard}
          />
        </div>
      </div>
    </div>
  );
}
