import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The Complete Bitcoin DCA (Dollar Cost Averaging) Strategy Guide | BTCCO",
  description:
    "An exhaustive mathematical and behavioral breakdown of Bitcoin Dollar Cost Averaging (DCA). Learn why DCA outperforms lump-sum in high-volatility regimes, cycle backtests, and fee optimization.",
  alternates: {
    canonical: "https://btcco.online/guides/bitcoin-dca-strategy-guide",
  },
  openGraph: {
    title: "The Complete Bitcoin DCA Strategy Guide | BTCCO",
    description: "Quantitative analysis of Bitcoin DCA: mathematics, drawdown reduction, and historical returns.",
    url: "https://btcco.online/guides/bitcoin-dca-strategy-guide",
    siteName: "BTCCO",
    type: "article",
  },
};

export default function BitcoinDcaGuidePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "The Complete Bitcoin DCA (Dollar Cost Averaging) Strategy Guide",
    description: "An exhaustive mathematical analysis of Dollar Cost Averaging in Bitcoin investing.",
    author: {
      "@type": "Person",
      name: "Jawad JD",
      url: "https://btcco.online/about",
    },
    publisher: {
      "@type": "Organization",
      name: "BTCCO",
      url: "https://btcco.online",
    },
    datePublished: "2026-10-01",
    dateModified: "2026-10-18",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="min-h-screen py-12 px-4" style={{ background: "var(--background)" }}>
        <article className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-6 flex items-center gap-2 text-xs" style={{ color: "var(--muted)" }}>
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link href="/guides" className="hover:underline">Guides</Link>
            <span>/</span>
            <span style={{ color: "var(--foreground)" }}>Bitcoin DCA Guide</span>
          </nav>

          {/* Title Header */}
          <header className="mb-10">
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest inline-block mb-3"
              style={{ background: "rgba(247,147,26,0.15)", color: "var(--accent)" }}
            >
              Quantitative Investment Strategy
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 leading-tight" style={{ color: "var(--foreground)" }}>
              The Complete Bitcoin DCA Strategy Guide: Mathematics, Psychology &amp; Backtesting
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs" style={{ color: "var(--muted)" }}>
              <span>✍️ Written by <Link href="/about" className="font-semibold underline hover:text-[var(--accent)]">Jawad JD</Link></span>
              <span>•</span>
              <span>⏱️ 9 min read</span>
              <span>•</span>
              <span>📅 Certified &amp; Reviewed: October 2026</span>
            </div>
          </header>

          {/* Interactive Tool Banner */}
          <div className="rounded-xl p-5 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ background: "rgba(247,147,26,0.08)", border: "1px solid rgba(247,147,26,0.3)" }}>
            <div>
              <div className="font-bold text-sm mb-1" style={{ color: "var(--accent)" }}>💡 Test the numbers live in our calculator</div>
              <p className="text-xs" style={{ color: "var(--muted)" }}>Simulate recurring daily, weekly, or monthly investments against real historical Bitcoin price series.</p>
            </div>
            <Link
              href="/tools/bitcoin-dca-calculator"
              className="px-4 py-2 rounded-lg text-xs font-bold shrink-0 transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)", color: "#000" }}
            >
              Open DCA Calculator →
            </Link>
          </div>

          {/* Article Content */}
          <div className="space-y-8 text-sm leading-relaxed" style={{ color: "var(--foreground)" }}>
            <section className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>1. What Is Dollar Cost Averaging (DCA)?</h2>
              <p className="mb-3" style={{ color: "var(--muted)" }}>
                Dollar Cost Averaging (DCA) is an institutional investment technique wherein a fixed fiat currency allocation (e.g., $100 USD) is deployed into an asset at uniform intervals (e.g., every Monday at 00:00 UTC), irrespective of prevailing spot price swings or macro headlines.
              </p>
              <p style={{ color: "var(--muted)" }}>
                Because the fiat contribution remains static, the investor automatically acquires more Bitcoin units when the price declines (buying dips) and fewer units when the price rises (preventing overexposure at local cycle tops). Over extended horizons, this shifts the investor&apos;s cost basis toward the harmonic mean rather than the arithmetic average, mathematically reducing downside variance.
              </p>
            </section>

            <section className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>2. The Mathematical Formulation of Cost Basis</h2>
              <p className="mb-3" style={{ color: "var(--muted)" }}>
                When you deploy capital across periodic purchase intervals with constant deposit C at varying spot execution prices P1, P2, ... Pn, the total satoshis acquired (Q) is:
              </p>
              <div className="rounded-lg p-4 font-mono text-xs my-4" style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--accent)" }}>
                Total BTC Acquired (Q) = ∑ [ C ÷ P_i ] for i = 1 to n<br />
                Effective Average Execution Price (P_avg) = Total Invested ÷ Total BTC = (n × C) ÷ Q
              </div>
              <p style={{ color: "var(--muted)" }}>
                This is equivalent to the weighted harmonic mean of the prices. The harmonic mean is strictly less than or equal to the arithmetic mean (HM &le; AM). This fundamental theorem of quantitative finance proves that disciplined DCA systematically achieves a lower average price than random spot timing across volatile price series.
              </p>
            </section>

            <section className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>3. Lump-Sum vs. DCA: The Volatility Paradox</h2>
              <p className="mb-3" style={{ color: "var(--muted)" }}>
                In traditional equities markets with persistent secular upward drift, empirical research shows lump-sum investing outperforms DCA approximately 68% of the time. However, Bitcoin exhibits an annualized volatility profile oscillating between 50% and 110%, coupled with sharp 70%–85% cyclical drawdowns.
              </p>
              <div className="overflow-x-auto my-4">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b" style={{ borderColor: "var(--card-border)" }}>
                      <th className="py-2 pr-4 font-bold" style={{ color: "var(--foreground)" }}>Dimension</th>
                      <th className="py-2 pr-4 font-bold" style={{ color: "var(--foreground)" }}>Lump-Sum Investment</th>
                      <th className="py-2 font-bold" style={{ color: "var(--foreground)" }}>DCA Strategy</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: "var(--card-border)" }}>
                    <tr>
                      <td className="py-2 pr-4 font-semibold" style={{ color: "var(--muted)" }}>Cycle Peak Sensitivity</td>
                      <td className="py-2 pr-4" style={{ color: "var(--danger)" }}>Catastrophic (years to recover if timed at ATH)</td>
                      <td className="py-2" style={{ color: "var(--success)" }}>Resilient (averages down rapidly during bear market)</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-semibold" style={{ color: "var(--muted)" }}>Psychological Stress</td>
                      <td className="py-2 pr-4" style={{ color: "var(--danger)" }}>High (panic selling risk on 30% corrections)</td>
                      <td className="py-2" style={{ color: "var(--success)" }}>Minimal (drawdowns are welcomed as accumulation)</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-semibold" style={{ color: "var(--muted)" }}>Fee Burden</td>
                      <td className="py-2 pr-4" style={{ color: "var(--success)" }}>Single fee transaction</td>
                      <td className="py-2" style={{ color: "var(--muted)" }}>Multiple transaction fees (requires low-tier fee exchanges)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>4. Practical Execution Checklist for Retail Traders</h2>
              <ul className="list-disc pl-5 space-y-2 text-xs" style={{ color: "var(--muted)" }}>
                <li><strong>Exchange Selection:</strong> Use exchanges with maker fee tiers under 0.1% (such as Binance, Kraken Pro, or Bybit) rather than instant-buy widgets that tack on hidden 1.5% spreads.</li>
                <li><strong>Withdrawal Thresholds:</strong> Do not withdraw $50 of BTC each week to a hardware wallet, as on-chain mempool fees will eat into your principal. Accumulate on-exchange until your balance reaches $1,000–$2,000 before initiating an UTXO consolidation transfer.</li>
                <li><strong>Automated Execution:</strong> Remove emotional interference by utilizing exchange API order automation or recurring purchase schedules.</li>
              </ul>
            </section>
          </div>

          {/* Footer Backlink */}
          <footer className="mt-12 pt-6 border-t flex items-center justify-between" style={{ borderColor: "var(--card-border)" }}>
            <Link href="/guides" className="text-xs font-semibold hover:underline" style={{ color: "var(--accent)" }}>
              ← Back to All Guides
            </Link>
            <Link href="/tools/bitcoin-dca-calculator" className="text-xs font-semibold hover:underline" style={{ color: "var(--accent)" }}>
              Simulate DCA Performance →
            </Link>
          </footer>
        </article>
      </div>
    </>
  );
}
