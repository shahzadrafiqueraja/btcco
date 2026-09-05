import type { Metadata } from "next";
import ToolsGridEs from "@/components/ToolsGridEs";

export const metadata: Metadata = {
  title: "Todas las Herramientas Gratuitas de Bitcoin y Criptomonedas | BTCCO",
  description: "Explora más de 35 herramientas y calculadoras de Bitcoin y cripto: ganancias, DCA, satoshis, liquidación, minería y sentimiento de mercado. 100% gratis.",
  alternates: {
    canonical: "https://btcco.online/es/herramientas",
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

export default function HerramientasPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Todas las Herramientas de Bitcoin y Cripto
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35+ herramientas profesionales — 100% gratuitas, sin registros, sin límites y de uso ilimitado.
      </p>
      <ToolsGridEs />
    </div>
  );
}