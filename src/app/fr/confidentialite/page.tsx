import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de Confidentialité | BTCCO",
  description: "Politique de confidentialité et protection des données personnelles (RGPD) sur BTCCO.",
  alternates: {
    canonical: "https://btcco.online/fr/confidentialite",
    languages: {
      en: "https://btcco.online/privacy",
      es: "https://btcco.online/es/privacidad",
      de: "https://btcco.online/de/datenschutz",
      fr: "https://btcco.online/fr/confidentialite",
      pt: "https://btcco.online/pt/privacidade",
      it: "https://btcco.online/it/privacy",
      nl: "https://btcco.online/nl/privacy",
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
      "x-default": "https://btcco.online/privacy",
    },
  },
};

export default function ConfidentialitePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Politique de Confidentialité (RGPD)
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          Chez BTCCO (btcco.online), accessible depuis https://btcco.online, la confidentialité de nos visiteurs constitue l'une de nos priorités absolues. Ce document décrit les types d'informations collectées et la façon dont elles sont traitées conformément au Règlement Général sur la Protection des Données (RGPD).
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Exécution Locale des Données Financières</h2>
        <p>
          L'intégralité des données saisies dans nos calculateurs (montants d'investissement, prix d'achat, détentions de portefeuille) est traitée exclusivement côté client dans votre navigateur. Aucune donnée financière personnelle n'est envoyée à nos serveurs ni stockée dans une base de données.
        </p>
      </div>
    </div>
  );
}
