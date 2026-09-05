import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidade | BTCCO",
  description: "Política de privacidade e proteção de dados (LGPD e RGPD) na BTCCO.",
  alternates: {
    canonical: "https://btcco.online/pt/privacidade",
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

export default function PrivacidadePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Política de Privacidade (LGPD & RGPD)
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          Na BTCCO (btcco.online), acessível em https://btcco.online, a privacidade dos nossos visitantes é uma das nossas maiores prioridades. Este documento detalha como tratamos suas informações em conformidade com a Lei Geral de Proteção de Dados (LGPD - Brasil) e o RGPD (Europa).
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Execução Local dos Dados Financeiros</h2>
        <p>
          Todos os valores digitados nas calculadoras (montantes investidos, preços médios, carteiras de ativos) são calculados estritamente do lado do cliente, no seu navegador. Nenhuma informação financeira é enviada para os nossos servidores ou armazenada em bancos de dados.
        </p>
      </div>
    </div>
  );
}
