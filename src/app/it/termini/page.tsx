import type { Metadata } from "next";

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
      nl: "https://btcco.online/nl/voorwaarden",
      pl: "https://btcco.online/pl/regulamin",
      tr: "https://btcco.online/tr/kosullar",
      sv: "https://btcco.online/sv/anvandarvillkor",
      ro: "https://btcco.online/ro/termeni-si-conditii",
      id: "https://btcco.online/id/syarat-ketentuan",
      ru: "https://btcco.online/ru/usloviya-ispolzovaniya",
      uk: "https://btcco.online/uk/umovy-vykorystannya",
      vi: "https://btcco.online/vi/dieu-khoan-su-dung",
      ja: "https://btcco.online/ja/riyou-kiyaku",
      ko: "https://btcco.online/ko/iyong-yakgwan",
      zh: "https://btcco.online/zh/fuwu-tiaokuan",
      ar: "https://btcco.online/ar/shurut-al-khidmah",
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
