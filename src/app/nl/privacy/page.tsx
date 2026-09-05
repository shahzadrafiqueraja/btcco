import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacybeleid (AVG / GDPR) | BTCCO",
  description: "Privacybeleid en gegevensbescherming volgens de Algemene Verordening Gegevensbescherming (AVG) op BTCCO.",
  alternates: {
    canonical: "https://btcco.online/nl/privacy",
    languages: {
      en: "https://btcco.online/privacy",
      es: "https://btcco.online/es/privacidad",
      de: "https://btcco.online/de/datenschutz",
      fr: "https://btcco.online/fr/confidentialite",
      pt: "https://btcco.online/pt/privacidade",
      it: "https://btcco.online/it/privacy",
      pl: "https://btcco.online/pl/prywatnosc",
      tr: "https://btcco.online/tr/gizlilik",
      sv: "https://btcco.online/sv/integritetspolicy",
      ro: "https://btcco.online/ro/politica-de-confidentialitate",
      id: "https://btcco.online/id/kebijakan-privasi",
      ru: "https://btcco.online/ru/politika-konfidencialnosti",
      uk: "https://btcco.online/uk/polityka-konfidentsiinosti",
      vi: "https://btcco.online/vi/chinh-sach-bao-mat",
      ja: "https://btcco.online/ja/puraibasi-porisi",
      ko: "https://btcco.online/ko/gaein-jeongbo-cheori-bangchim",
      zh: "https://btcco.online/zh/yinsi-zhengce",
      ar: "https://btcco.online/ar/siyasat-al-khususiyah",
      nl: "https://btcco.online/nl/privacy",
      "x-default": "https://btcco.online/privacy",
    },
  },
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Privacybeleid (AVG / GDPR)
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          Bij BTCCO (btcco.online), bereikbaar via https://btcco.online, is de privacy van onze bezoekers een van onze absolute prioriteiten. Dit privacybeleid beschrijft welke gegevens worden verwerkt en hoe wij omgaan met gegevens volgens de Europese Algemene Verordening Gegevensbescherming (AVG).
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Lokale Verwerking van Financiële Gegevens</h2>
        <p>
          Alle getallen en bedragen die je invoert in onze calculators (inleg, aankoopkoersen, portfoliobalansen) worden strikt lokaal aan de client-zijde in jouw eigen browser berekend. Er worden geen financiële gegevens of portefeuillesaldi naar onze servers verzonden of in databases opgeslagen.
        </p>
      </div>
    </div>
  );
}
