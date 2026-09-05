import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conditions Générales d'Utilisation & Avertissement Financier | BTCCO",
  description: "Conditions d'utilisation et clause de non-responsabilité financière sur BTCCO.",
  alternates: {
    canonical: "https://btcco.online/fr/conditions",
    languages: {
      en: "https://btcco.online/terms",
      es: "https://btcco.online/es/terminos",
      de: "https://btcco.online/de/nutzungsbedingungen",
      fr: "https://btcco.online/fr/conditions",
      pt: "https://btcco.online/pt/termos",
      it: "https://btcco.online/it/termini",
      nl: "https://btcco.online/nl/voorwaarden",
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
      "x-default": "https://btcco.online/terms",
    },
  },
};

export default function ConditionsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Conditions Générales d'Utilisation
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          Bienvenue sur BTCCO. En accédant à ce site web, vous acceptez d'être lié par les présentes conditions générales d'utilisation ainsi que par toutes les lois applicables.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Avertissement sur les Risques Financiers</h2>
        <p>
          Les informations, simulateurs et outils fournis sur BTCCO sont destinés uniquement à des fins éducatives et d'information générale. Ils ne constituent en aucun cas des conseils en investissement, des recommandations financières ou des incitations à acheter ou vendre des actifs numériques. Les cryptomonnaies sont des actifs à forte volatilité comportant un risque substantiel de perte en capital.
        </p>
      </div>
    </div>
  );
}
