import type { Metadata } from "next";
import ToolsGridUk from "@/components/ToolsGridUk";

export const metadata: Metadata = {
  title: "Всі Безкоштовні Інструменти Bitcoin та Криптовалют | BTCCO",
  description:
    "Досліджуйте понад 35 безкоштовних калькуляторів Bitcoin: чистий прибуток, симуляція DCA, конвертер Сатоші в гривні, окупність майнінгу та теханаліз.",
  alternates: {
    canonical: "https://btcco.online/uk/instrumenty",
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

export default function ToolsCatalogPageUk() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Всі Інструменти Bitcoin та Криптовалют
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35 професійних калькуляторів — 100% безкоштовно, без реєстрації та нав'язливої реклами.
      </p>
      <ToolsGridUk />
    </div>
  );
}
