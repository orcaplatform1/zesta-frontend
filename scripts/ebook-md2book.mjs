import fs from "node:fs";
// Kullanım: node scripts/ebook-md2book.mjs <kitap.md> data/ebook/<slug>.ts
// Biçim için frontend/CLAUDE.md "E-kitap" bölümüne bakın.
const [, , src, out] = process.argv;
const raw = fs.readFileSync(src, "utf8").replace(/\r\n/g, "\n");
const front = (raw.match(/^---\n([\s\S]*?)\n---\n/) || [, ""])[1];
const kapak = (front.match(/^kapak:\s*(.+)$/m) || [])[1]?.trim();
if (!kapak) throw new Error("frontmatter: kapak yok");
const body = raw.replace(/^---\n[\s\S]*?\n---\n/, "");
const parts = body.split(/^<!-- SAYFA (\d+)[^>]*-->\n/m);
const pages = [];
for (let i = 1; i < parts.length; i += 2) pages.push({ n: parseInt(parts[i], 10), lines: parts[i + 1].replace(/\s+$/, "").split("\n") });
const toplam = parseInt((front.match(/^toplam_sayfa:\s*(\d+)/m) || [])[1] ?? "0", 10);
if (toplam && pages.length !== toplam) throw new Error("sayfa sayısı " + pages.length);
pages.forEach((p, i) => { if (p.n !== i + 1) throw new Error("sıra hatası " + p.n); });
const q = (s) => JSON.stringify(s);
const tl = (s) => "`" + s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${") + "`";
const stripItalic = (s) => { const m = s.match(/^\*(.+)\*$/); if (!m) throw new Error("italik değil: " + s); return m[1]; };
let toc = [];
const outPages = [`  {\n    id: "cover",\n    pageNumber: 0,\n    type: "cover",\n    image: "/ebook/cover/${kapak}",\n  },`];
let meta = {};
for (const p of pages) {
  const L = p.lines;
  const pad = String(p.n).padStart(2, "0");
  if (p.n === 1) {
    meta = { brand: L[0], title: L[1].replace(/^# /, ""), titleNote: L[2].replace(/^## /, ""), subtitle: stripItalic(L[3]), author: L[4] };
    if (L.length !== 5) throw new Error("sayfa 1 satır");
    outPages.push(`  {\n    id: "inside-cover",\n    pageNumber: 1,\n    type: "inside-cover",\n    title: BOOK_TITLE,\n    subtitle: BOOK_SUBTITLE,\n  },`);
  } else if (p.n === 2) {
    meta.colophonTitle = L[0];
    meta.colophon = L.slice(1, -1).map((l) => { const k = l.indexOf(": "); return [l.slice(0, k), l.slice(k + 2)]; });
    meta.colophonNote = L[L.length - 1];
    outPages.push(`  {\n    id: "colophon",\n    pageNumber: 2,\n    type: "colophon",\n    title: BOOK_TITLE,\n  },`);
  } else if (p.n === 3) {
    meta.tocHeading = L[0];
    toc = L.slice(1).map((l) => { const m = l.match(/^(.*) — (\d+)$/); if (!m) throw new Error("toc: " + l); return { title: m[1], pageNumber: parseInt(m[2], 10) }; });
    outPages.push(`  {\n    id: "toc",\n    pageNumber: 3,\n    type: "toc",\n    title: "İçindekiler",\n  },`);
  } else if (/^BÖLÜM \d+$/.test(L[0])) {
    if (L.length !== 3 || !L[1].startsWith("# ")) throw new Error("bölüm kapağı " + p.n);
    outPages.push(`  {\n    id: "p${pad}",\n    pageNumber: ${p.n},\n    type: "chapter",\n    chapterNumber: ${parseInt(L[0].slice(6), 10)},\n    title: ${q(L[1].slice(2))},\n    subtitle: ${q(stripItalic(L[2]))},\n  },`);
  } else {
    let title; let rest = L;
    if (L[0].startsWith("## ")) { title = L[0].slice(3); rest = L.slice(1); }
    if (rest.some((l) => /^#|^<!--/.test(l))) throw new Error("beklenmeyen işaret " + p.n);
    const content = rest.join("\n").trim();
    outPages.push(`  {\n    id: "p${pad}",\n    pageNumber: ${p.n},\n    type: "text",\n${title ? `    title: ${q(title)},\n` : ""}    content: ${tl(content)},\n  },`);
  }
}
const ts = `// Kaynak: ${src.split("/").pop()} (dönüştürüldükten sonra silindi).
// Metin kaynak dosyayla birebir aynıdır; sayfa numaraları "<!-- SAYFA XX -->" işaretlerine karşılık gelir.
import type { BookPage, TableOfContentsEntry } from "./zarafetin-izinde";

export const BOOK_TITLE = ${q(meta.title)};
export const BOOK_TITLE_NOTE = ${q(meta.titleNote)};
export const BOOK_SUBTITLE = ${q(meta.subtitle)};
export const BOOK_BRAND_LINE = ${q(meta.brand)};
export const BOOK_AUTHOR_LINE = ${q(meta.author)};
export const COLOPHON_TITLE = ${q(meta.colophonTitle)};
export const COLOPHON_ROWS: [string, string][] = ${JSON.stringify(meta.colophon)};
export const COLOPHON_NOTE = ${q(meta.colophonNote)};

export const TABLE_OF_CONTENTS: TableOfContentsEntry[] = [
${toc.map((t) => `  { title: ${q(t.title)}, pageNumber: ${t.pageNumber} },`).join("\n")}
];

export const BOOK_PAGES: BookPage[] = [
${outPages.join("\n")}
];

export const TOTAL_PAGES = BOOK_PAGES.length; // ${outPages.length}
`;
fs.writeFileSync(out, ts);
console.log("ok", outPages.length, "sayfa;", toc.length, "içindekiler", JSON.stringify(meta));
