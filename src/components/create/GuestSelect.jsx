import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import "./GuestSelect.css";

function normalizeText(str) {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

export default function GuestSelect({ guests, value, onChange }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const rootRef = useRef(null);
  const searchRef = useRef(null);

  const selected = useMemo(
    () => guests.find((g) => g.id === value) || guests[0],
    [guests, value]
  );

  const filtered = useMemo(() => {
    const q = normalizeText(query.trim());
    if (!q) return guests;
    return guests.filter(
      (g) =>
        normalizeText(g.label).includes(q) ||
        normalizeText(g.greeting).includes(q) ||
        normalizeText(g.defaultTable).includes(q)
    );
  }, [guests, query]);

  useEffect(() => {
    if (open) {
      setActiveIndex(0);
      requestAnimationFrame(() => searchRef.current?.focus());
    } else {
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const pickGuest = (guest) => {
    onChange(guest.id);
    setOpen(false);
  };

  const handleKeyDown = (e) => {
    if (!open) return;
    if (e.key === "Escape") {
      setOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      pickGuest(filtered[activeIndex]);
    }
  };

  return (
    <div className="gs-root" ref={rootRef} onKeyDown={handleKeyDown}>
      <button
        id="guest-select"
        type="button"
        className={`gs-trigger ${open ? "is-open" : ""}`}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="gs-trigger-text">{selected.label}</span>
        <ChevronDown size={16} className={`gs-chevron ${open ? "is-open" : ""}`} />
      </button>

      {open && (
        <div className="gs-popover" role="listbox" aria-label="Danh sách khách mời">
          <div className="gs-search-row">
            <Search size={14} className="gs-search-icon" />
            <input
              ref={searchRef}
              type="text"
              className="gs-search-input"
              placeholder="Tìm tên công ty, khách mời..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
            />
            {query && (
              <button
                type="button"
                className="gs-clear-btn"
                onClick={() => {
                  setQuery("");
                  searchRef.current?.focus();
                }}
                aria-label="Xóa tìm kiếm"
              >
                <X size={13} />
              </button>
            )}
          </div>

          <div className="gs-list">
            {filtered.length === 0 ? (
              <div className="gs-empty">Không tìm thấy khách mời phù hợp</div>
            ) : (
              filtered.map((g, idx) => {
                const isSelected = g.id === value;
                const isFocused = idx === activeIndex;
                return (
                  <button
                    key={g.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`gs-option ${isSelected ? "is-selected" : ""} ${
                      isFocused ? "is-focused" : ""
                    }`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => pickGuest(g)}
                  >
                    <span className="gs-option-label">{g.label}</span>
                    <span className="gs-option-meta">
                      <span className="gs-option-table">{g.defaultTable}</span>
                      {isSelected && <Check size={14} className="gs-option-check" />}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
