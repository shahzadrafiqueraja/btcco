const fs = require('fs');
const path = require('path');

const dirRo = path.join('src', 'app', 'ro');
const dirInstrumente = path.join(dirRo, 'instrumente');
const dirDespreNoi = path.join(dirRo, 'despre-noi');
const dirPolitica = path.join(dirRo, 'politica-de-confidentialitate');
const dirTermeni = path.join(dirRo, 'termeni-si-conditii');

[dirRo, dirInstrumente, dirDespreNoi, dirPolitica, dirTermeni].forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

// 1. Romanian Homepage (src/app/ro/page.tsx)
const homepageContent = `import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import { SLUG_MAP } from "@/lib/slug-map";
import ToolsGridRo from "@/components/ToolsGridRo";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BTCCO — Calculatoare Profesionale Gratuite pentru Bitcoin & Crypto",
  description:
    "Calcul net de profit/pierdere cu comisioane incluse, simulator de acumulare DCA, convertor live Satoshi în Lei (RON), profitabilitate mining și analiză tehnică.",
  alternates: {
    canonical: "https://btcco.online/ro",
    languages: {
      en: "https://btcco.online",
      es: "https://btcco.online/es",
      de: "https://btcco.online/de",
      fr: "https://btcco.online/fr",
      pt: "https://btcco.online/pt",
      it: "https://btcco.online/it",
      nl: "https://btcco.online/nl",
      pl: "https://btcco.online/pl",
      tr: "https://btcco.online/tr",
      sv: "https://btcco.online/sv",
      ro: "https://btcco.online/ro",
      "x-default": "https://btcco.online",
    },
  },
  openGraph: {
    title: "BTCCO — Calculatoare Profesionale Gratuite pentru Bitcoin & Crypto",
    description:
      "Calculatoare Bitcoin gratuite: profit net ajustat cu comisioane, simulator DCA, convertor instant Satoshi în Lei și indicatori de sentiment în timp real.",
    url: "https://btcco.online/ro",
    siteName: "BTCCO",
    type: "website",
    locale: "ro_RO",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — Calculatoare Profesionale Gratuite pentru Bitcoin & Crypto",
    description:
      "Calculatoare profesionale Bitcoin: profit net, simulator DCA, convertor live Satoshi în RON.",
  },
};

export default async function HomePageRo() {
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
            <span>Set Complet de Instrumente Crypto · Fără Înregistrare, Fără Limite</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-[var(--foreground)]">
            Instrumente Profesionale Bitcoin,{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, var(--accent) 0%, #ffb347 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              100% Gratuite
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-xl text-[var(--muted)] max-w-2xl mx-auto">
            Calcul net de profit/pierdere cu comisioane de bursă deduse, simulator de acumulare DCA, convertor în timp real Satoshi în Lei (RON) și indicatori tehnici live.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/ro/instrumente/calculator-profit-bitcoin"
              className="rounded-xl px-6 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)" }}
            >
              Calculator Profit
            </Link>
            <Link
              href="/ro/instrumente/calculator-dca-bitcoin"
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              Simulator DCA
            </Link>
          </div>
        </div>
      </section>

      {/* ── Live Ticker Bar ──────────────────────────────────── */}
      <BTCPriceTicker price={btcPrice} label="PREȚ LIVE BITCOIN ÎN TIMP REAL" lang="ro" />

      {/* ── Live Market Dashboard ────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-8 w-full">
        <BTCAnalysisDashboard lang="ro" />
      </section>

      {/* ── Top Ad ───────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <AdBanner slot="top" />
      </div>

      {/* ── Tools Section ────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 w-full" id="tools">
        <div className="mb-8">
          <h2 className="text-2xl font-bold sm:text-3xl text-[var(--foreground)]">
            Toate Calculatoarele de Bitcoin și Criptomonede
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Explorează 35 de instrumente financiare avansate de calcul și analiză fără nicio restricție.
          </p>
        </div>

        <ToolsGridRo />
      </section>

      {/* ── Bottom Ad ────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 pb-12 w-full">
        <AdBanner slot="bottom" />
      </div>
    </div>
  );
}
`;
fs.writeFileSync(path.join(dirRo, 'page.tsx'), homepageContent, 'utf8');

// 2. Romanian Tools Catalog (src/app/ro/instrumente/page.tsx)
const catalogContent = `import type { Metadata } from "next";
import ToolsGridRo from "@/components/ToolsGridRo";

export const metadata: Metadata = {
  title: "Toate Instrumentele Gratuite de Bitcoin & Crypto | BTCCO",
  description:
    "Descoperă peste 35 de calculatoare Bitcoin gratuite: profit net, simulare DCA, convertor Satoshi în Lei, profitabilitate minerit și analiză tehnică.",
  alternates: {
    canonical: "https://btcco.online/ro/instrumente",
    languages: {
      en: "https://btcco.online/tools",
      es: "https://btcco.online/es/herramientas",
      de: "https://btcco.online/de/werkzeuge",
      fr: "https://btcco.online/fr/outils",
      pt: "https://btcco.online/pt/ferramentas",
      it: "https://btcco.online/it/strumenti",
      nl: "https://btcco.online/nl/tools",
      pl: "https://btcco.online/pl/narzedzia",
      tr: "https://btcco.online/tr/araclar",
      sv: "https://btcco.online/sv/verktyg",
      ro: "https://btcco.online/ro/instrumente",
      "x-default": "https://btcco.online/tools",
    },
  },
};

export default function ToolsCatalogPageRo() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Toate Instrumentele Bitcoin și Crypto
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35 de calculatoare profesionale — 100% gratuite, fără înregistrare și fără reclame intruzive.
      </p>
      <ToolsGridRo />
    </div>
  );
}
`;
fs.writeFileSync(path.join(dirInstrumente, 'page.tsx'), catalogContent, 'utf8');

// 3. Romanian About Page (src/app/ro/despre-noi/page.tsx)
const aboutContent = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Despre Noi — Instrumente Bitcoin Create de Jawad JD | BTCCO",
  description:
    "Află povestea din spatele BTCCO, platformă creată de Jawad JD — dezvoltator web, specialist SEO cu 14 ani de experiență și trader activ de Bitcoin.",
  alternates: {
    canonical: "https://btcco.online/ro/despre-noi",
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
      "x-default": "https://btcco.online/about",
    },
  },
  openGraph: {
    title: "Despre Noi — BTCCO",
    description: "Instrumente profesionale pentru Bitcoin dezvoltate de un inginer software și trader activ pentru investitorii care pun preț pe precizia matematică.",
    type: "website",
    url: "https://btcco.online/ro/despre-noi",
  },
};

export default function DespreNoiPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Despre Noi — BTCCO",
    "url": "https://btcco.online/ro/despre-noi",
    "author": {
      "@type": "Person",
      "name": "Jawad JD",
      "jobTitle": "Dezvoltator Web & Trader Crypto",
      "description": "Dezvoltator independent și investitor activ în Bitcoin cu 14 ani de experiență în inginerie web și optimizare SEO.",
      "knowsAbout": ["Bitcoin", "Criptomonede", "SEO", "Dezvoltare Web", "Modele Financiare", "Trading"],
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
        Despre BTCCO și Fondator
      </h1>
      <div className="rounded-xl p-6 mb-8" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
        <h2 className="text-xl font-bold mb-2" style={{ color: "var(--accent)" }}>
          Jawad JD — Fondator, Dezvoltator Web & Trader Crypto
        </h2>
        <p className="text-sm mb-4 leading-relaxed" style={{ color: "var(--muted)" }}>
          Activez în dezvoltare web și optimizare pentru motoare de căutare (SEO) de peste 14 ani și tranzacționez Bitcoin și active digitale din 2017. De-a lungul anilor pe piața crypto am testat zeci de calculatoare online — și aproape toate sufereau de aceleași deficiențe majore: încărcare greoaie, formule de calcul opace, cantități sufocante de reclame și ignorarea totală a comisioanelor de schimb și a spread-ului.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Am creat BTCCO pentru a oferi o alternativă transparentă și rapidă. Toate cele 35 de instrumente sunt construite cu Next.js și tehnologii web moderne pentru performanță instantanee direct în browser — fără conturi, fără colectare de date personale și 100% gratuit.
        </p>
      </div>

      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Filosofia Noastră</h2>
        <p>
          Credem cu tărie că fiecare investitor în criptomonede merită acces la instrumente de calcul matematice precise. Fie că vrei să calculezi profitul net după deducerea taxelor de tranzacționare, să simulezi o strategie multianuală de Dollar Cost Averaging (DCA) sau să convertești instantaneu Satoshi în Lei românești (RON), formulele noastre sunt complet transparente.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Standarde E-E-A-T & Calitatea Conținutului</h2>
        <p>
          Ghidurile educative și explicațiile financiare de pe BTCCO sunt redactate din perspectiva unui trader activ, fără a îndulci realitatea riscurilor: piața crypto este extrem de volatilă, iar instrumentele noastre sunt proiectate pentru a oferi un fundament decizional calculat — nu proiecții speculative nerealiste.
        </p>
      </div>
    </div>
  );
}
`;
fs.writeFileSync(path.join(dirDespreNoi, 'page.tsx'), aboutContent, 'utf8');

// 4. Romanian Privacy Policy (src/app/ro/politica-de-confidentialitate/page.tsx)
const privacyContent = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politica de Confidențialitate (GDPR) | BTCCO",
  description: "Politica de confidențialitate și protecția datelor cu caracter personal în conformitate cu Regulamentul General privind Protecția Datelor (GDPR) pe BTCCO.",
  alternates: {
    canonical: "https://btcco.online/ro/politica-de-confidentialitate",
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
      "x-default": "https://btcco.online/privacy",
    },
  },
};

export default function PoliticaConfidentialitatePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Politica de Confidențialitate (GDPR)
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          La BTCCO (btcco.online), accesibil de la https://btcco.online, confidențialitatea vizitatorilor noștri este de o importanță fundamentală. Acest document descrie categoriile de informații procesate și modul în care respectăm normele europene de protecție a datelor (GDPR).
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>1. Calcule Rulate Exclusiv în Browser</h2>
        <p>
          Toate sumele financiare, valorile de portofoliu, prețurile de intrare/ieșire și parametrii pe care îi introduci în calculatoarele noastre sunt procesate exclusiv local în browserul tău web prin JavaScript. Noi nu colectăm, nu trimitem și nu salvăm pe servere aceste date private.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>2. Fisiere Jurnal (Server Logs)</h2>
        <p>
          BTCCO urmează procedurile standard de utilizare a fișierelor jurnal. Aceste fișiere înregistrează adrese IP, tipul browserului, furnizorul de servicii internet (ISP), data/ora accesării și paginile de trimitere cu scopul de a administra site-ul, de a preveni atacurile informatice și de a analiza traficul agregat. Aceste informații nu sunt corelate cu identitatea personală a utilizatorilor.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>3. Cookie-uri și Publicitate Terță</h2>
        <p>
          Site-ul poate utiliza cookie-uri pentru optimizarea funcționalității tehnice și pentru afișarea anunțurilor prin furnizori terți precum Google AdSense. Furnizorii terți utilizează module cookie pentru a difuza reclame bazate pe vizitele anterioare ale utilizatorilor. Poți dezactiva oricând cookie-urile prin setările browserului tău.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>4. Drepturile Tale Conform GDPR</h2>
        <p>
          În calitate de rezident al Uniunii Europene, beneficiezi de dreptul de acces, rectificare sau ștergere a oricăror date personale pe care le deținem despre tine. Întrucât platforma noastră nu solicită crearea unui cont de utilizator și nu solicită adrese de e-mail sau nume, nu stocăm profiluri de identificare individuală.
        </p>
      </div>
    </div>
  );
}
`;
fs.writeFileSync(path.join(dirPolitica, 'page.tsx'), privacyContent, 'utf8');

// 5. Romanian Terms of Service (src/app/ro/termeni-si-conditii/page.tsx)
const termsContent = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Termeni și Condiții & Avertisment de Risc | BTCCO",
  description: "Termenii și condițiile generale de utilizare și exonerarea de răspundere financiară pe platforma BTCCO.",
  alternates: {
    canonical: "https://btcco.online/ro/termeni-si-conditii",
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
      "x-default": "https://btcco.online/terms",
    },
  },
};

export default function TermeniSiConditiiPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Termeni și Condiții &amp; Avertisment de Risc
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          Bine ai venit pe BTCCO. Prin accesarea și utilizarea acestui site web, ești de acord să respecți acești termeni și condiții de utilizare și legislația în vigoare.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Exonerare de Răspundere Financiară</h2>
        <p>
          Niciun conținut, rezultat numeric, indicator sau ghid educațional prezentat pe BTCCO nu constituie consultanță financiară, recomandare de investiții, consiliere fiscală sau juridică. Toate instrumentele sunt oferite exclusiv în scop informativ și educațional. Tranzacționarea criptomonedelor implică un risc substanțial de pierdere a capitalului.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Date de Piață și Cotații</h2>
        <p>
          Prețurile Bitcoin, cotațiile valutare și datele tehnice sunt preluate din API-uri publice terțe. Deși depunem toate eforturile pentru a asigura acuratețea datelor, nu garantăm că acestea sunt lipsite de erori, complete sau absolut exacte în orice moment.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Proprietate Intelectuală</h2>
        <p>
          Codul sursă, designul platformei, articolele și structura educațională sunt proprietatea BTCCO și sunt protejate de legislația privind drepturile de autor.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Limitarea Răspunderii</h2>
        <p>
          BTCCO și administratorii săi nu pot fi trași la răspundere pentru eventuale pierderi financiare directe sau indirecte suferite ca urmare a deciziilor luate pe baza calculelor generate de acest site.
        </p>
      </div>
    </div>
  );
}
`;
fs.writeFileSync(path.join(dirTermeni, 'page.tsx'), termsContent, 'utf8');

console.log('Successfully created all 5 Romanian core pages!');
