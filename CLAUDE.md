@AGENTS.md

## E-kitap sistemi (zesta.tr/ekitap)

- **Kütüphane listesi:** `data/ebook/library.ts` → `EBOOK_LIBRARY` (tek kaynak; liste sırası = gösterim sırası). Yeni kitap: `data/ebook/<slug>.ts` oluştur, `EBOOK_LIBRARY`'ye bir `EbookBook` nesnesi ekle (slug, title, titleNote?, subtitle, brand, author, cover, colophonRows, colophonNote, toc, pages, progressKey).
- **Kapaklar:** `public/ebook/cover/<slug>.png` (/var/www/zesta.tr/frontend/public/ebook/cover/). Zarafetin İzinde kapağı: `/ebook/cover/zarafetin-izinde.png`.
- **Kitap veri dosyası:** `BOOK_PAGES: BookPage[]` + `TABLE_OF_CONTENTS: TableOfContentsEntry[]` (tipler `data/ebook/zarafetin-izinde.ts`). Sayfa türleri: cover, inside-cover, colophon, toc, chapter, artwork, text, closing.
- **.md'den dönüştürme:** her `<!-- SAYFA XX -->` = ayrı sayfa, numara ve sıra dosyadaki gibi. SAYFA 01 başlık (inside-cover: üst marka, kitap adı, not, italik alt başlık, alt satır), SAYFA 02 künye (colophon), SAYFA 03 içindekiler (toc; ≡ menüsü de TABLE_OF_CONTENTS'ten), "BÖLÜM XX KAPAK" = chapter (BÖLÜM 0X, ad, italik alt başlık), diğerleri text ("## " satırı = sayfa başlığı). Metne kelime eklenmez/çıkarılmaz. Dönüştürme sonrası .md public klasöründen silinir (yoksa şifresiz okunur).
- **Dönüştürme betiği:** `node scripts/ebook-md2book.mjs public/ebook/<slug>.md data/ebook/<slug>.ts` (frontend klasöründen). .md başında frontmatter gerekir (`kapak: <slug>.png`, `toplam_sayfa: N`). Betik sayfa sayısı/sırası, italik alt başlık, içindekiler satırı ("Ad — NN") ve bölüm kapağı biçimini denetler, hata varsa durur. Sonra `EBOOK_LIBRARY`'ye kayıt eklenir (yeni `progressKey` ile) ve .md silinir.
- **Kütüphane düzeni:** `components/ebook/EbookLibrary.tsx`; 3 sütunlu ızgara (mobil dahil), kapaklar 2:3 oranında küçülür, boş kutu yok. Altta "Okumak için Tıklayın" (oturum açıkken "Çıkış Yap").
- **Erişim kodu penceresi:** `components/ebook/EbookPassword.tsx`; kütüphane üzerinde modal, koyu yarı saydam örtü, dışarı/× ile kapanır. Palet: zemin #080808, altın #B98A55, metin #E9DDC9; üst etiket "ZESTA ART&DESIGN", buton "Kitabı Aç". Kod `/ebook-verify` ile doğrulanır. Kapaktan açıldıysa doğru koddan sonra o kitap açılır; alttaki yazıdan açıldıysa kütüphanede kalınır. Oturumsuz `?kitap=X&sayfa=Y` linkinde aynı pencere açılır.
- **Oturum:** localStorage `zesta_ebook_library_unlocked` (`lib/ebook.config.ts`), tarayıcı kapanınca da kalır; yalnız "Çıkış Yap" siler.
- **İlerleme:** kitap başına `progressKey` (Zarafetin İzinde: `zesta_ebook_zarafetin_izinde_progress` — eski anahtar, değiştirme).
- **Kural:** Zarafetin İzinde içeriğine, sayfalarına ve sırasına dokunulmaz.
- **Not:** kitap içerikleri istemci JS paketine girer (erişim kodu yalnız arayüzü kilitler).
