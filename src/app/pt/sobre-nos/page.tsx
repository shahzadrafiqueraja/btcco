import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre a BTCCO — Ferramentas Bitcoin Criadas por Jawad JD | BTCCO",
  description:
    "Conheça a história da BTCCO, fundada por Jawad JD, desenvolvedor web, especialista SEO com 14 anos de experiência e trader ativo de Bitcoin.",
  alternates: {
    canonical: "https://btcco.online/pt/sobre-nos",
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
    title: "Sobre a BTCCO",
    description: "Ferramentas profissionais de Bitcoin criadas por um desenvolvedor e trader para investidores que buscam precisão e transparência.",
    type: "website",
    url: "https://btcco.online/pt/sobre-nos",
  },
};

export default function SobreNosPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Sobre a BTCCO",
    "url": "https://btcco.online/pt/sobre-nos",
    "author": {
      "@type": "Person",
      "name": "Jawad JD",
      "jobTitle": "Desenvolvedor Web & Especialista SEO",
      "description": "Desenvolvedor com 14 anos de experiência em SEO e trader ativo de Bitcoin.",
      "knowsAbout": ["Bitcoin", "Criptomoedas", "SEO", "Desenvolvimento Web", "Trading"],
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
        Sobre a BTCCO & Nosso Autor
      </h1>
      <div className="rounded-xl p-6 mb-8" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
        <h2 className="text-xl font-bold mb-2" style={{ color: "var(--accent)" }}>
          Jawad JD — Fundador, Desenvolvedor & Trader Cripto
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Meu nome é Jawad JD. Atuo no desenvolvimento de software e consultoria em SEO há mais de 14 anos e opero ativamente nos mercados de Bitcoin e criptoativos. Criei a BTCCO com um propósito central: proporcionar à comunidade lusófona e global ferramentas e calculadoras de nível profissional, 100% gratuitas e sem nenhuma barreira de registro ou pagamento.
        </p>
        <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--foreground)" }}>
          Nossa Filosofia: Rigor Matemático e Privacidade Total
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Muitos simuladores na internet usam cálculos simplistas e escondem taxas reais de transação e rede. Na BTCCO, cada ferramenta utiliza modelos quantitativos consolidados e dados ao vivo de mercado (Binance, CoinGecko, Mempool.space). Todos os cálculos são processados localmente no seu próprio navegador: nenhuma informação financeira sua é enviada ou gravada em nossos servidores.
        </p>
      </div>
    </div>
  );
}
