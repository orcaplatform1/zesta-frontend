import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { EbookLibrary } from "@/components/ebook/EbookLibrary";

export const metadata: Metadata = pageMetadata({
  title: "E-Kitap Kütüphanesi | Zesta Art&Design",
  description: "Zesta Art&Design e-kitap kütüphanesi: Zarafetin İzinde, Taşın Hafızası.",
  path: "/ekitap",
});

interface Props {
  searchParams: Promise<{ kitap?: string; sayfa?: string }>;
}

export default async function EkitapPage({ searchParams }: Props) {
  const params = await searchParams;
  const initialPage = parseInt(params.sayfa ?? "0", 10) || 0;
  return <EbookLibrary initialSlug={params.kitap} initialPage={initialPage} />;
}
