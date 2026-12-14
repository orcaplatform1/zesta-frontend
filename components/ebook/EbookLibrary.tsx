"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { EbookPassword } from "./EbookPassword";
import { EbookReader } from "./EbookReader";
import { EBOOK_LIBRARY, findBook, type EbookBook } from "@/data/ebook/library";
import { isEbookUnlocked, setEbookUnlocked } from "@/lib/ebook.config";

const bottomTextStyle: React.CSSProperties = {
  fontFamily: "var(--font-manrope), sans-serif",
  fontSize: 13, letterSpacing: "0.12em", color: "rgba(185,138,85,0.85)",
  textTransform: "uppercase", whiteSpace: "nowrap", fontWeight: 600,
  background: "none", border: "none", cursor: "pointer", padding: "8px 4px",
};

export function EbookLibrary({ initialSlug, initialPage }: { initialSlug?: string; initialPage?: number }) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  // null: kod penceresi kapalı · "": alttaki yazıdan açıldı · slug: o kitap için açıldı
  const [pending, setPending] = useState<string | null>(null);
  const [active, setActive] = useState<{ book: EbookBook; page: number } | null>(null);

  useEffect(() => {
    setMounted(true);
    const ok = isEbookUnlocked();
    setUnlocked(ok);
    const book = findBook(initialSlug);
    if (!book) return;
    if (ok) {
      const p = initialPage && initialPage > 0 && initialPage < book.pages.length ? initialPage : 1;
      setActive({ book, page: p });
    } else {
      setPending(book.slug);
    }
  }, [initialSlug, initialPage]);

  function openBook(book: EbookBook) {
    setActive({ book, page: 1 });
    router.replace(`?kitap=${book.slug}`, { scroll: false });
  }

  function onCoverClick(book: EbookBook) {
    if (unlocked) openBook(book);
    else setPending(book.slug);
  }

  function onUnlock() {
    setUnlocked(true);
    const book = findBook(pending);
    setPending(null);
    if (book) openBook(book);
  }

  function backToLibrary() {
    setActive(null);
    router.replace("/ekitap", { scroll: false });
  }

  function logout() {
    setEbookUnlocked(false);
    setUnlocked(false);
    backToLibrary();
  }

  if (active) {
    return (
      <EbookReader
        key={active.book.slug}
        book={active.book}
        initialPage={active.page}
        onClose={backToLibrary}
        onLogout={logout}
      />
    );
  }

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 100, background: "#080A0A", overflowY: "auto" }}>
      <div style={{ minHeight: "100%", display: "flex", flexDirection: "column", alignItems: "center", padding: "72px clamp(12px, 4vw, 24px) 64px" }}>
        <div style={{
          width: "100%", maxWidth: 1080,
          display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: "clamp(20px, 5vw, 64px) clamp(10px, 4vw, 48px)", justifyItems: "center",
        }}>
          {EBOOK_LIBRARY.map((book) => (
            <button
              key={book.slug}
              onClick={() => onCoverClick(book)}
              aria-label={book.title}
              style={{ background: "none", border: "none", padding: 0, cursor: "pointer", width: "100%", display: "flex", justifyContent: "center" }}
            >
              <div style={{
                position: "relative",
                width: "100%", maxWidth: 300, aspectRatio: "2 / 3",
                transform: "perspective(900px) rotateY(-8deg) rotateX(1deg)",
                borderRadius: 3,
                overflow: "hidden",
                boxShadow: "24px 24px 90px rgba(0,0,0,0.95), -6px 0 24px rgba(0,0,0,0.5), inset -4px 0 12px rgba(0,0,0,0.4)",
                background: "#000",
              }}>
                <Image src={book.cover} alt={book.title} fill sizes="(max-width: 768px) 33vw, 300px" style={{ objectFit: "cover" }} priority />
              </div>
            </button>
          ))}
        </div>

        <div style={{ marginTop: 72, minHeight: 40 }}>
          {mounted && (unlocked ? (
            <button onClick={logout} style={bottomTextStyle}>Çıkış Yap</button>
          ) : (
            <button onClick={() => setPending("")} style={bottomTextStyle}>Okumak için Tıklayın</button>
          ))}
        </div>
      </div>

      {pending !== null && (
        <EbookPassword
          context={findBook(pending) ? "book" : "library"}
          onUnlock={onUnlock}
          onClose={() => setPending(null)}
        />
      )}
    </div>
  );
}
