import type { Metadata } from "next";
import ToolsGridRu from "@/components/ToolsGridRu";

export const metadata: Metadata = {
  title: "Все Бесплатные Инструменты Bitcoin и Криптовалют | BTCCO",
  description:
    "Исследуйте более 35 бесплатных калькуляторов Bitcoin: чистая прибыль, симуляция DCA, конвертер Сатоши в рубли, окупаемость майнинга и теханализ.",
  alternates: {
    canonical: "https://btcco.online/ru/instrumenty",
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

export default function ToolsCatalogPageRu() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Все Инструменты Bitcoin и Криптовалют
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35 профессиональных калькуляторов — 100% бесплатно, без регистрации и навязчивой рекламы.
      </p>
      <ToolsGridRu />
    </div>
  );
}
