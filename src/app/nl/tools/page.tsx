import type { Metadata } from "next";
import ToolsGridNl from "@/components/ToolsGridNl";

export const metadata: Metadata = {
  title: "Alle Gratis Bitcoin & Crypto Tools en Calculators | BTCCO",
  description:
    "Bekijk het complete overzicht van meer dan 35 gratis Bitcoin tools: winstcalculators, DCA, satoshi omrekenen, mining en grafieken. Geen account vereist.",
  alternates: {
    canonical: "https://btcco.online/nl/tools",
    languages: {
      en: "https://btcco.online/tools",
      es: "https://btcco.online/es/herramientas",
      de: "https://btcco.online/de/werkzeuge",
      fr: "https://btcco.online/fr/outils",
      pt: "https://btcco.online/pt/ferramentas",
      it: "https://btcco.online/it/strumenti",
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
      nl: "https://btcco.online/nl/tools",
      "x-default": "https://btcco.online/tools",
    },
  },
};

export default function ToolsCatalogPageNl() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Alle Bitcoin & Crypto Calculators
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35+ professionele tools — 100% gratis, zonder registratieplicht, zonder opdringerige pop-ups en zonder limieten.
      </p>
      <ToolsGridNl />
    </div>
  );
}
