import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Termos de Uso & Aviso Legal de Risco | BTCCO",
  description: "Termos gerais de uso e aviso de risco financeiro na plataforma BTCCO.",
  alternates: {
    canonical: "https://btcco.online/pt/termos",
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

export default function TermosPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Termos Gerais de Uso
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          Bem-vindo à BTCCO. Ao acessar e utilizar este site, você concorda em cumprir e respeitar os presentes Termos de Uso e todas as leis aplicáveis.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Aviso Legal de Riscos Financeiros</h2>
        <p>
          As ferramentas, calculadoras e dados fornecidos na BTCCO destinam-se exclusivamente a propósitos educativos e informativos. Não constituem aconselhamento financeiro, fiscal, jurídico ou recomendação de compra e venda de ativos. O mercado de criptoativos é de alto risco e extrema volatilidade. Nunca invista recursos que não possa se dar ao luxo de perder.
        </p>
      </div>
    </div>
  );
}
