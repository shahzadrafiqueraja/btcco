import type { Metadata } from "next";
import ToolsGridPt from "@/components/ToolsGridPt";

export const metadata: Metadata = {
  title: "Todas as Ferramentas e Calculadoras Bitcoin Gratuitas | BTCCO",
  description:
    "Acesse a coleção completa de mais de 35 ferramentas Bitcoin gratuitas: calculadoras de lucro, DCA, satoshis, mineração e gráficos. Sem necessidade de cadastro.",
  alternates: {
    canonical: "https://btcco.online/pt/ferramentas",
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

export default function FerramentasPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Todas as Ferramentas Bitcoin & Criptomoedas
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35+ ferramentas profissionais — 100% gratuitas, sem necessidade de cadastro, sem anúncios invasivos e sem limites.
      </p>
      <ToolsGridPt />
    </div>
  );
}
