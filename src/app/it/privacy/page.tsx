import type { Metadata } from "next";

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
      nl: "https://btcco.online/nl/privacy",
      pl: "https://btcco.online/pl/prywatnosc",
      tr: "https://btcco.online/tr/gizlilik",
      sv: "https://btcco.online/sv/integritetspolicy",
      ro: "https://btcco.online/ro/politica-de-confidentialitate",
      id: "https://btcco.online/id/kebijakan-privasi",
      ru: "https://btcco.online/ru/politika-konfidencialnosti",
      uk: "https://btcco.online/uk/polityka-konfidentsiinosti",
      vi: "https://btcco.online/vi/chinh-sach-bao-mat",
      ja: "https://btcco.online/ja/puraibasi-porisi",
      ko: "https://btcco.online/ko/gaein-jeongbo-cheori-bangchim",
      zh: "https://btcco.online/zh/yinsi-zhengce",
      ar: "https://btcco.online/ar/siyasat-al-khususiyah",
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
