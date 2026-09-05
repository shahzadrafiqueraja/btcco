import type { Metadata } from "next";
import ToolsGridIt from "@/components/ToolsGridIt";

export const metadata: Metadata = {
  title: "Tutti gli Strumenti e Calcolatori Bitcoin Gratuiti | BTCCO",
  description:
    "Accedi alla collezione completa di oltre 35 strumenti Bitcoin gratuiti: calcolatori di profitto, DCA, satoshi, mining e grafici. Nessuna registrazione richiesta.",
  alternates: {
    canonical: "https://btcco.online/it/strumenti",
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

export default function StrumentiPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Tutti gli Strumenti Bitcoin & Criptovalute
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35+ strumenti professionali — 100% gratuiti, senza obbligo di registrazione, senza pubblicità invasiva e senza limiti.
      </p>
      <ToolsGridIt />
    </div>
  );
}
