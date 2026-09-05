import type { Metadata } from "next";
import ToolsGridTr from "@/components/ToolsGridTr";

export const metadata: Metadata = {
  title: "Tüm Ücretsiz Bitcoin ve Kripto Para Araçları | BTCCO",
  description:
    "35'ten fazla ücretsiz Bitcoin aracını keşfedin: net kâr, DCA simülasyonu, Satoshi TL çevirici, madencilik kârlılığı ve grafik analizleri. Kayıt olmadan anında kullanın.",
  alternates: {
    canonical: "https://btcco.online/tr/araclar",
    languages: {
      en: "https://btcco.online/tools",
      es: "https://btcco.online/es/herramientas",
      de: "https://btcco.online/de/werkzeuge",
      fr: "https://btcco.online/fr/outils",
      pt: "https://btcco.online/pt/ferramentas",
      it: "https://btcco.online/it/strumenti",
      nl: "https://btcco.online/nl/tools",
      pl: "https://btcco.online/pl/narzedzia",
      tr: "https://btcco.online/tr/araclar",
      sv: "https://btcco.online/sv/verktyg",
      ro: "https://btcco.online/ro/instrumente",
      id: "https://btcco.online/id/alat",
      ru: "https://btcco.online/ru/instrumenty",
      uk: "https://btcco.online/uk/instrumenty",
      vi: "https://btcco.online/vi/cong-cu",
      ja: "https://btcco.online/ja/tsuru",
      ko: "https://btcco.online/ko/dogu",
      zh: "https://btcco.online/zh/gongju",
      ar: "https://btcco.online/ar/adawat",
      "x-default": "https://btcco.online/tools",
    },
  },
};

export default function ToolsCatalogPageTr() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Tüm Bitcoin ve Kripto Para Araçları
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35'ten fazla profesyonel hesaplayıcı — %100 ücretsiz, kayıt gerekmeden, can sıkıcı reklamlar olmadan.
      </p>
      <ToolsGridTr />
    </div>
  );
}
