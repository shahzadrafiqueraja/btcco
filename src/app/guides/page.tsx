import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cryptocurrency & Bitcoin Educational Guides (2026) | BTCCO",
  description:
    "Comprehensive, quantitative cryptocurrency guides written by active traders and software engineers. Master DCA strategies, crypto taxes, liquidation mechanics, halving cycles, and risk management.",
  alternates: {
    canonical: "https://btcco.online/guides",
  },
  openGraph: {
    title: "Cryptocurrency & Bitcoin Educational Guides (2026) | BTCCO",
    description: "In-depth, mathematical guides on Bitcoin investing, trading algorithms, tax calculations, and risk control.",
    url: "https://btcco.online/guides",
    siteName: "BTCCO",
    type: "website",
  },
};

const GUIDES = [
  {
    slug: "bitcoin-dca-strategy-guide",
    title: "The Complete Bitcoin DCA (Dollar Cost Averaging) Strategy Guide",
    excerpt:
      "A deep quantitative analysis of Dollar Cost Averaging versus Lump-Sum investing in Bitcoin. Learn mathematical models, historical cycle backtests, volatility dampening, and exchange fee optimization.",
    category: "Investment Strategy",
    readTime: "9 min read",
    date: "October 2026",
    icon: "📅",
    relatedTool: "/tools/bitcoin-dca-calculator",
    relatedToolName: "Bitcoin DCA Calculator",
  },
  {
    slug: "crypto-capital-gains-tax-guide",
    title: "Cryptocurrency Capital Gains Tax Explained: Short-Term vs Long-Term",
    excerpt:
      "Demystifying crypto tax brackets, taxable vs non-taxable wallet events, FIFO vs HIFO accounting methods, and legal tax-loss harvesting strategies to optimize your annual liabilities.",
    category: "Taxes & Regulation",
    readTime: "11 min read",
    date: "October 2026",
    icon: "🧾",
    relatedTool: "/tools/crypto-tax-estimator",
    relatedToolName: "Crypto Tax Estimator",
  },
  {
    slug: "understanding-crypto-liquidation-leverage",
    title: "How Crypto Futures Liquidation Actually Works: Maintenance Margin & Liquidation Cascades",
    excerpt:
      "Master the math behind liquidation prices on Binance, Bybit, and Kraken. Understand cross vs isolated margin, maintenance margin ratios (MMR), funding rate drag, and how to avoid margin calls.",
    category: "Derivatives & Trading",
    readTime: "10 min read",
    date: "October 2026",
    icon: "💧",
    relatedTool: "/tools/crypto-liquidation-calculator",
    relatedToolName: "Crypto Liquidation Calculator",
  },
  {
    slug: "bitcoin-halving-cycles-and-price-impact",
    title: "Bitcoin Halving Cycles: Historical Supply Dynamics, Miner Economics & Stock-to-Flow",
    excerpt:
      "Analyze the 4-year Bitcoin halving cycle from first principles. How programmatic block reward reductions (50 to 3.125 BTC) trigger supply shocks, miner capitulation, and bull market expansions.",
    category: "Market Fundamentals",
    readTime: "12 min read",
    date: "October 2026",
    icon: "⏰",
    relatedTool: "/tools/bitcoin-halving-price-calculator",
    relatedToolName: "Post-Halving Price Calculator",
  },
  {
    slug: "crypto-position-sizing-risk-management",
    title: "Position Sizing and Risk Management for Crypto Traders: The 1% Rule Explained",
    excerpt:
      "The definitive guide to trade longevity. Calculate optimal position sizes based on invalidation levels, leverage multipliers, portfolio drawdown recovery math, and risk-to-reward ratios.",
    category: "Risk Management",
    readTime: "8 min read",
    date: "October 2026",
    icon: "🎯",
    relatedTool: "/tools/crypto-position-size-calculator",
    relatedToolName: "Position Size Calculator",
  },
  {
    slug: "bitcoin-mining-profitability-explained",
    title: "Bitcoin Mining Profitability in 2026: Hashrate, Energy Efficiency & Operational Breakeven",
    excerpt:
      "A complete engineer's breakdown of ASIC mining economics. Learn how terahash per second (TH/s), joules per terahash (J/TH), power tariffs, and network difficulty determine daily net yield.",
    category: "Mining & Infrastructure",
    readTime: "10 min read",
    date: "October 2026",
    icon: "⛏️",
    relatedTool: "/tools/mining-profitability-calculator",
    relatedToolName: "Mining Profitability Calculator",
  },
];

export default function GuidesHubPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Cryptocurrency & Bitcoin Educational Guides | BTCCO",
    description: "In-depth mathematical and algorithmic cryptocurrency research articles and trading guides.",
    url: "https://btcco.online/guides",
    publisher: {
      "@type": "Organization",
      name: "BTCCO",
      url: "https://btcco.online",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="min-h-screen py-12 px-4" style={{ background: "var(--background)" }}>
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-6 flex items-center gap-2 text-xs" style={{ color: "var(--muted)" }}>
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <span style={{ color: "var(--foreground)" }}>Educational Guides</span>
          </nav>

          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest inline-block mb-3"
              style={{ background: "rgba(247,147,26,0.15)", color: "var(--accent)" }}
            >
              Quantitative Crypto Education
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4" style={{ color: "var(--foreground)" }}>
              Bitcoin &amp; Cryptocurrency Guides
            </h1>
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: "var(--muted)" }}>
              Rigorous, mathematical breakdowns written by software engineers and seasoned crypto traders. Learn the mechanics behind DCA algorithms, futures margin, tax optimization, and halving supply models.
            </p>
          </div>

          {/* Author Badge */}
          <div className="flex items-center justify-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm" style={{ background: "rgba(247,147,26,0.15)", color: "var(--accent)", border: "1px solid var(--accent)" }}>
              JJ
            </div>
            <div className="text-left text-xs">
              <div className="font-semibold" style={{ color: "var(--foreground)" }}>
                Curated &amp; Authored by <Link href="/about" className="underline hover:text-[var(--accent)]">Jawad JD</Link>
              </div>
              <div style={{ color: "var(--muted)" }}>
                Lead Developer, 14-Yr SEO Specialist &amp; Active Quantitative Crypto Trader
              </div>
            </div>
          </div>

          {/* Guides Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GUIDES.map((guide) => (
              <article
                key={guide.slug}
                className="rounded-2xl p-6 flex flex-col justify-between transition-all hover:-translate-y-1"
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--card-border)",
                }}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl">{guide.icon}</span>
                    <span
                      className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                      style={{ background: "rgba(139,148,158,0.12)", color: "var(--accent)" }}
                    >
                      {guide.category}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold mb-3 leading-snug" style={{ color: "var(--foreground)" }}>
                    <Link href={`/guides/${guide.slug}`} className="hover:underline">
                      {guide.title}
                    </Link>
                  </h2>

                  <p className="text-xs leading-relaxed mb-6" style={{ color: "var(--muted)" }}>
                    {guide.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t flex flex-col gap-3" style={{ borderColor: "var(--card-border)" }}>
                  <div className="flex items-center justify-between text-[11px]" style={{ color: "var(--muted)" }}>
                    <span>⏱️ {guide.readTime}</span>
                    <span>📅 {guide.date}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <Link
                      href={`/guides/${guide.slug}`}
                      className="text-xs font-semibold inline-flex items-center gap-1 hover:underline"
                      style={{ color: "var(--accent)" }}
                    >
                      Read Full Guide →
                    </Link>
                    <Link
                      href={guide.relatedTool}
                      className="text-[11px] text-xs px-2 py-1 rounded hover:opacity-80 transition-opacity"
                      style={{ background: "var(--background)", color: "var(--muted)", border: "1px solid var(--card-border)" }}
                    >
                      Open Calculator ↗
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
