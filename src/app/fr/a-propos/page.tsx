import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "À Propos de BTCCO — Outils Bitcoin Gratuits par Jawad JD | BTCCO",
  description:
    "Découvrez l'histoire de BTCCO, fondé par Jawad JD, développeur web, spécialiste SEO avec 14 ans d'expérience et trader actif de Bitcoin.",
  alternates: {
    canonical: "https://btcco.online/fr/a-propos",
    languages: {
      en: "https://btcco.online/about",
      es: "https://btcco.online/es/sobre-nosotros",
      de: "https://btcco.online/de/ueber-uns",
      fr: "https://btcco.online/fr/a-propos",
      pt: "https://btcco.online/pt/sobre-nos",
      it: "https://btcco.online/it/chi-siamo",
      nl: "https://btcco.online/nl/over-ons",
      pl: "https://btcco.online/pl/o-nas",
      tr: "https://btcco.online/tr/hakkimizda",
      sv: "https://btcco.online/sv/om-oss",
      ro: "https://btcco.online/ro/despre-noi",
      id: "https://btcco.online/id/tentang-kami",
      ru: "https://btcco.online/ru/o-nas",
      uk: "https://btcco.online/uk/pro-nas",
      vi: "https://btcco.online/vi/ve-chung-toi",
      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",
      ko: "https://btcco.online/ko/hoesa-sogae",
      zh: "https://btcco.online/zh/guanyu-women",
      ar: "https://btcco.online/ar/man-nahnu",
      "x-default": "https://btcco.online/about",
    },
  },
  openGraph: {
    title: "À Propos de BTCCO",
    description: "Outils Bitcoin et crypto professionnels conçus par un développeur et trader pour des utilisateurs lassés des abonnements payants.",
    type: "website",
    url: "https://btcco.online/fr/a-propos",
  },
};

export default function AProposPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "À Propos de BTCCO",
    "url": "https://btcco.online/fr/a-propos",
    "author": {
      "@type": "Person",
      "name": "Jawad JD",
      "jobTitle": "Développeur Web & Spécialiste SEO",
      "description": "Développeur avec 14 ans d'expérience SEO et trader actif de Bitcoin.",
      "knowsAbout": ["Bitcoin", "Cryptomonnaie", "SEO", "Développement Web", "Trading"],
    },
    "publisher": { "@type": "Organization", "name": "BTCCO", "url": "https://btcco.online" },
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        À Propos de BTCCO & de notre Auteur
      </h1>
      <div className="rounded-xl p-6 mb-8" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
        <h2 className="text-xl font-bold mb-2" style={{ color: "var(--accent)" }}>
          Jawad JD — Fondateur, Développeur & Trader Crypto
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Je m'appelle Jawad JD. Je suis développeur web et consultant SEO depuis plus de 14 ans, et trader actif sur les marchés de Bitcoin et des actifs numériques. J'ai créé BTCCO avec un objectif clair : offrir à la communauté francophone et internationale une plateforme d'outils et de calculateurs crypto de niveau professionnel, 100 % gratuite et sans obligation d'inscription.
        </p>
        <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--foreground)" }}>
          Notre Philosophie : Fiabilité Mathématique & Transparence Totale
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Trop de calculateurs en ligne utilisent des estimations erronées ou omettent volontairement les frais d'échange et de réseau. Sur BTCCO, chaque modèle s'appuie sur des données de marché réelles (Binance, CoinGecko, Mempool.space) et des formules financières rigoureuses. Vos calculs s'exécutent directement dans votre navigateur web : aucune donnée confidentielle n'est transmise ni stockée.
        </p>
      </div>
    </div>
  );
}
