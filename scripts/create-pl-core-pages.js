const fs = require("fs");
const path = require("path");

function ensureDir(p) {
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
}

ensureDir("src/app/pl");
ensureDir("src/app/pl/narzedzia");
ensureDir("src/app/pl/o-nas");
ensureDir("src/app/pl/prywatnosc");
ensureDir("src/app/pl/regulamin");

// 1. src/app/pl/page.tsx
const plHome = `import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import { SLUG_MAP } from "@/lib/slug-map";
import ToolsGridPl from "@/components/ToolsGridPl";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BTCCO — Darmowe Profesjonalne Kalkulatory i Narzędzia Bitcoin po Polsku",
  description:
    "Kompletny pakiet bezpłatnych narzędzi dla Bitcoina: kalkulator zysku netto, symulator DCA, przelicznik Satoshi na PLN, rentowność kopania i sentyment rynku na żywo.",
  alternates: {
    canonical: "https://btcco.online/pl",
    languages: {
      en: "https://btcco.online",
      es: "https://btcco.online/es",
      de: "https://btcco.online/de",
      fr: "https://btcco.online/fr",
      pt: "https://btcco.online/pt",
      it: "https://btcco.online/it",
      nl: "https://btcco.online/nl",
      pl: "https://btcco.online/pl",
      "x-default": "https://btcco.online",
    },
  },
  openGraph: {
    title: "BTCCO — Darmowe Profesjonalne Kalkulatory i Narzędzia Bitcoin po Polsku",
    description:
      "Darmowe profesjonalne kalkulatory Bitcoin: obliczanie zysku, symulator DCA, przelicznik Satoshi na PLN i wskaźniki rynkowe na żywo.",
    url: "https://btcco.online/pl",
    siteName: "BTCCO",
    type: "website",
    locale: "pl_PL",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — Darmowe Profesjonalne Kalkulatory i Narzędzia Bitcoin po Polsku",
    description:
      "Darmowe profesjonalne kalkulatory Bitcoin: zysk netto, DCA, przelicznik Satoshi na PLN.",
  },
};

export default async function HomePagePl() {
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
            <span>Darmowy Pakiet Narzędzi Krypto · Bez Rejestracji i Bez Opłat</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-[var(--foreground)]">
            Profesjonalne Narzędzia Bitcoin,{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, var(--accent) 0%, #ffb347 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              100% Bezpłatnie
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-xl text-[var(--muted)] max-w-2xl mx-auto">
            Precyzyjne kalkulatory zysku netto z potrąceniem prowizji handlowych, symulator planu oszczędnościowego DCA, przelicznik Satoshi na Złote (PLN) oraz wskaźniki rynkowe w czasie rzeczywistym.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/pl/narzedzia/kalkulator-zysku-bitcoin"
              className="rounded-xl px-6 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)" }}
            >
              Kalkulator Zysku
            </Link>
            <Link
              href="/pl/narzedzia/kalkulator-dca-bitcoin"
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              Symulator DCA
            </Link>
          </div>
        </div>
      </section>

      {/* ── Live Ticker Bar ──────────────────────────────────── */}
      <BTCPriceTicker price={btcPrice} label="AKTUALNY KURS BITCOINA NA ŻYWO" lang="pl" />

      {/* ── Live Market Dashboard ────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-8 w-full">
        <BTCAnalysisDashboard lang="pl" />
      </section>

      {/* ── Top Ad ───────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <AdBanner slot="top" />
      </div>

      {/* ── Tools Section ────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 w-full" id="tools">
        <div className="mb-8">
          <h2 className="text-2xl font-bold sm:text-3xl text-[var(--foreground)]">
            Wszystkie Kalkulatory i Narzędzia Krypto
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Odkryj ponad 35 zaawansowanych narzędzi i przeliczników bez żadnych limitów użytkowania.
          </p>
        </div>

        <ToolsGridPl />
      </section>

      {/* ── Bottom Ad ────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 pb-12 w-full">
        <AdBanner slot="bottom" />
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/pl/page.tsx", plHome, "utf-8");

// 2. src/app/pl/narzedzia/page.tsx
const plCatalog = `import type { Metadata } from "next";
import ToolsGridPl from "@/components/ToolsGridPl";

export const metadata: Metadata = {
  title: "Wszystkie Darmowe Kalkulatory i Narzędzia Bitcoin | BTCCO",
  description:
    "Przeglądaj pełny katalog ponad 35 bezpłatnych narzędzi Bitcoin: kalkulatory zysku, DCA, przelicznik satoshi na PLN, mining i wykresy. Bez logowania i bez limitów.",
  alternates: {
    canonical: "https://btcco.online/pl/narzedzia",
    languages: {
      en: "https://btcco.online/tools",
      es: "https://btcco.online/es/herramientas",
      de: "https://btcco.online/de/werkzeuge",
      fr: "https://btcco.online/fr/outils",
      pt: "https://btcco.online/pt/ferramentas",
      it: "https://btcco.online/it/strumenti",
      nl: "https://btcco.online/nl/tools",
      pl: "https://btcco.online/pl/narzedzia",
      "x-default": "https://btcco.online/tools",
    },
  },
};

export default function ToolsCatalogPagePl() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Wszystkie Kalkulatory Bitcoin i Krypto
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        Ponad 35 profesjonalnych narzędzi — w 100% za darmo, bez wymogu rejestracji, bez natrętnych reklam i bez limitów.
      </p>
      <ToolsGridPl />
    </div>
  );
}
`;
fs.writeFileSync("src/app/pl/narzedzia/page.tsx", plCatalog, "utf-8");

// 3. src/app/pl/o-nas/page.tsx
const plAbout = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "O Nas — Narzędzia Bitcoin Stworzone przez Jawada JD | BTCCO",
  description:
    "Poznaj historię platformy BTCCO założonej przez Jawada JD — programistę stron internetowych, specjalistę SEO z 14-letnim stażem i aktywnego tradera Bitcoina.",
  alternates: {
    canonical: "https://btcco.online/pl/o-nas",
    languages: {
      en: "https://btcco.online/about",
      es: "https://btcco.online/es/sobre-nosotros",
      de: "https://btcco.online/de/ueber-uns",
      fr: "https://btcco.online/fr/a-propos",
      pt: "https://btcco.online/pt/sobre-nos",
      it: "https://btcco.online/it/chi-siamo",
      nl: "https://btcco.online/nl/over-ons",
      pl: "https://btcco.online/pl/o-nas",
      "x-default": "https://btcco.online/about",
    },
  },
  openGraph: {
    title: "O Nas — BTCCO",
    description: "Profesjonalne narzędzia dla Bitcoina i kryptowalut, stworzone przez programistę i tradera z myślą o inwestorach ceniących matematyczną precyzję.",
    type: "website",
    url: "https://btcco.online/pl/o-nas",
  },
};

export default function ONasPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "O Nas — BTCCO",
    "url": "https://btcco.online/pl/o-nas",
    "author": {
      "@type": "Person",
      "name": "Jawad JD",
      "jobTitle": "Programista Web & Ekspert SEO",
      "description": "Programista z 14-letnim doświadczeniem w SEO i aktywny inwestor Bitcoina.",
      "knowsAbout": ["Bitcoin", "Kryptowaluty", "SEO", "Rozwój Oprogramowania", "Strategie Tradingowe"],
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
        O Platformie BTCCO i Informacje o Autorze
      </h1>
      <div className="rounded-xl p-6 mb-8" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
        <h2 className="text-xl font-bold mb-2" style={{ color: "var(--accent)" }}>
          Jawad JD — Założyciel, Programista Web & Trader Krypto
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Nazywam się Jawad JD. Od ponad 14 lat zajmuję się inżynierią oprogramowania oraz optymalizacją wyszukiwarek (SEO), a także aktywnie inwestuję na rynku kryptowalut. Stworzyłem BTCCO z prostą misją: dostarczyć polskiej i międzynarodowej społeczności profesjonalne narzędzia obliczeniowe i analityczne, które są całkowicie darmowe i dostępne bez barier rejestracyjnych.
        </p>
        <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--foreground)" }}>
          Nasza Filozofia: Matematyczna Precyzja i Prywatność
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Wiele powszechnie dostępnych kalkulatorów online opiera się na uproszczonych formułach i pomija realne koszty transakcyjne oraz prowizje giełdowe. Na BTCCO każdy algorytm bazuje na sprawdzonych modelach finansowych i oficjalnych danych rynkowych. Wszystkie obliczenia wykonywane są w 100% po stronie Twojej przeglądarki — żadne dane majątkowe ani wprowadzone kwoty nigdy nie trafiają na nasze serwery.
        </p>
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/pl/o-nas/page.tsx", plAbout, "utf-8");

// 4. src/app/pl/prywatnosc/page.tsx
const plPrivacy = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Polityka Prywatności (RODO / GDPR) | BTCCO",
  description: "Zasady przetwarzania i ochrony danych osobowych zgodnie z unijnym rozporządzeniem RODO na platformie BTCCO.",
  alternates: {
    canonical: "https://btcco.online/pl/prywatnosc",
    languages: {
      en: "https://btcco.online/privacy",
      es: "https://btcco.online/es/privacidad",
      de: "https://btcco.online/de/datenschutz",
      fr: "https://btcco.online/fr/confidentialite",
      pt: "https://btcco.online/pt/privacidade",
      it: "https://btcco.online/it/privacy",
      nl: "https://btcco.online/nl/privacy",
      pl: "https://btcco.online/pl/prywatnosc",
      "x-default": "https://btcco.online/privacy",
    },
  },
};

export default function PrywatnoscPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Polityka Prywatności (RODO)
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          Dla platformy BTCCO (btcco.online), dostępnej pod adresem https://btcco.online, ochrona prywatności naszych użytkowników jest najwyższym priorytetem. Niniejszy dokument opisuje standardy przetwarzania danych zgodnie z Ogólnym Rozporządzeniem o Ochronie Danych (RODO).
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Lokalne Przetwarzanie Danych Finansowych</h2>
        <p>
          Wszystkie parametry finansowe, kwoty inwestycji, ceny zakupu oraz salda wprowadzane do naszych kalkulatorów przetwarzane są wyłącznie w pamięci Twojej przeglądarki internetowej (Client-Side). Żadne dane finansowe nie są przesyłane do zewnętrznych baz danych ani archiwizowane na naszych serwerach.
        </p>
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/pl/prywatnosc/page.tsx", plPrivacy, "utf-8");

// 5. src/app/pl/regulamin/page.tsx
const plTerms = `import type { Metadata } from "next";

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
`;
fs.writeFileSync("src/app/pl/regulamin/page.tsx", plTerms, "utf-8");

console.log("Created all 5 Polish core pages!");