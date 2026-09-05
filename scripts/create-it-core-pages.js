const fs = require("fs");
const path = require("path");

function ensureDir(p) {
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
}

ensureDir("src/app/it");
ensureDir("src/app/it/strumenti");
ensureDir("src/app/it/chi-siamo");
ensureDir("src/app/it/privacy");
ensureDir("src/app/it/termini");

// 1. src/app/it/page.tsx
const itHome = `import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import { SLUG_MAP } from "@/lib/slug-map";
import ToolsGridIt from "@/components/ToolsGridIt";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BTCCO — Strumenti e Calcolatori Bitcoin Gratuiti in Italiano",
  description:
    "Suite completa di strumenti e calcolatori Bitcoin gratuiti: profitto netto, simulatore DCA, convertitore Satoshi in Euro, calcolatore mining e Fear & Greed.",
  alternates: {
    canonical: "https://btcco.online/it",
    languages: {
      en: "https://btcco.online",
      es: "https://btcco.online/es",
      de: "https://btcco.online/de",
      fr: "https://btcco.online/fr",
      pt: "https://btcco.online/pt",
      it: "https://btcco.online/it",
      "x-default": "https://btcco.online",
    },
  },
  openGraph: {
    title: "BTCCO — Strumenti e Calcolatori Bitcoin Gratuiti in Italiano",
    description:
      "Suite completa di calcolatori Bitcoin gratuiti: profitto, simulatore DCA, convertitore Satoshi in Euro e indicatori di mercato in tempo reale.",
    url: "https://btcco.online/it",
    siteName: "BTCCO",
    type: "website",
    locale: "it_IT",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — Strumenti e Calcolatori Bitcoin Gratuiti in Italiano",
    description:
      "Suite completa di calcolatori Bitcoin gratuiti: profitto, simulatore DCA, convertitore Satoshi in Euro.",
  },
};

export default async function HomePageIt() {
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
            <span>Suite Gratuita di Strumenti Crypto · Senza Registrazione</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-[var(--foreground)]">
            Strumenti Bitcoin Professionali,{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, var(--accent) 0%, #ffb347 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              100% Gratuiti
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-xl text-[var(--muted)] max-w-2xl mx-auto">
            Calcolatori di profitto netto, simulatore piano di accumulo (DCA/PAC), convertitore Satoshi in Euro (EUR) e indicatori tecnici al minuto. Concepito per investitori e trader italiani.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/it/strumenti/calcolatore-guadagno-bitcoin"
              className="rounded-xl px-6 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)" }}
            >
              Calcolatore di Guadagno
            </Link>
            <Link
              href="/it/strumenti/simulatore-dca-bitcoin"
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              Simulatore DCA (PAC)
            </Link>
          </div>
        </div>
      </section>

      {/* ── Live Ticker Bar ──────────────────────────────────── */}
      <BTCPriceTicker price={btcPrice} label="QUOTAZIONE BITCOIN IN TEMPO REALE" lang="it" />

      {/* ── Live Market Dashboard ────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-8 w-full">
        <BTCAnalysisDashboard lang="it" />
      </section>

      {/* ── Top Ad ───────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <AdBanner slot="top" />
      </div>

      {/* ── Tools Section ────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 w-full" id="strumenti">
        <div className="mb-8">
          <h2 className="text-2xl font-bold sm:text-3xl text-[var(--foreground)]">
            Tutti gli Strumenti e Calcolatori Crypto
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Esplora oltre 35 calcolatori e convertitori specializzati senza alcun limite di utilizzo.
          </p>
        </div>

        <ToolsGridIt />
      </section>

      {/* ── Bottom Ad ────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 pb-12 w-full">
        <AdBanner slot="bottom" />
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/it/page.tsx", itHome, "utf-8");

// 2. src/app/it/strumenti/page.tsx
const itCatalog = `import type { Metadata } from "next";
import ToolsGridIt from "@/components/ToolsGridIt";

export const metadata: Metadata = {
  title: "Tutti gli Strumenti e Calcolatori Bitcoin Gratuiti | BTCCO",
  description:
    "Accedi alla collezione completa di oltre 35 strumenti Bitcoin gratuiti: calcolatori di profitto, DCA, satoshi, mining e grafici. Nessuna registrazione richiesta.",
  alternates: {
    canonical: "https://btcco.online/it/strumenti",
    languages: {
      en: "https://btcco.online/tools",
      es: "https://btcco.online/es/herramientas",
      de: "https://btcco.online/de/werkzeuge",
      fr: "https://btcco.online/fr/outils",
      pt: "https://btcco.online/pt/ferramentas",
      it: "https://btcco.online/it/strumenti",
      "x-default": "https://btcco.online/tools",
    },
  },
};

export default function StrumentiPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Tutti gli Strumenti Bitcoin & Criptovalute
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35+ strumenti professionali — 100% gratuiti, senza obbligo di registrazione, senza pubblicità invasiva e senza limiti.
      </p>
      <ToolsGridIt />
    </div>
  );
}
`;
fs.writeFileSync("src/app/it/strumenti/page.tsx", itCatalog, "utf-8");

// 3. src/app/it/chi-siamo/page.tsx
const itAbout = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chi Siamo — Strumenti Bitcoin Creati da Jawad JD | BTCCO",
  description:
    "Scopri la storia di BTCCO, fondata da Jawad JD, sviluppatore web, specialista SEO con 14 anni di esperienza e trader attivo di Bitcoin.",
  alternates: {
    canonical: "https://btcco.online/it/chi-siamo",
    languages: {
      en: "https://btcco.online/about",
      es: "https://btcco.online/es/sobre-nosotros",
      de: "https://btcco.online/de/ueber-uns",
      fr: "https://btcco.online/fr/a-propos",
      pt: "https://btcco.online/pt/sobre-nos",
      it: "https://btcco.online/it/chi-siamo",
      "x-default": "https://btcco.online/about",
    },
  },
  openGraph: {
    title: "Chi Siamo — BTCCO",
    description: "Strumenti professionali per Bitcoin e crypto ideati da uno sviluppatore e trader stanco di software a pagamento e stime poco accurate.",
    type: "website",
    url: "https://btcco.online/it/chi-siamo",
  },
};

export default function ChiSiamoPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Chi Siamo — BTCCO",
    "url": "https://btcco.online/it/chi-siamo",
    "author": {
      "@type": "Person",
      "name": "Jawad JD",
      "jobTitle": "Sviluppatore Web & Specialista SEO",
      "description": "Sviluppatore con oltre 14 anni di esperienza in ambito SEO e trader attivo sui mercati crypto.",
      "knowsAbout": ["Bitcoin", "Criptovalute", "SEO", "Sviluppo Web", "Trading Finanziario"],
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
        Chi Siamo & Informazioni sull'Autore
      </h1>
      <div className="rounded-xl p-6 mb-8" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
        <h2 className="text-xl font-bold mb-2" style={{ color: "var(--accent)" }}>
          Jawad JD — Fondatore, Sviluppatore Web & Trader Crypto
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Mi chiamo Jawad JD. Lavoro nello sviluppo software e nella consulenza SEO da oltre 14 anni e opero attivamente sui mercati finanziari di Bitcoin e delle risorse digitali. Ho creato BTCCO con un obiettivo chiaro: offrire alla comunità italiana e internazionale una suite di calcolatori e simulatori finanziari di livello istituzionale, totalmente gratuiti e fruibili senza alcuna registrazione.
        </p>
        <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--foreground)" }}>
          La Nostra Filosofia: Accuratezza Matematica e Rispetto della Privacy
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Molti strumenti online utilizzano formule eccessivamente semplificate o omettono i costi reali delle commissioni di exchange e di rete. Su BTCCO ogni calcolatore si basa su dati di mercato ufficiali e modelli quantitativi rigorosi. Tutti i calcoli vengono elaborati esclusivamente sul tuo browser: nessun dato relativo al tuo patrimonio viene mai inviato o salvato sui nostri server.
        </p>
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/it/chi-siamo/page.tsx", itAbout, "utf-8");

// 4. src/app/it/privacy/page.tsx
const itPrivacy = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Informativa sulla Privacy (GDPR) | BTCCO",
  description: "Informativa sul trattamento dei dati personali in conformità al Regolamento Generale sulla Protezione dei Dati (GDPR) su BTCCO.",
  alternates: {
    canonical: "https://btcco.online/it/privacy",
    languages: {
      en: "https://btcco.online/privacy",
      es: "https://btcco.online/es/privacidad",
      de: "https://btcco.online/de/datenschutz",
      fr: "https://btcco.online/fr/confidentialite",
      pt: "https://btcco.online/pt/privacidade",
      it: "https://btcco.online/it/privacy",
      "x-default": "https://btcco.online/privacy",
    },
  },
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Informativa sulla Privacy (GDPR)
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          Su BTCCO (btcco.online), accessibile all'indirizzo https://btcco.online, la tutela della privacy dei nostri visitatori costituisce una priorità fondamentale. Il presente documento illustra le tipologie di informazioni raccolte e le modalità di trattamento nel pieno rispetto del Regolamento Europeo (GDPR).
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Elaborazione Esclusivamente Locale dei Dati</h2>
        <p>
          Tutte le cifre inserite nei nostri simulatori (importi investiti, prezzi di carico, quote di portafoglio) vengono calcolate unicamente lato client, direttamente all'interno del tuo browser web. Nessun dato finanziario o contabile viene trasmesso a server esterni o memorizzato in archivi informatici.
        </p>
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/it/privacy/page.tsx", itPrivacy, "utf-8");

// 5. src/app/it/termini/page.tsx
const itTerms = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Termini di Servizio & Avvertenza sui Rischi | BTCCO",
  description: "Termini e condizioni d'uso della piattaforma e clausola di esclusione della responsabilità finanziaria su BTCCO.",
  alternates: {
    canonical: "https://btcco.online/it/termini",
    languages: {
      en: "https://btcco.online/terms",
      es: "https://btcco.online/es/terminos",
      de: "https://btcco.online/de/nutzungsbedingungen",
      fr: "https://btcco.online/fr/conditions",
      pt: "https://btcco.online/pt/termos",
      it: "https://btcco.online/it/termini",
      "x-default": "https://btcco.online/terms",
    },
  },
};

export default function TerminiPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Termini e Condizioni di Servizio
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          Benvenuto su BTCCO. Accedendo e navigando su questo sito web, l'utente accetta integralmente di essere vincolato dai presenti Termini e Condizioni e dalle normative vigenti.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Esclusione di Responsabilità Finanziaria</h2>
        <p>
          Le informazioni, i calcolatori e i modelli previsionali forniti su BTCCO hanno carattere meramente informativo e illustrativo. Non costituiscono in alcuna circostanza consulenza finanziaria, fiscale, legale o sollecitazione al pubblico risparmio. Le criptovalute sono strumenti altamente speculativi soggetti a rischio di perdita integrale del capitale investito.
        </p>
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/it/termini/page.tsx", itTerms, "utf-8");

console.log("Created all 5 Italian core pages!");