"use client";

import { useState, type FormEvent } from "react";
import { setEbookUnlocked } from "@/lib/ebook.config";

interface Props {
  onUnlock: () => void;
  /** Pencere dışına veya × ikonuna basılınca */
  onClose: () => void;
  /** Kapaktan açıldıysa "book", alttaki yazıdan açıldıysa "library" */
  context: "book" | "library";
}

const LABEL = "ZESTA ART&DESIGN";

function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
      <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  );
}

export function EbookPassword({ onUnlock, onClose, context }: Props) {
  const [code, setCode] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/ebook-verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      if (res.ok) {
        setEbookUnlocked(true);
        onUnlock();
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "Kod geçersiz. Lütfen tekrar deneyin.");
      }
    } catch {
      setError("Bağlantı hatası. Lütfen tekrar deneyin.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-5"
      style={{ background: "rgba(0,0,0,0.72)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-[380px] px-7 py-10 text-center rounded-2xl"
        style={{ background: "#080808", border: "1px solid rgba(185,138,85,0.22)", boxShadow: "0 30px 90px rgba(0,0,0,0.85)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Kapat"
          style={{
            position: "absolute", top: 12, right: 14, background: "none", border: "none",
            cursor: "pointer", color: "rgba(185,138,85,0.7)", fontSize: 24, lineHeight: 1, padding: 4,
          }}
        >
          ×
        </button>
        <div className="mb-8">
          <p className="font-display text-[11px] tracking-[0.22em] uppercase mb-4" style={{ color: "#B98A55" }}>
            {LABEL}
          </p>
          <h2 className="font-display text-[28px] font-normal leading-tight" style={{ color: "#E9DDC9" }}>
            Erişim Kodu
          </h2>
          <p className="mt-3 text-[13px] leading-relaxed" style={{ color: "rgba(233,221,201,0.5)" }}>
            {context === "book"
              ? "Bu kitabı okumak için erişim kodunuzu girin."
              : "Kitapları okumak için erişim kodunuzu girin."}
          </p>
        </div>

        <form onSubmit={submit} className="flex flex-col gap-3">
          <div style={{ position: "relative" }}>
            <input
              type={show ? "text" : "password"}
              value={code}
              onChange={(e) => { setCode(e.target.value); setError(""); }}
              placeholder="Erişim kodu"
              autoFocus
              autoComplete="off"
              className="w-full h-12 rounded-full text-center text-[15px] tracking-[0.2em] outline-none transition-all duration-200"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: error ? "1px solid rgba(220,80,80,0.6)" : "1px solid rgba(185,138,85,0.3)",
                color: "#E9DDC9",
                paddingRight: 48,
                paddingLeft: 48,
              }}
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              aria-label={show ? "Kodu gizle" : "Kodu göster"}
              style={{
                position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)",
                background: "none", border: "none", cursor: "pointer",
                color: "rgba(185,138,85,0.6)",
                display: "flex", alignItems: "center", justifyContent: "center",
                padding: 4,
                transition: "color 180ms",
              }}
            >
              <EyeIcon open={show} />
            </button>
          </div>

          {error && (
            <p className="text-[12px]" style={{ color: "rgba(220,80,80,0.9)" }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy || !code.trim()}
            className="h-12 rounded-full font-semibold text-[12px] tracking-[0.14em] uppercase transition-all duration-200 disabled:opacity-40"
            style={{ background: "#B98A55", color: "#0B0B0B" }}
          >
            {busy ? "Doğrulanıyor..." : "Kitabı Aç"}
          </button>
        </form>
      </div>
    </div>
  );
}
