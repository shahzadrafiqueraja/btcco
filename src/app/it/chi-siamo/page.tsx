import type { Metadata } from "next";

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
