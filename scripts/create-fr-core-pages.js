const fs = require("fs");
const path = require("path");

function ensureDir(p) {
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
}

ensureDir("src/app/fr");
ensureDir("src/app/fr/outils");
ensureDir("src/app/fr/a-propos");
ensureDir("src/app/fr/confidentialite");
ensureDir("src/app/fr/conditions");

// 1. src/app/fr/page.tsx
const frHome = `import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import { SLUG_MAP } from "@/lib/slug-map";
import ToolsGridFr from "@/components/ToolsGridFr";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BTCCO — Outils Bitcoin & Cryptomonnaies Gratuits en Français",
  description:
    "Suite complète d'outils et calculateurs Bitcoin gratuits : gain, simulation DCA, convertisseur Satoshi en Euro, rentabilité minage, liquidations et Fear & Greed.",
  alternates: {
    canonical: "https://btcco.online/fr",
    languages: {
      en: "https://btcco.online",
      es: "https://btcco.online/es",
      de: "https://btcco.online/de",
      fr: "https://btcco.online/fr",
      "x-default": "https://btcco.online",
    },
  },
  openGraph: {
    title: "BTCCO — Outils Bitcoin & Cryptomonnaies Gratuits en Français",
    description:
      "Suite complète d'outils et calculateurs Bitcoin gratuits : gain, simulation DCA, convertisseur Satoshi en Euro, rentabilité minage et sentiment de marché.",
    url: "https://btcco.online/fr",
    siteName: "BTCCO",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — Outils Bitcoin & Cryptomonnaies Gratuits en Français",
    description:
      "Suite complète d'outils et calculateurs Bitcoin gratuits : gain, simulation DCA, convertisseur Satoshi en Euro, rentabilité minage.",
  },
};

export default async function HomePageFr() {
  const btcPrice = await getBTCPrice();

  return (
    <div className="flex flex-col">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden px-4 pt-16 pb-10 sm:pt-24 sm:pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
        >
          <div
            className="h-[350px] w-[600px] rounded-full opacity-15 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--card-border)] bg-[var(--card)] px-4 py-1.5 text-xs font-medium text-[var(--accent)]">
            <span>₿</span>
            <span>Suite Gratuite d'Outils Crypto · Sans Inscription</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-[var(--foreground)]">
            Outils Bitcoin Professionnels,{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, var(--accent) 0%, #ffb347 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              100% Gratuits
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-xl text-[var(--muted)] max-w-2xl mx-auto">
            Calculateurs de gains nets, simulateur DCA officiel Binance, convertisseur Satoshi en Euro et indicateurs de marché en direct. Conçus pour les investisseurs francophones.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/fr/outils/calculateur-gain-bitcoin"
              className="rounded-xl px-6 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)" }}
            >
              Calculateur de Gain
            </Link>
            <Link
              href="/fr/outils/simulateur-dca-bitcoin"
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              Simulateur DCA
            </Link>
          </div>
        </div>
      </section>

      {/* ── Live Ticker Bar ──────────────────────────────────── */}
      <BTCPriceTicker price={btcPrice} label="COURS BITCOIN EN DIRECT" lang="fr" />

      {/* ── Live Market Dashboard ────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-8 w-full">
        <BTCAnalysisDashboard lang="fr" />
      </section>

      {/* ── Top Ad ───────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <AdBanner slot="top" />
      </div>

      {/* ── Tools Section ────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 w-full" id="outils">
        <div className="mb-8">
          <h2 className="text-2xl font-bold sm:text-3xl text-[var(--foreground)]">
            Tous les Outils et Simulateurs Crypto
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Explorez plus de 35 calculateurs et convertisseurs spécialisés sans limites d'utilisation.
          </p>
        </div>

        <ToolsGridFr />
      </section>

      {/* ── Bottom Ad ────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 pb-12 w-full">
        <AdBanner slot="bottom" />
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/fr/page.tsx", frHome, "utf-8");

// 2. src/app/fr/outils/page.tsx
const frCatalog = `import type { Metadata } from "next";
import ToolsGridFr from "@/components/ToolsGridFr";

export const metadata: Metadata = {
  title: "Tous les Outils et Calculateurs Bitcoin Gratuits | BTCCO",
  description:
    "Accédez à la collection complète de plus de 35 outils Bitcoin gratuits : calculateurs de profit, DCA, satoshis, minage et graphiques. Sans inscription.",
  alternates: {
    canonical: "https://btcco.online/fr/outils",
    languages: {
      en: "https://btcco.online/tools",
      es: "https://btcco.online/es/herramientas",
      de: "https://btcco.online/de/werkzeuge",
      fr: "https://btcco.online/fr/outils",
      "x-default": "https://btcco.online/tools",
    },
  },
};

export default function OutilsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Tous les Outils Bitcoin & Cryptomonnaies
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35+ outils professionnels — 100% gratuits, sans inscription, sans publicité intrusive et sans limites.
      </p>
      <ToolsGridFr />
    </div>
  );
}
`;
fs.writeFileSync("src/app/fr/outils/page.tsx", frCatalog, "utf-8");

// 3. src/app/fr/a-propos/page.tsx
const frAbout = `import type { Metadata } from "next";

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
`;
fs.writeFileSync("src/app/fr/a-propos/page.tsx", frAbout, "utf-8");

// 4. src/app/fr/confidentialite/page.tsx
const frPrivacy = `import type { Metadata } from "next";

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
`;
fs.writeFileSync("src/app/fr/confidentialite/page.tsx", frPrivacy, "utf-8");

// 5. src/app/fr/conditions/page.tsx
const frTerms = `import type { Metadata } from "next";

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
`;
fs.writeFileSync("src/app/fr/conditions/page.tsx", frTerms, "utf-8");

console.log("Created all 5 French core pages successfully!");