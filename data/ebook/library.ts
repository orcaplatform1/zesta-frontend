// E-kitap kütüphanesi — /ekitap sayfasında listelenen kitapların TEK kaynağı.
// Yeni kitap: data/ebook/<slug>.ts dosyasını oluştur, aşağıya bir EbookBook nesnesi ekle.
// Liste sırası = kütüphanedeki gösterim sırası.
import type { BookPage, TableOfContentsEntry } from "./zarafetin-izinde";
import * as zarafet from "./zarafetin-izinde";
import * as tasin from "./tasin-hafizasi";
import * as isigin from "./isigin-yeniden-dogusu";
import * as golge from "./golgenin-ihtisami";
import * as kirilan from "./kirilan-cerceve";
import * as bugun from "./bugunun-aynasi";

export type EbookBook = {
  slug: string;
  title: string;
  /** İç kapakta başlığın altındaki satır (ör. "(Antik Çağ)") */
  titleNote?: string;
  subtitle: string;
  /** İç kapak üst satırı ve kapanış sayfası marka satırı */
  brand: string;
  /** İç kapak alt satırı */
  author: string;
  cover: string;
  colophonRows: [string, string][];
  colophonNote: string;
  toc: TableOfContentsEntry[];
  pages: BookPage[];
  /** "Sayfa X'den devam et" hafızası için localStorage anahtarı (kitaba özel) */
  progressKey: string;
};

export const EBOOK_LIBRARY: EbookBook[] = [
  {
    slug: "zarafetin-izinde",
    title: zarafet.BOOK_TITLE,
    subtitle: zarafet.BOOK_SUBTITLE,
    brand: zarafet.BOOK_BRAND,
    author: zarafet.BOOK_AUTHOR,
    cover: "/ebook/cover/zarafetin-izinde.png",
    colophonRows: [
      ["Yazar", zarafet.BOOK_AUTHOR],
      ["Marka", zarafet.BOOK_BRAND],
      ["Yayın Yılı", "2026"],
      ["Tüm Hakları Saklıdır", `© 2026 ${zarafet.BOOK_BRAND}`],
    ],
    colophonNote: "Bu kitabın tamamı veya bir bölümü, Zesta'nın yazılı izni olmaksızın herhangi bir biçimde yeniden basılamaz.",
    toc: zarafet.TABLE_OF_CONTENTS,
    pages: zarafet.BOOK_PAGES,
    // Mevcut okuma kayıtları korunsun diye eski anahtar değiştirilmedi.
    progressKey: "zesta_ebook_zarafetin_izinde_progress",
  },
  {
    slug: "tasin-hafizasi",
    title: tasin.BOOK_TITLE,
    titleNote: tasin.BOOK_TITLE_NOTE,
    subtitle: tasin.BOOK_SUBTITLE,
    brand: tasin.BOOK_BRAND_LINE,
    author: tasin.BOOK_AUTHOR_LINE,
    cover: "/ebook/cover/tasin-hafizasi.png",
    colophonRows: tasin.COLOPHON_ROWS,
    colophonNote: tasin.COLOPHON_NOTE,
    toc: tasin.TABLE_OF_CONTENTS,
    pages: tasin.BOOK_PAGES,
    progressKey: "zesta_ebook_tasin_hafizasi_progress",
  },
  {
    slug: "isigin-yeniden-dogusu",
    title: isigin.BOOK_TITLE,
    titleNote: isigin.BOOK_TITLE_NOTE,
    subtitle: isigin.BOOK_SUBTITLE,
    brand: isigin.BOOK_BRAND_LINE,
    author: isigin.BOOK_AUTHOR_LINE,
    cover: "/ebook/cover/isigin-yeniden-dogusu.png",
    colophonRows: isigin.COLOPHON_ROWS,
    colophonNote: isigin.COLOPHON_NOTE,
    toc: isigin.TABLE_OF_CONTENTS,
    pages: isigin.BOOK_PAGES,
    progressKey: "zesta_ebook_isigin_yeniden_dogusu_progress",
  },
  {
    slug: "golgenin-ihtisami",
    title: golge.BOOK_TITLE,
    titleNote: golge.BOOK_TITLE_NOTE,
    subtitle: golge.BOOK_SUBTITLE,
    brand: golge.BOOK_BRAND_LINE,
    author: golge.BOOK_AUTHOR_LINE,
    cover: "/ebook/cover/golgenin-ihtisami.png",
    colophonRows: golge.COLOPHON_ROWS,
    colophonNote: golge.COLOPHON_NOTE,
    toc: golge.TABLE_OF_CONTENTS,
    pages: golge.BOOK_PAGES,
    progressKey: "zesta_ebook_golgenin_ihtisami_progress",
  },
  {
    slug: "kirilan-cerceve",
    title: kirilan.BOOK_TITLE,
    titleNote: kirilan.BOOK_TITLE_NOTE,
    subtitle: kirilan.BOOK_SUBTITLE,
    brand: kirilan.BOOK_BRAND_LINE,
    author: kirilan.BOOK_AUTHOR_LINE,
    cover: "/ebook/cover/kirilan-cerceve.png",
    colophonRows: kirilan.COLOPHON_ROWS,
    colophonNote: kirilan.COLOPHON_NOTE,
    toc: kirilan.TABLE_OF_CONTENTS,
    pages: kirilan.BOOK_PAGES,
    progressKey: "zesta_ebook_kirilan_cerceve_progress",
  },
  {
    slug: "bugunun-aynasi",
    title: bugun.BOOK_TITLE,
    titleNote: bugun.BOOK_TITLE_NOTE,
    subtitle: bugun.BOOK_SUBTITLE,
    brand: bugun.BOOK_BRAND_LINE,
    author: bugun.BOOK_AUTHOR_LINE,
    cover: "/ebook/cover/bugunun-aynasi.png",
    colophonRows: bugun.COLOPHON_ROWS,
    colophonNote: bugun.COLOPHON_NOTE,
    toc: bugun.TABLE_OF_CONTENTS,
    pages: bugun.BOOK_PAGES,
    progressKey: "zesta_ebook_bugunun_aynasi_progress",
  },
];

export function findBook(slug: string | null | undefined): EbookBook | undefined {
  return slug ? EBOOK_LIBRARY.find((b) => b.slug === slug) : undefined;
}
