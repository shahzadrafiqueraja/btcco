import type { Metadata } from "next";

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
