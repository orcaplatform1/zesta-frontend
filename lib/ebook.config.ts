export const MASTER_BOOK_WIDTH = 1024;
export const MASTER_BOOK_HEIGHT = 1536;
export const ASPECT_RATIO = MASTER_BOOK_HEIGHT / MASTER_BOOK_WIDTH; // 1.5

export const PAGE_FLIP_DURATION = 650; // ms
export const SWIPE_THRESHOLD = 50; // px
export const PRELOAD_DISTANCE = 1; // adjacent pages

// Kütüphane oturumu: erişim kodu doğrulanınca localStorage'a yazılır, "Çıkış yap" ile silinir.
// Kitaba özel ilerleme anahtarları data/ebook/library.ts içindedir (progressKey).
export const EBOOK_SESSION_KEY = "zesta_ebook_library_unlocked";

export function isEbookUnlocked(): boolean {
  try { return localStorage.getItem(EBOOK_SESSION_KEY) === "1"; } catch { return false; }
}

export function setEbookUnlocked(on: boolean) {
  try {
    if (on) localStorage.setItem(EBOOK_SESSION_KEY, "1");
    else localStorage.removeItem(EBOOK_SESSION_KEY);
  } catch {}
}
