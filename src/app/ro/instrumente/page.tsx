import type { Metadata } from "next";
import ToolsGridRo from "@/components/ToolsGridRo";

export const metadata: Metadata = {
  title: "Toate Instrumentele Gratuite de Bitcoin & Crypto | BTCCO",
  description:
    "Descoperă peste 35 de calculatoare Bitcoin gratuite: profit net, simulare DCA, convertor Satoshi în Lei, profitabilitate minerit și analiză tehnică.",
  alternates: {
    canonical: "https://btcco.online/ro/instrumente",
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

export default function ToolsCatalogPageRo() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Toate Instrumentele Bitcoin și Crypto
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35 de calculatoare profesionale — 100% gratuite, fără înregistrare și fără reclame intruzive.
      </p>
      <ToolsGridRo />
    </div>
  );
}
