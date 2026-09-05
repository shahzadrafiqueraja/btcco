const fs = require('fs');
const path = require('path');

const dirSv = path.join('src', 'app', 'sv');
const dirVerktyg = path.join(dirSv, 'verktyg');
const dirOmOss = path.join(dirSv, 'om-oss');
const dirIntegritet = path.join(dirSv, 'integritetspolicy');
const dirVillkor = path.join(dirSv, 'anvandarvillkor');

[dirSv, dirVerktyg, dirOmOss, dirIntegritet, dirVillkor].forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

// 1. Swedish Homepage (src/app/sv/page.tsx)
const homepageContent = `import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import { SLUG_MAP } from "@/lib/slug-map";
import ToolsGridSv from "@/components/ToolsGridSv";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BTCCO — Gratis Professionella Kalkylatorer för Bitcoin & Krypto",
  description:
    "Avgiftsjusterad vinst/förlust-beräkning, DCA-ackumuleringssimulator, live Satoshi till SEK-omvandlare, mining-lönsamhet och marknadsanalys. 100% gratis.",
  alternates: {
    canonical: "https://btcco.online/sv",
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
      "x-default": "https://btcco.online",
    },
  },
  openGraph: {
    title: "BTCCO — Gratis Professionella Kalkylatorer för Bitcoin & Krypto",
    description:
      "Professionella Bitcoin-verktyg: vinstkalkylator med avgifter, DCA-simulator, direkt Satoshi/SEK-omvandlare och tekniska marknadsindikatorer.",
    url: "https://btcco.online/sv",
    siteName: "BTCCO",
    type: "website",
    locale: "sv_SE",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — Gratis Professionella Kalkylatorer för Bitcoin & Krypto",
    description:
      "Gratis professionella Bitcoin-kalkylatorer: nettovinst, DCA-simulator, live Satoshi till SEK-omvandlare.",
  },
};

export default async function HomePageSv() {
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
            <span>Komplett Kryptoverktygslåda · Ingen Registrering, Inga Gränser</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-[var(--foreground)]">
            Professionella Bitcoin-verktyg,{" "}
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
            Nettovinstberäkning med börsavgifter, DCA-ackumuleringssimulator, realtidsomvandlare mellan Satoshi och svenska kronor samt direkta tekniska marknadsindikatorer.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/sv/verktyg/bitcoin-vinst-kalkylator"
              className="rounded-xl px-6 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)" }}
            >
              Vinstkalkylator
            </Link>
            <Link
              href="/sv/verktyg/bitcoin-dca-kalkylator"
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              DCA-Simulator
            </Link>
          </div>
        </div>
      </section>

      {/* ── Live Ticker Bar ──────────────────────────────────── */}
      <BTCPriceTicker price={btcPrice} label="AKTUELLT BITCOIN-PRIS I REALTID" lang="sv" />

      {/* ── Live Market Dashboard ────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-8 w-full">
        <BTCAnalysisDashboard lang="sv" />
      </section>

      {/* ── Top Ad ───────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <AdBanner slot="top" />
      </div>

      {/* ── Tools Section ────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 w-full" id="tools">
        <div className="mb-8">
          <h2 className="text-2xl font-bold sm:text-3xl text-[var(--foreground)]">
            Alla Bitcoin- och Kryptokalkylatorer
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Utforska 35 avancerade finansiella beräknings- och analysverktyg utan några begränsningar.
          </p>
        </div>

        <ToolsGridSv />
      </section>

      {/* ── Bottom Ad ────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 pb-12 w-full">
        <AdBanner slot="bottom" />
      </div>
    </div>
  );
}
`;
fs.writeFileSync(path.join(dirSv, 'page.tsx'), homepageContent, 'utf8');

// 2. Swedish Tools Catalog (src/app/sv/verktyg/page.tsx)
const catalogContent = `import type { Metadata } from "next";
import ToolsGridSv from "@/components/ToolsGridSv";

export const metadata: Metadata = {
  title: "Alla Gratis Bitcoin- och Kryptoverktyg | BTCCO",
  description:
    "Utforska över 35 gratis Bitcoin-kalkylatorer: nettovinst, DCA-simulator, Satoshi till SEK, mining-lönsamhet och teknisk analys. Använd direkt utan registrering.",
  alternates: {
    canonical: "https://btcco.online/sv/verktyg",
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
      "x-default": "https://btcco.online/tools",
    },
  },
};

export default function ToolsCatalogPageSv() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Alla Bitcoin- och Kryptoverktyg
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35 professionella kalkylatorer — 100% gratis, utan registrering och utan störande annonser.
      </p>
      <ToolsGridSv />
    </div>
  );
}
`;
fs.writeFileSync(path.join(dirVerktyg, 'page.tsx'), catalogContent, 'utf8');

// 3. Swedish About Page (src/app/sv/om-oss/page.tsx)
const aboutContent = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Om Oss — Bitcoin-verktyg Skapade av Jawad JD | BTCCO",
  description:
    "Läs historien bakom BTCCO, grundat av Jawad JD — webbutvecklare, SEO-specialist med 14 års erfarenhet och aktiv kryptotrader.",
  alternates: {
    canonical: "https://btcco.online/sv/om-oss",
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
      "x-default": "https://btcco.online/about",
    },
  },
  openGraph: {
    title: "Om Oss — BTCCO",
    description: "Professionella Bitcoin- och kryptoverktyg utvecklade av en mjukvaruutvecklare och aktiv handlare för investerare som kräver matematisk precision.",
    type: "website",
    url: "https://btcco.online/sv/om-oss",
  },
};

export default function OmOssPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Om Oss — BTCCO",
    "url": "https://btcco.online/sv/om-oss",
    "author": {
      "@type": "Person",
      "name": "Jawad JD",
      "jobTitle": "Webbutvecklare, SEO-specialist & Kryptotrader",
      "description": "Oberoende utvecklare och aktiv Bitcoin-investerare med 14 års erfarenhet inom SEO och webbutveckling.",
      "knowsAbout": ["Bitcoin", "Kryptovaluta", "SEO", "Webbutveckling", "Finansiella modeller", "Trading"],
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
        Om BTCCO och Grundaren
      </h1>
      <div className="rounded-xl p-6 mb-8" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
        <h2 className="text-xl font-bold mb-2" style={{ color: "var(--accent)" }}>
          Jawad JD — Grundare, Webbutvecklare & Kryptotrader
        </h2>
        <p className="text-sm mb-4 leading-relaxed" style={{ color: "var(--muted)" }}>
          Jag har arbetat med webbutveckling och storskalig sökmotoroptimering (SEO) i över 14 år och har handlat med Bitcoin och digitala tillgångar sedan 2017. Under mina år på kryptomarknaden har jag testat dussintals kalkylatorer på nätet — och nästan alla led av samma grundläggande problem: långsamma laddtider, dolda beräkningsformler, orimligt många annonser och total avsaknad av hänsyn till börsavgifter och spread.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          BTCCO skapades för att lösa detta. Alla våra 35 verktyg är byggda med Next.js och modern webbteknik för maximal hastighet, fullständig transparens och omedelbara resultat direkt i din webbläsare — utan registrering, utan datainsamling och helt kostnadsfritt.
        </p>
      </div>

      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Vår Filosofi & Standard</h2>
        <p>
          Vi anser att varje kryptoinvesterare har rätt till exakta matematiska verktyg. Oavsett om du beräknar din potentiella vinst efter handelsavgifter, planerar en flerårig Dollar Cost Averaging (DCA)-strategi eller omvandlar Satoshis till svenska kronor (SEK), ska siffrorna vara pålitliga och formlerna öppna.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>E-E-A-T & Innehållskvalitet</h2>
        <p>
          Allt pedagogiskt material och samtliga finansiella förklaringar på BTCCO är författade och granskade ur en aktiv handlares perspektiv. Vi förenklar inte bort riskerna: kryptohandel innebär betydande kapitalrisk, och våra kalkylatorer är utformade för att ge dig ett objektivt beslutsunderlag — inte orealistiska glädjekalkyler.
        </p>
      </div>
    </div>
  );
}
`;
fs.writeFileSync(path.join(dirOmOss, 'page.tsx'), aboutContent, 'utf8');

// 4. Swedish Privacy Policy (src/app/sv/integritetspolicy/page.tsx)
const privacyContent = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Integritetspolicy (GDPR) | BTCCO",
  description: "Integritetspolicy och information om dataskydd i enlighet med EU:s allmänna dataskyddsförordning (GDPR) på BTCCO.",
  alternates: {
    canonical: "https://btcco.online/sv/integritetspolicy",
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
      "x-default": "https://btcco.online/privacy",
    },
  },
};

export default function IntegritetspolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Integritetspolicy (GDPR)
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          Hos BTCCO (btcco.online), tillgänglig via https://btcco.online, är våra besökares integritet en av våra främsta prioriteringar. Denna integritetspolicy förklarar vilka typer av information som samlas in och hur vi behandlar data i enlighet med EU:s allmänna dataskyddsförordning (GDPR).
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>1. Klientbaserade Beräkningar</h2>
        <p>
          Samtliga finansiella inmatningar, portföljvärden, inköpspriser och kalkylatorparametrar som du anger på webbplatsen behandlas uteslutande lokalt i din egen webbläsare via JavaScript. Vi lagrar eller överför aldrig dina personliga investeringssiffror till våra servrar.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>2. Loggfiler och Statistik</h2>
        <p>
          BTCCO följer standardiserade procedurer för användning av loggfiler på servernivå. Dessa filer loggar IP-adresser, webbläsartyp, internetleverantör (ISP), datum- och tidsstämplar samt referenssidor i syfte att analysera trender, administrera webbplatsen och förhindra överbelastningsattacker. Denna information är inte kopplad till några personligt identifierbara uppgifter.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>3. Cookies och Tredjepartsannonser</h2>
        <p>
          Vi kan använda cookies för att förbättra webbplatsens funktionalitet och stödja annonsering genom tredjepartsleverantörer såsom Google AdSense. Tredjepartsleverantörer använder cookies för att visa relevanta annonser baserat på användares tidigare besök på vår och andra webbplatser. Du kan när som helst stänga av cookies via inställningarna i din webbläsare.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>4. Dina Rättigheter Enligt GDPR</h2>
        <p>
          Som användare inom Europeiska unionen har du rätt att begära tillgång till, rättelse av eller radering av eventuella personuppgifter. Eftersom vi inte kräver något användarkonto och inte samlar in namn eller kontaktuppgifter, hanterar vi inga identifierbara användarprofiler. Vid frågor är du välkommen att kontakta oss via kontaktinformationen på webbplatsen.
        </p>
      </div>
    </div>
  );
}
`;
fs.writeFileSync(path.join(dirIntegritet, 'page.tsx'), privacyContent, 'utf8');

// 5. Swedish Terms of Service (src/app/sv/anvandarvillkor/page.tsx)
const termsContent = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Användarvillkor & Riskfriskrivning | BTCCO",
  description: "Allmänna användarvillkor, upphovsrätt och friskrivning från finansiellt ansvar på BTCCO.",
  alternates: {
    canonical: "https://btcco.online/sv/anvandarvillkor",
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
      "x-default": "https://btcco.online/terms",
    },
  },
};

export default function AnvandarvillkorPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Användarvillkor & Riskfriskrivning
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          Välkommen till BTCCO. Genom att besöka och använda denna webbplats godkänner du dessa användarvillkor samt tillämpliga lagar och förordningar.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Friskrivning från Finansiell Rådgivning</h2>
        <p>
          Inget innehåll eller resultat som genereras av beräkningsverktygen på BTCCO ska tolkas som finansiell rådgivning, investeringsrekommendationer, skatterådgivning eller juridisk vägledning. Alla verktyg och simuleringar tillhandahålls uteslutande för utbildnings- och informationssyften. Handel med kryptovalutor innebär betydande risk för kapitalförlust.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Data och Kursuppgifter</h2>
        <p>
          Valutakurser, Bitcoin-priser och tekniska indikatorer hämtas från offentliga programmeringsgränssnitt (API:er) från tredje part. Även om vi strävar efter högsta möjliga precision garanterar vi inte att kursdata alltid är fullständigt korrekta, kompletta eller omedelbart uppdaterade.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Immateriella Rättigheter</h2>
        <p>
          Webbplatsens design, programkod, sammanställt utbildningsmaterial och texter tillhör BTCCO och skyddas av tillämplig upphovsrättslagstiftning.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Ansvarsbegränsning</h2>
        <p>
          BTCCO och dess grundare ska under inga omständigheter hållas ansvariga för direkta eller indirekta ekonomiska förluster, utebliven vinst eller skador som uppstår till följd av användning av eller oförmåga att använda informationen och verktygen på webbplatsen.
        </p>
      </div>
    </div>
  );
}
`;
fs.writeFileSync(path.join(dirVillkor, 'page.tsx'), termsContent, 'utf8');

console.log('Successfully created all 5 Swedish core pages!');
