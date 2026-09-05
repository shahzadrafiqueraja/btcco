const fs = require("fs");
const path = require("path");

function ensureDir(p) {
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
}

ensureDir("src/app/pt");
ensureDir("src/app/pt/ferramentas");
ensureDir("src/app/pt/sobre-nos");
ensureDir("src/app/pt/privacidade");
ensureDir("src/app/pt/termos");

// 1. src/app/pt/page.tsx
const ptHome = `import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import { SLUG_MAP } from "@/lib/slug-map";
import ToolsGridPt from "@/components/ToolsGridPt";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BTCCO — Ferramentas e Calculadoras Bitcoin Gratuitas em Português",
  description:
    "Suíte completa de ferramentas e calculadoras Bitcoin gratuitas: lucro líquido, simulador DCA, conversor Satoshi em Real, mineração, liquidações e Fear & Greed.",
  alternates: {
    canonical: "https://btcco.online/pt",
    languages: {
      en: "https://btcco.online",
      es: "https://btcco.online/es",
      de: "https://btcco.online/de",
      fr: "https://btcco.online/fr",
      pt: "https://btcco.online/pt",
      "x-default": "https://btcco.online",
    },
  },
  openGraph: {
    title: "BTCCO — Ferramentas e Calculadoras Bitcoin Gratuitas em Português",
    description:
      "Suíte completa de ferramentas e calculadoras Bitcoin gratuitas: lucro líquido, simulador DCA, conversor Satoshi em Real e indicadores de mercado ao vivo.",
    url: "https://btcco.online/pt",
    siteName: "BTCCO",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — Ferramentas e Calculadoras Bitcoin Gratuitas em Português",
    description:
      "Suíte completa de ferramentas e calculadoras Bitcoin gratuitas: lucro líquido, simulador DCA, conversor Satoshi em Real.",
  },
};

export default async function HomePagePt() {
  const btcPrice = await getBTCPrice();

  return (
    <div className="flex flex-col">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden px-4 pt-16 pb-10 sm:pt-24 sm:pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
        >
          <div
            className="h-[350px] w-[600px] rounded-full opacity-15 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--card-border)] bg-[var(--card)] px-4 py-1.5 text-xs font-medium text-[var(--accent)]">
            <span>₿</span>
            <span>Suíte Gratuita de Ferramentas Cripto · Sem Cadastro</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-[var(--foreground)]">
            Ferramentas Bitcoin Profissionais,{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, var(--accent) 0%, #ffb347 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              100% Gratuitas
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-xl text-[var(--muted)] max-w-2xl mx-auto">
            Calculadoras de lucro real com dedução de taxas, simulador DCA oficial Binance, conversor Satoshi em Real (BRL) e indicadores de mercado em tempo real. Desenvolvido para a comunidade lusófona.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/pt/ferramentas/calculadora-lucro-bitcoin"
              className="rounded-xl px-6 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)" }}
            >
              Calculadora de Lucro
            </Link>
            <Link
              href="/pt/ferramentas/simulador-dca-bitcoin"
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              Simulador DCA
            </Link>
          </div>
        </div>
      </section>

      {/* ── Live Ticker Bar ──────────────────────────────────── */}
      <BTCPriceTicker price={btcPrice} label="COTAÇÃO BITCOIN AO VIVO" lang="pt" />

      {/* ── Live Market Dashboard ────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-8 w-full">
        <BTCAnalysisDashboard lang="pt" />
      </section>

      {/* ── Top Ad ───────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <AdBanner slot="top" />
      </div>

      {/* ── Tools Section ────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 w-full" id="ferramentas">
        <div className="mb-8">
          <h2 className="text-2xl font-bold sm:text-3xl text-[var(--foreground)]">
            Todas as Ferramentas e Calculadoras Cripto
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Explore mais de 35 calculadoras e conversores especializados sem limite de uso.
          </p>
        </div>

        <ToolsGridPt />
      </section>

      {/* ── Bottom Ad ────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 pb-12 w-full">
        <AdBanner slot="bottom" />
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/pt/page.tsx", ptHome, "utf-8");

// 2. src/app/pt/ferramentas/page.tsx
const ptCatalog = `import type { Metadata } from "next";
import ToolsGridPt from "@/components/ToolsGridPt";

export const metadata: Metadata = {
  title: "Todas as Ferramentas e Calculadoras Bitcoin Gratuitas | BTCCO",
  description:
    "Acesse a coleção completa de mais de 35 ferramentas Bitcoin gratuitas: calculadoras de lucro, DCA, satoshis, mineração e gráficos. Sem necessidade de cadastro.",
  alternates: {
    canonical: "https://btcco.online/pt/ferramentas",
    languages: {
      en: "https://btcco.online/tools",
      es: "https://btcco.online/es/herramientas",
      de: "https://btcco.online/de/werkzeuge",
      fr: "https://btcco.online/fr/outils",
      pt: "https://btcco.online/pt/ferramentas",
      "x-default": "https://btcco.online/tools",
    },
  },
};

export default function FerramentasPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Todas as Ferramentas Bitcoin & Criptomoedas
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35+ ferramentas profissionais — 100% gratuitas, sem necessidade de cadastro, sem anúncios invasivos e sem limites.
      </p>
      <ToolsGridPt />
    </div>
  );
}
`;
fs.writeFileSync("src/app/pt/ferramentas/page.tsx", ptCatalog, "utf-8");

// 3. src/app/pt/sobre-nos/page.tsx
const ptAbout = `import type { Metadata } from "next";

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
`;
fs.writeFileSync("src/app/pt/sobre-nos/page.tsx", ptAbout, "utf-8");

// 4. src/app/pt/privacidade/page.tsx
const ptPrivacy = `import type { Metadata } from "next";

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
`;
fs.writeFileSync("src/app/pt/privacidade/page.tsx", ptPrivacy, "utf-8");

// 5. src/app/pt/termos/page.tsx
const ptTerms = `import type { Metadata } from "next";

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
`;
fs.writeFileSync("src/app/pt/termos/page.tsx", ptTerms, "utf-8");

console.log("Created all 5 Portuguese core pages!");