const fs = require("fs");
const path = require("path");

// 1. ToolCardDe.tsx
const toolCardDe = `"use client";

import Link from "next/link";
import type { ToolSlugMapping } from "@/lib/slug-map";

interface ToolCardDeProps {
  tool: ToolSlugMapping;
}

const categoryColors: Record<string, { bg: string; text: string }> = {
  calculators: { bg: "rgba(88,166,255,0.12)", text: "#58a6ff" },
  market: { bg: "rgba(63,185,80,0.12)", text: "#3fb950" },
  converters: { bg: "rgba(247,147,26,0.12)", text: "#f7931a" },
  technical: { bg: "rgba(188,140,255,0.12)", text: "#bc8cff" },
};

export default function ToolCardDe({ tool }: ToolCardDeProps) {
  const { icon, category, categoryDe, nameDe, descDe, deSlug } = tool;
  const href = \`/de/werkzeuge/\${deSlug}\`;

  const catStyle = categoryColors[category] ?? {
    bg: "rgba(139,148,158,0.12)",
    text: "var(--muted)",
  };

  return (
    <Link
      href={href}
      className="group block h-full rounded-xl p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      style={{
        backgroundColor: "var(--card)",
        border: "1px solid var(--card-border)",
        textDecoration: "none",
        transition: "border-color 0.2s, box-shadow 0.2s, transform 0.2s",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--accent)";
        el.style.boxShadow = "0 0 0 1px var(--accent), 0 4px 24px rgba(247,147,26,0.12)";
        el.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "var(--card-border)";
        el.style.boxShadow = "none";
        el.style.transform = "translateY(0)";
      }}
    >
      <div className="flex flex-col h-full gap-3">
        <div className="flex items-start justify-between gap-2">
          <span
            className="flex items-center justify-center w-12 h-12 rounded-xl text-2xl shrink-0"
            style={{
              backgroundColor: "rgba(247,147,26,0.08)",
              transition: "transform 0.2s",
            }}
            aria-hidden="true"
          >
            {icon}
          </span>
          <span
            className="text-[11px] font-medium px-2 py-0.5 rounded-full capitalize"
            style={{ backgroundColor: catStyle.bg, color: catStyle.text }}
          >
            {categoryDe}
          </span>
        </div>

        <div className="flex flex-col gap-1.5 flex-1">
          <h3
            className="font-bold text-base leading-snug group-hover:text-[var(--accent)]"
            style={{
              color: "var(--foreground)",
              transition: "color 0.15s",
            }}
          >
            {nameDe}
          </h3>
          <p
            className="text-xs leading-relaxed line-clamp-2"
            style={{ color: "var(--muted)" }}
          >
            {descDe}
          </p>
        </div>

        <div
          className="flex items-center gap-1 text-xs font-semibold pt-1 group-hover:translate-x-0.5"
          style={{
            color: "var(--accent)",
            transition: "transform 0.15s",
          }}
        >
          <span>Werkzeug öffnen</span>
          <span aria-hidden="true">→</span>
        </div>
      </div>
    </Link>
  );
}
`;
fs.writeFileSync("src/components/ToolCardDe.tsx", toolCardDe, "utf-8");

// 2. ToolsGridDe.tsx
const toolsGridDe = `"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { SLUG_MAP, type ToolSlugMapping } from "@/lib/slug-map";
import ToolCardDe from "@/components/ToolCardDe";
import AdBanner from "@/components/AdBanner";

type Category = "all" | "calculators" | "market" | "converters" | "technical";

const CATEGORIES: { key: Category; label: string }[] = [
  { key: "all", label: "Alle" },
  { key: "calculators", label: "Rechner" },
  { key: "market", label: "Markt" },
  { key: "converters", label: "Umrechner" },
  { key: "technical", label: "Technisch" },
];

export default function ToolsGridDe() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return SLUG_MAP.filter((tool) => {
      const matchesCategory =
        activeCategory === "all" || tool.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        tool.nameDe.toLowerCase().includes(q) ||
        tool.descDe.toLowerCase().includes(q) ||
        tool.deSlug.toLowerCase().includes(q) ||
        tool.nameEn.toLowerCase().includes(q)
      );
    });
  }, [query, activeCategory]);

  const AD_INTERVAL = 8;
  const rows: Array<ToolSlugMapping | "ad"> = filtered.reduce<Array<ToolSlugMapping | "ad">>(
    (acc, tool, idx) => {
      acc.push(tool);
      if ((idx + 1) % AD_INTERVAL === 0 && idx < filtered.length - 1) {
        acc.push("ad");
      }
      return acc;
    },
    []
  );

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
          />
          <input
            type="text"
            placeholder="Krypto-Werkzeuge durchsuchen..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-lg border border-[var(--card-border)] bg-[var(--card)] py-2 pl-9 pr-4 text-sm text-[var(--foreground)] placeholder-[var(--muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors \${
                activeCategory === key
                  ? "bg-[var(--accent)] text-black"
                  : "border border-[var(--card-border)] bg-[var(--card)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--foreground)]"
              }\`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {rows.map((item, idx) => {
          if (item === "ad") {
            return (
              <div
                key={\`ad-\${idx}\`}
                className="col-span-full py-2 flex justify-center"
              >
                <AdBanner slot="grid-inline" />
              </div>
            );
          }
          return <ToolCardDe key={item.deSlug} tool={item} />;
        })}
      </div>

      {filtered.length === 0 && (
        <div className="py-12 text-center text-sm text-[var(--muted)]">
          Keine Werkzeuge für &ldquo;{query}&rdquo; gefunden.
        </div>
      )}
    </div>
  );
}
`;
fs.writeFileSync("src/components/ToolsGridDe.tsx", toolsGridDe, "utf-8");

// Ensure directories exist
fs.mkdirSync("src/app/de/werkzeuge", { recursive: true });
fs.mkdirSync("src/app/de/ueber-uns", { recursive: true });
fs.mkdirSync("src/app/de/datenschutz", { recursive: true });
fs.mkdirSync("src/app/de/nutzungsbedingungen", { recursive: true });

// 3. src/app/de/page.tsx
const pageDe = `import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import ToolsGridDe from "@/components/ToolsGridDe";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";

export const metadata: Metadata = {
  title: "BTCCO — Kostenlose Bitcoin & Krypto-Werkzeuge",
  description: "Kostenlose Suite professioneller Bitcoin- und Krypto-Rechner: Gewinnrechner, Sparplan (DCA), Satoshi-Umrechner, Steuerrechner (§ 23 EStG), Fear & Greed Index und mehr. Ohne Registrierung.",
  alternates: {
    canonical: "https://btcco.online/de",
    languages: {
      en: "https://btcco.online",
      es: "https://btcco.online/es",
      de: "https://btcco.online/de",
      "x-default": "https://btcco.online",
    },
  },
  openGraph: {
    title: "BTCCO — Kostenlose Bitcoin & Krypto-Werkzeuge",
    description: "Professionelle Krypto-Rechner und Analyse-Tools, für die andere Plattformen Abos verlangen — 100 % kostenlos und ohne Login.",
    url: "https://btcco.online/de",
    siteName: "BTCCO",
    type: "website",
    locale: "de_DE",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — Kostenlose Bitcoin & Krypto-Werkzeuge",
    description: "Professionelle Bitcoin-Tools und Rechner ohne Bezahlschranke.",
  },
};

export default async function HomePageDe() {
  const btcPrice = await getBTCPrice();

  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden px-4 pt-16 pb-10 sm:pt-24 sm:pb-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -top-24 flex items-start justify-center"
        >
          <div className="h-96 w-96 rounded-full bg-[var(--accent)] opacity-[0.06] blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--card-border)] bg-[var(--card)] px-4 py-1.5 text-sm text-[var(--muted)]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />
            Für immer kostenlos · Keine Registrierung erforderlich
          </span>

          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            <span className="bg-gradient-to-r from-[var(--accent)] to-amber-300 bg-clip-text text-transparent">
              Kostenlose Bitcoin &amp; Krypto-Werkzeuge
            </span>
          </h1>

          <p className="mt-5 max-w-2xl mx-auto text-lg text-[var(--muted)] leading-relaxed">
            Professionelle Finanzwerkzeuge, für die andere Plattformen teure Abonnements verlangen — absolut kostenlos, präzise, sekundenschnell und für Anleger und Trader im gesamten DACH-Raum optimiert.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#werkzeuge"
              className="rounded-lg bg-[var(--accent)] px-6 py-3 font-semibold text-black transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            >
              Werkzeuge entdecken
            </a>
            <a
              href="/de/werkzeuge/bitcoin-gewinn-rechner"
              className="rounded-lg border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Gewinnrechner öffnen →
            </a>
          </div>
        </div>
      </section>

      <BTCPriceTicker price={btcPrice} label="Bitcoin Live-Kurs" lang="de" />

      <section className="mx-auto w-full max-w-7xl px-4 py-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold" style={{ color: "var(--foreground)" }}>
            📊 Live Bitcoin Markt-Dashboard
          </h2>
          <span className="text-xs" style={{ color: "var(--muted)" }}>
            Echtzeit-Signale &amp; fundamentale Kennzahlen
          </span>
        </div>
        <BTCAnalysisDashboard lang="de" />
      </section>

      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <AdBanner slot="home-top" />
      </div>

      <section id="werkzeuge" className="mx-auto max-w-7xl px-4 py-12 w-full">
        <div className="mb-8 text-center sm:text-left">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl text-[var(--foreground)]">
            Alle Werkzeuge
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Finanzrechner, Stimmungsindikatoren, Währungsumrechner und On-Chain-Netzwerkanalysen.
          </p>
        </div>

        <ToolsGridDe />
      </section>

      <div className="mx-auto max-w-7xl px-4 py-6 w-full">
        <AdBanner slot="home-bottom" />
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/de/page.tsx", pageDe, "utf-8");

// 4. src/app/de/werkzeuge/page.tsx
const werkzeugePage = `import type { Metadata } from "next";
import ToolsGridDe from "@/components/ToolsGridDe";
import { SLUG_MAP } from "@/lib/slug-map";

export const metadata: Metadata = {
  title: "Alle kostenlosen Bitcoin & Krypto-Werkzeuge | BTCCO",
  description: "Entdecke alle 35 kostenlosen Bitcoin- und Krypto-Rechner: Gewinnrechner, Sparplan (DCA), Mempool-Gebühren, Steuerrechner und mehr. Keine Anmeldung nötig.",
  alternates: {
    canonical: "https://btcco.online/de/werkzeuge",
    languages: {
      en: "https://btcco.online/tools",
      es: "https://btcco.online/es/herramientas",
      de: "https://btcco.online/de/werkzeuge",
      "x-default": "https://btcco.online/tools",
    },
  },
};

export default function WerkzeugePageDe() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Alle Bitcoin- und Krypto-Werkzeuge
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        Alle {SLUG_MAP.length} Rechner und Umrechner — 100 % kostenlos, ohne Anmeldung und unbegrenzt nutzbar.
      </p>
      <ToolsGridDe />
    </div>
  );
}
`;
fs.writeFileSync("src/app/de/werkzeuge/page.tsx", werkzeugePage, "utf-8");

// 5. src/app/de/ueber-uns/page.tsx
const ueberUnsPage = `import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Über uns — Wer steht hinter BTCCO? | BTCCO",
  description: "Erfahre mehr über BTCCO, unsere Mission für freie Finanzbildung und Gründer Jawad JD (Webentwickler, SEO-Spezialist mit 14 Jahren Erfahrung & Krypto-Trader).",
  alternates: {
    canonical: "https://btcco.online/de/ueber-uns",
    languages: {
      en: "https://btcco.online/about",
      es: "https://btcco.online/es/sobre-nosotros",
      de: "https://btcco.online/de/ueber-uns",
      "x-default": "https://btcco.online/about",
    },
  },
};

export default function UeberUnsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl sm:text-4xl font-extrabold mb-6" style={{ color: "var(--foreground)" }}>
        Über BTCCO &amp; Unsere Mission
      </h1>

      <div className="prose prose-invert max-w-none space-y-6 text-sm sm:text-base leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          Willkommen bei <strong style={{ color: "var(--foreground)" }}>BTCCO</strong>. Unsere Mission ist einfach und kompromisslos: Wir stellen anspruchsvolle, professionelle Werkzeuge und Rechner für Bitcoin und Kryptowährungen bereit — <strong style={{ color: "var(--accent)" }}>vollständig kostenlos, ohne Registrierungsschranken und ohne versteckte Gebühren</strong>.
        </p>

        <div className="rounded-xl p-6 my-8" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--foreground)" }}>
            Über den Autor &amp; Entwickler: Jawad JD
          </h2>
          <p className="mb-4">
            Alle Berechnungswerkzeuge, methodischen Formeln und Bildungsleitfäden auf BTCCO werden von <strong style={{ color: "var(--foreground)" }}>Jawad JD</strong> entwickelt und verifiziert.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong style={{ color: "var(--foreground)" }}>Web- &amp; Softwareentwickler:</strong> Spezialisiert auf hochperformante Finanzanwendungen, deterministische Algorithmen und serverseitige Architekturen.</li>
            <li><strong style={{ color: "var(--foreground)" }}>14+ Jahre SEO- &amp; Datenexpertise:</strong> Langjährige Erfahrung im Aufbau datengestützter Portale mit maximaler semantischer Transparenz und E-E-A-T-Qualitätsstandards.</li>
            <li><strong style={{ color: "var(--foreground)" }}>Aktiver Krypto-Trader &amp; On-Chain-Analyst:</strong> Eigene Markterfahrung über mehrere Zyklen hinweg mit Schwerpunkt auf Risikokontrolle, Halving-Ökonomie und Derivate-Mathematik.</li>
          </ul>
        </div>

        <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: "var(--foreground)" }}>
          Warum BTCCO?
        </h2>
        <p>
          Viele Anbieter im Krypto-Sektor verlangen monatliche Abos für einfache Zins-, DCA- oder Steuerberechnungen oder sammeln sensible Wallet-Daten. Bei BTCCO finden alle Berechnungen direkt in deinem Browser statt. Keine Datenspeicherung, keine Tracking-Cookies und keine Hürden.
        </p>

        <div className="mt-8 pt-6 border-t border-[var(--card-border)]">
          <Link
            href="/de/werkzeuge"
            className="inline-block rounded-lg bg-[var(--accent)] px-6 py-3 font-semibold text-black transition-opacity hover:opacity-90"
          >
            Zu allen Werkzeugen →
          </Link>
        </div>
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/de/ueber-uns/page.tsx", ueberUnsPage, "utf-8");

// 6. src/app/de/datenschutz/page.tsx
const datenschutzPage = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datenschutzerklärung — DSGVO-konform | BTCCO",
  description: "Datenschutzerklärung von BTCCO. Wir respektieren deine Privatsphäre: Keine Speicherung von Finanzdaten, clientseitige Berechnungen.",
  alternates: {
    canonical: "https://btcco.online/de/datenschutz",
    languages: {
      en: "https://btcco.online/privacy",
      es: "https://btcco.online/es/privacidad",
      de: "https://btcco.online/de/datenschutz",
      "x-default": "https://btcco.online/privacy",
    },
  },
};

export default function DatenschutzPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-sm sm:text-base leading-relaxed" style={{ color: "var(--muted)" }}>
      <h1 className="text-3xl font-extrabold mb-6" style={{ color: "var(--foreground)" }}>
        Datenschutzerklärung (DSGVO)
      </h1>
      <p className="mb-4">Zuletzt aktualisiert: September 2026</p>

      <h2 className="text-xl font-bold mt-6 mb-3" style={{ color: "var(--foreground)" }}>
        1. Grundsatz der Datensparsamkeit
      </h2>
      <p className="mb-4">
        Der Schutz deiner persönlichen Daten ist für uns von höchster Bedeutung. Alle auf BTCCO bereitgestellten Rechner (wie z. B. der Gewinnrechner, Sparplan-Rechner oder Steuerrechner) führen ihre Berechnungen ausschließlich lokal auf deinem Endgerät aus. Es werden keine Portfolio-Beträge, Kaufpreise oder Wallet-Adressen auf unseren Servern gespeichert.
      </p>

      <h2 className="text-xl font-bold mt-6 mb-3" style={{ color: "var(--foreground)" }}>
        2. Server-Logfiles &amp; Hosting
      </h2>
      <p className="mb-4">
        Beim Aufruf unserer Website erfasst unser Webserver standardmäßig die IP-Adresse, den Browsertyp und den Zeitpunkt des Zugriffs. Diese Daten dienen ausschließlich der technischen Stabilität und der Abwehr von Angriffen.
      </p>

      <h2 className="text-xl font-bold mt-6 mb-3" style={{ color: "var(--foreground)" }}>
        3. Externe Kurs-APIs
      </h2>
      <p className="mb-4">
        Um Live-Kurse von Bitcoin und anderen Kryptowährungen anzuzeigen, rufen unsere Skripte öffentliche Schnittstellen (wie CoinGecko oder Mempool.space) ab. Dabei werden keine personenbezogenen Benutzerdaten übermittelt.
      </p>
    </div>
  );
}
`;
fs.writeFileSync("src/app/de/datenschutz/page.tsx", datenschutzPage, "utf-8");

// 7. src/app/de/nutzungsbedingungen/page.tsx
const nutzungsbedingungenPage = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nutzungsbedingungen & Haftungsausschluss | BTCCO",
  description: "Nutzungsbedingungen und rechtlicher Haftungsausschluss von BTCCO. Kostenlose Bildungs- und Analysetools für Kryptowährungen.",
  alternates: {
    canonical: "https://btcco.online/de/nutzungsbedingungen",
    languages: {
      en: "https://btcco.online/terms",
      es: "https://btcco.online/es/terminos",
      de: "https://btcco.online/de/nutzungsbedingungen",
      "x-default": "https://btcco.online/terms",
    },
  },
};

export default function NutzungsbedingungenPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-sm sm:text-base leading-relaxed" style={{ color: "var(--muted)" }}>
      <h1 className="text-3xl font-extrabold mb-6" style={{ color: "var(--foreground)" }}>
        Nutzungsbedingungen &amp; Haftungsausschluss
      </h1>
      <p className="mb-4">Zuletzt aktualisiert: September 2026</p>

      <h2 className="text-xl font-bold mt-6 mb-3" style={{ color: "var(--foreground)" }}>
        1. Keine Finanz- oder Anlageberatung
      </h2>
      <p className="mb-4">
        Die auf BTCCO bereitgestellten Inhalte, Rechner, Simulationen und Indikatoren dienen ausschließlich zu Informations- und Bildungszwecken. Sie stellen unter keinen Umständen eine Anlageberatung, finanzielle Empfehlung oder Aufforderung zum Kauf oder Verkauf von Wertpapieren oder Kryptowährungen dar.
      </p>

      <h2 className="text-xl font-bold mt-6 mb-3" style={{ color: "var(--foreground)" }}>
        2. Risikohinweis für Kryptowährungen
      </h2>
      <p className="mb-4">
        Der Handel mit Kryptowährungen birgt ein hohes Verlustrisiko bis hin zum Totalverlust des eingesetzten Kapitals. Historische Kursverläufe sind kein verlässlicher Indikator für künftige Wertentwicklungen.
      </p>

      <h2 className="text-xl font-bold mt-6 mb-3" style={{ color: "var(--foreground)" }}>
        3. Haftungsbeschränkung
      </h2>
      <p className="mb-4">
        Wir übernehmen keine Gewähr für die Richtigkeit, Vollständigkeit oder Aktualität der bereitgestellten Berechnungen und Marktdaten. Die Nutzung der Website erfolgt auf eigene Gefahr.
      </p>
    </div>
  );
}
`;
fs.writeFileSync("src/app/de/nutzungsbedingungen/page.tsx", nutzungsbedingungenPage, "utf-8");

console.log("Created all German core pages and components successfully!");