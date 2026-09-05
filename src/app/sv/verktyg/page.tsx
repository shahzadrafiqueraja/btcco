import type { Metadata } from "next";
import ToolsGridSv from "@/components/ToolsGridSv";

export const metadata: Metadata = {
  title: "Alla Gratis Bitcoin- och Kryptoverktyg | BTCCO",
  description:
    "Utforska över 35 gratis Bitcoin-kalkylatorer: nettovinst, DCA-simulator, Satoshi till SEK, mining-lönsamhet och teknisk analys. Använd direkt utan registrering.",
  alternates: {
    canonical: "https://btcco.online/sv/verktyg",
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

export default function ToolsCatalogPageSv() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Alla Bitcoin- och Kryptoverktyg
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35 professionella kalkylatorer — 100% gratis, utan registrering och utan störande annonser.
      </p>
      <ToolsGridSv />
    </div>
  );
}
