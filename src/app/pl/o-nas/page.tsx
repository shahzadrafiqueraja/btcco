import type { Metadata } from "next";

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
