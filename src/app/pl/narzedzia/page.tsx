import type { Metadata } from "next";
import ToolsGridPl from "@/components/ToolsGridPl";

export const metadata: Metadata = {
  title: "Wszystkie Darmowe Kalkulatory i Narzędzia Bitcoin | BTCCO",
  description:
    "Przeglądaj pełny katalog ponad 35 bezpłatnych narzędzi Bitcoin: kalkulatory zysku, DCA, przelicznik satoshi na PLN, mining i wykresy. Bez logowania i bez limitów.",
  alternates: {
    canonical: "https://btcco.online/pl/narzedzia",
    languages: {
      en: "https://btcco.online/tools",
      es: "https://btcco.online/es/herramientas",
      de: "https://btcco.online/de/werkzeuge",
      fr: "https://btcco.online/fr/outils",
      pt: "https://btcco.online/pt/ferramentas",
      it: "https://btcco.online/it/strumenti",
      nl: "https://btcco.online/nl/tools",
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
      pl: "https://btcco.online/pl/narzedzia",
      "x-default": "https://btcco.online/tools",
    },
  },
};

export default function ToolsCatalogPagePl() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Wszystkie Kalkulatory Bitcoin i Krypto
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        Ponad 35 profesjonalnych narzędzi — w 100% za darmo, bez wymogu rejestracji, bez natrętnych reklam i bez limitów.
      </p>
      <ToolsGridPl />
    </div>
  );
}
