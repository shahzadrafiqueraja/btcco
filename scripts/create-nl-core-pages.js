const fs = require("fs");
const path = require("path");

function ensureDir(p) {
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
}

ensureDir("src/app/nl");
ensureDir("src/app/nl/tools");
ensureDir("src/app/nl/over-ons");
ensureDir("src/app/nl/privacy");
ensureDir("src/app/nl/voorwaarden");

// 1. src/app/nl/page.tsx
const nlHome = `import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import { SLUG_MAP } from "@/lib/slug-map";
import ToolsGridNl from "@/components/ToolsGridNl";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BTCCO — Gratis Professionele Bitcoin & Crypto Tools in het Nederlands",
  description:
    "Complete suite van gratis Bitcoin tools en calculators: nettowinst, DCA-simulator, Satoshi naar Euro converter, mining rendement en realtime marktsentiment.",
  alternates: {
    canonical: "https://btcco.online/nl",
    languages: {
      en: "https://btcco.online",
      es: "https://btcco.online/es",
      de: "https://btcco.online/de",
      fr: "https://btcco.online/fr",
      pt: "https://btcco.online/pt",
      it: "https://btcco.online/it",
      nl: "https://btcco.online/nl",
      "x-default": "https://btcco.online",
    },
  },
  openGraph: {
    title: "BTCCO — Gratis Professionele Bitcoin & Crypto Tools in het Nederlands",
    description:
      "Gratis professionele Bitcoin calculators: winst berekenen, DCA simulator, Satoshi naar Euro en live marktindicatoren.",
    url: "https://btcco.online/nl",
    siteName: "BTCCO",
    type: "website",
    locale: "nl_NL",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — Gratis Professionele Bitcoin & Crypto Tools in het Nederlands",
    description:
      "Gratis professionele Bitcoin calculators: winst berekenen, DCA simulator, Satoshi naar Euro.",
  },
};

export default async function HomePageNl() {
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
            <span>Gratis Suite van Crypto Tools · Geen Registratie Nodig</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-[var(--foreground)]">
            Professionele Bitcoin Tools,{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, var(--accent) 0%, #ffb347 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              100% Gratis
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-xl text-[var(--muted)] max-w-2xl mx-auto">
            Nauwkeurige winstcalculators met aftrek van handelskosten, DCA-spaarplansimulator, Satoshi naar Euro (EUR) converter en realtime marktindicatoren. Ontwikkeld voor de Nederlandse en Belgische cryptocommunity.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/nl/tools/bitcoin-winst-calculator"
              className="rounded-xl px-6 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)" }}
            >
              Winst Calculator
            </Link>
            <Link
              href="/nl/tools/bitcoin-dca-calculator"
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              DCA Simulator
            </Link>
          </div>
        </div>
      </section>

      {/* ── Live Ticker Bar ──────────────────────────────────── */}
      <BTCPriceTicker price={btcPrice} label="ACTUELE BITCOIN KOERS LIVE" lang="nl" />

      {/* ── Live Market Dashboard ────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-8 w-full">
        <BTCAnalysisDashboard lang="nl" />
      </section>

      {/* ── Top Ad ───────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <AdBanner slot="top" />
      </div>

      {/* ── Tools Section ────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 w-full" id="tools">
        <div className="mb-8">
          <h2 className="text-2xl font-bold sm:text-3xl text-[var(--foreground)]">
            Alle Crypto Tools en Calculators
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Ontdek meer dan 35 gespecialiseerde tools en converters zonder gebruiksbeperkingen.
          </p>
        </div>

        <ToolsGridNl />
      </section>

      {/* ── Bottom Ad ────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 pb-12 w-full">
        <AdBanner slot="bottom" />
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/nl/page.tsx", nlHome, "utf-8");

// 2. src/app/nl/tools/page.tsx
const nlCatalog = `import type { Metadata } from "next";
import ToolsGridNl from "@/components/ToolsGridNl";

export const metadata: Metadata = {
  title: "Alle Gratis Bitcoin & Crypto Tools en Calculators | BTCCO",
  description:
    "Bekijk het complete overzicht van meer dan 35 gratis Bitcoin tools: winstcalculators, DCA, satoshi omrekenen, mining en grafieken. Geen account vereist.",
  alternates: {
    canonical: "https://btcco.online/nl/tools",
    languages: {
      en: "https://btcco.online/tools",
      es: "https://btcco.online/es/herramientas",
      de: "https://btcco.online/de/werkzeuge",
      fr: "https://btcco.online/fr/outils",
      pt: "https://btcco.online/pt/ferramentas",
      it: "https://btcco.online/it/strumenti",
      nl: "https://btcco.online/nl/tools",
      "x-default": "https://btcco.online/tools",
    },
  },
};

export default function ToolsCatalogPageNl() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Alle Bitcoin & Crypto Calculators
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35+ professionele tools — 100% gratis, zonder registratieplicht, zonder opdringerige pop-ups en zonder limieten.
      </p>
      <ToolsGridNl />
    </div>
  );
}
`;
fs.writeFileSync("src/app/nl/tools/page.tsx", nlCatalog, "utf-8");

// 3. src/app/nl/over-ons/page.tsx
const nlAbout = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Over Ons — Bitcoin Tools Ontwikkeld door Jawad JD | BTCCO",
  description:
    "Lees het verhaal achter BTCCO, opgericht door Jawad JD, webontwikkelaar, SEO-specialist met 14 jaar ervaring en actieve Bitcoin-handelaar.",
  alternates: {
    canonical: "https://btcco.online/nl/over-ons",
    languages: {
      en: "https://btcco.online/about",
      es: "https://btcco.online/es/sobre-nosotros",
      de: "https://btcco.online/de/ueber-uns",
      fr: "https://btcco.online/fr/a-propos",
      pt: "https://btcco.online/pt/sobre-nos",
      it: "https://btcco.online/it/chi-siamo",
      nl: "https://btcco.online/nl/over-ons",
      "x-default": "https://btcco.online/about",
    },
  },
  openGraph: {
    title: "Over Ons — BTCCO",
    description: "Professionele tools voor Bitcoin en crypto, gemaakt door een softwareontwikkelaar en actieve handelaar voor beleggers die streven naar wiskundige precisie.",
    type: "website",
    url: "https://btcco.online/nl/over-ons",
  },
};

export default function OverOnsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Over Ons — BTCCO",
    "url": "https://btcco.online/nl/over-ons",
    "author": {
      "@type": "Person",
      "name": "Jawad JD",
      "jobTitle": "Webontwikkelaar & SEO Specialist",
      "description": "Softwareontwikkelaar met 14 jaar ervaring in SEO en actief Bitcoin handelaar.",
      "knowsAbout": ["Bitcoin", "Cryptovaluta", "SEO", "Webontwikkeling", "Handelsstrategieën"],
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
        Over BTCCO & Informatie over de Auteur
      </h1>
      <div className="rounded-xl p-6 mb-8" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
        <h2 className="text-xl font-bold mb-2" style={{ color: "var(--accent)" }}>
          Jawad JD — Oprichter, Webontwikkelaar & Crypto Trader
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Mijn naam is Jawad JD. Ik ben al meer dan 14 jaar actief in softwareontwikkeling en SEO-consultancy en handel zelf actief op de cryptomarkt. Ik heb BTCCO opgericht met een helder doel: de Nederlandse en internationale gemeenschap voorzien van professionele calculators en marktmodellen die volledig gratis zijn en zonder enige registratiebarrière gebruikt kunnen worden.
        </p>
        <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--foreground)" }}>
          Onze Filosofie: Wiskundige Nauwkeurigheid en Volledige Privacy
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Veel online tools gebruiken overdreven versimpelde formules en vergeten reële beurscommissies en netwerkkosten mee te rekenen. Bij BTCCO bouwt elke calculator op beproefde kwantitatieve modellen en officiële marktdata. Alle berekeningen vinden uitsluitend plaats in jouw eigen browser: er worden nooit vermogensgegevens of ingevoerde bedragen naar onze servers verstuurd.
        </p>
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/nl/over-ons/page.tsx", nlAbout, "utf-8");

// 4. src/app/nl/privacy/page.tsx
const nlPrivacy = `import type { Metadata } from "next";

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
`;
fs.writeFileSync("src/app/nl/privacy/page.tsx", nlPrivacy, "utf-8");

// 5. src/app/nl/voorwaarden/page.tsx
const nlTerms = `import type { Metadata } from "next";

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
`;
fs.writeFileSync("src/app/nl/voorwaarden/page.tsx", nlTerms, "utf-8");

console.log("Created all 5 Dutch core pages!");