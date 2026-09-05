import type { Metadata } from "next";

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
