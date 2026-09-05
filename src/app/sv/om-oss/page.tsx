import type { Metadata } from "next";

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
