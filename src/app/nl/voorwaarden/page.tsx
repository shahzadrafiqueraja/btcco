import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Algemene Voorwaarden & Risicowaarschuwing | BTCCO",
  description: "Algemene gebruiksvoorwaarden en uitsluiting van financiële aansprakelijkheid op BTCCO.",
  alternates: {
    canonical: "https://btcco.online/nl/voorwaarden",
    languages: {
      en: "https://btcco.online/terms",
      es: "https://btcco.online/es/terminos",
      de: "https://btcco.online/de/nutzungsbedingungen",
      fr: "https://btcco.online/fr/conditions",
      pt: "https://btcco.online/pt/termos",
      it: "https://btcco.online/it/termini",
      pl: "https://btcco.online/pl/regulamin",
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
      nl: "https://btcco.online/nl/voorwaarden",
      "x-default": "https://btcco.online/terms",
    },
  },
};

export default function VoorwaardenPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Algemene Voorwaarden
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          Welkom bij BTCCO. Door deze website te bezoeken en te gebruiken, ga je akkoord met deze algemene gebruiksvoorwaarden en de geldende wet- en regelgeving.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Uitsluiting van Financieel Advies</h2>
        <p>
          De tools, calculators en data op BTCCO zijn uitsluitend bedoeld voor educatieve en informatieve doeleinden. Niets op deze website vormt financieel, fiscaal, juridisch of beleggingsadvies. Cryptovaluta zijn zeer volatiele activa met een risico op volledig verlies van je inleg. Beleg nooit geld dat je niet kunt missen.
        </p>
      </div>
    </div>
  );
}
