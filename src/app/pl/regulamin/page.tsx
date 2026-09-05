import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Regulamin Serwisu & Zastrzeżenie Prawne | BTCCO",
  description: "Warunki korzystania z serwisu oraz wyłączenie odpowiedzialności finansowej na platformie BTCCO.",
  alternates: {
    canonical: "https://btcco.online/pl/regulamin",
    languages: {
      en: "https://btcco.online/terms",
      es: "https://btcco.online/es/terminos",
      de: "https://btcco.online/de/nutzungsbedingungen",
      fr: "https://btcco.online/fr/conditions",
      pt: "https://btcco.online/pt/termos",
      it: "https://btcco.online/it/termini",
      nl: "https://btcco.online/nl/voorwaarden",
      tr: "https://btcco.online/tr/kosullar",
      sv: "https://btcco.online/sv/anvandarvillkor",
      ro: "https://btcco.online/ro/termeni-si-conditii",
      id: "https://btcco.online/id/syarat-ketentuan",
      ru: "https://btcco.online/ru/usloviya-ispolzovaniya",
      uk: "https://btcco.online/uk/umovy-vykorystannya",
      vi: "https://btcco.online/vi/dieu-khoan-su-dung",
      ja: "https://btcco.online/ja/riyou-kiyaku",
      ko: "https://btcco.online/ko/iyong-yakgwan",
      zh: "https://btcco.online/zh/fuwu-tiaokuan",
      ar: "https://btcco.online/ar/shurut-al-khidmah",
      pl: "https://btcco.online/pl/regulamin",
      "x-default": "https://btcco.online/terms",
    },
  },
};

export default function RegulaminPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Regulamin Serwisu
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          Witamy w serwisie BTCCO. Korzystając z tej witryny, akceptujesz poniższy regulamin oraz obowiązujące przepisy prawa.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Wyłączenie Doradztwa Finansowego</h2>
        <p>
          Narzędzia, kalkulatory oraz analizy prezentowane na łamach BTCCO służą wyłącznie celom edukacyjnym i informacyjnym. Żadne materiały nie stanowią porady inwestycyjnej, podatkowej ani rekomendacji w rozumieniu przepisów o obrocie instrumentami finansowymi. Aktywa cyfrowe cechują się wysoką zmiennością cenową. Inwestuj wyłącznie środki, na których ewentualną stratę możesz sobie pozwolić.
        </p>
      </div>
    </div>
  );
}
