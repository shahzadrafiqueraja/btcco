import type { Metadata } from "next";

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
