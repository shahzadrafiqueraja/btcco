import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Understanding Crypto Futures Liquidation & Leverage Mechanics | BTCCO",
  description:
    "A deep quantitative breakdown of crypto derivatives liquidation. Learn maintenance margin ratios, liquidation price formulas for long and short contracts, isolated vs cross margin, and funding rate decay.",
  alternates: {
    canonical: "https://btcco.online/guides/understanding-crypto-liquidation-leverage",
  },
  openGraph: {
    title: "Understanding Crypto Futures Liquidation & Leverage | BTCCO",
    description: "Master the mathematics of crypto liquidation prices and futures leverage.",
    url: "https://btcco.online/guides/understanding-crypto-liquidation-leverage",
    siteName: "BTCCO",
    type: "article",
  },
};

export default function LiquidationGuidePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How Crypto Futures Liquidation Actually Works: Maintenance Margin & Leverage Mechanics",
    description: "Quantitative analysis of liquidation formulas, leverage risks, and maintenance margin ratios.",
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
            <span style={{ color: "var(--foreground)" }}>Crypto Liquidation Guide</span>
          </nav>

          {/* Header */}
          <header className="mb-10">
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest inline-block mb-3"
              style={{ background: "rgba(247,147,26,0.15)", color: "var(--accent)" }}
            >
              Derivatives Quantitative Modeling
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 leading-tight" style={{ color: "var(--foreground)" }}>
              How Crypto Futures Liquidation Actually Works: The Math Behind Margin Calls
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs" style={{ color: "var(--muted)" }}>
              <span>✍️ Written by <Link href="/about" className="font-semibold underline hover:text-[var(--accent)]">Jawad JD</Link></span>
              <span>•</span>
              <span>⏱️ 10 min read</span>
              <span>•</span>
              <span>📅 Certified &amp; Reviewed: October 2026</span>
            </div>
          </header>

          {/* Tool Link Banner */}
          <div className="rounded-xl p-5 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ background: "rgba(247,147,26,0.08)", border: "1px solid rgba(247,147,26,0.3)" }}>
            <div>
              <div className="font-bold text-sm mb-1" style={{ color: "var(--accent)" }}>💧 Calculate your exact liquidation price</div>
              <p className="text-xs" style={{ color: "var(--muted)" }}>Protect your portfolio from flash-crashes. Check your buffer before opening any leveraged trade.</p>
            </div>
            <Link
              href="/tools/crypto-liquidation-calculator"
              className="px-4 py-2 rounded-lg text-xs font-bold shrink-0 transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)", color: "#000" }}
            >
              Open Liquidation Calculator →
            </Link>
          </div>

          {/* Body */}
          <div className="space-y-8 text-sm leading-relaxed" style={{ color: "var(--foreground)" }}>
            <section className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>1. What Triggers a Futures Liquidation?</h2>
              <p className="mb-3" style={{ color: "var(--muted)" }}>
                In cryptocurrency perpetual futures and margin trading, you borrow capital from an exchange (e.g. Binance, Bybit) to open positions larger than your collateral balance. When leverage is used, the exchange requires you to maintain a minimum collateral threshold known as the <strong>Maintenance Margin Ratio (MMR)</strong>.
              </p>
              <p style={{ color: "var(--muted)" }}>
                If adverse market price movements cause your remaining equity to fall below the maintenance margin requirement, the exchange&apos;s risk engine forcibly closes your position via automated market orders to prevent negative account balances. This is liquidation.
              </p>
            </section>

            <section className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>2. The Exact Liquidation Price Formulas</h2>
              <p className="mb-3" style={{ color: "var(--muted)" }}>
                For an isolated margin position with entry price \(P_e\), leverage multiplier \(L\), and exchange maintenance margin rate \(MMR\) (typically 0.4%–0.5% on major pairs):
              </p>
              <div className="rounded-lg p-4 font-mono text-xs my-4 space-y-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--accent)" }}>
                <div><strong>Long Position Liquidation Price:</strong></div>
                <div>P_liq = P_e × [ 1 − (1 ÷ L) + MMR ]</div>
                <div className="pt-2"><strong>Short Position Liquidation Price:</strong></div>
                <div>P_liq = P_e × [ 1 + (1 ÷ L) − MMR ]</div>
              </div>
              <p style={{ color: "var(--muted)" }}>
                Notice that higher leverage contracts your margin of error exponentially: at 50x leverage, a mere 1.5% adverse price fluctuation triggers total loss of collateral.
              </p>
            </section>

            <section className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>3. Cross Margin vs. Isolated Margin</h2>
              <div className="space-y-4 text-xs" style={{ color: "var(--muted)" }}>
                <p>
                  <strong>Isolated Margin:</strong> Restricts collateral risk strictly to the specific initial margin allocated to that individual position. If Bitcoin experiences a wicked wicking event, only the allocated margin is lost; the remainder of your futures wallet remains untouched.
                </p>
                <p>
                  <strong>Cross Margin:</strong> Shares your entire wallet balance across all open positions. While this provides a deeper liquidity buffer and pulls your liquidation price further away, an unmitigated adverse trend or flash crash will completely wipe out your entire account balance.
                </p>
              </div>
            </section>
          </div>

          {/* Footer Backlink */}
          <footer className="mt-12 pt-6 border-t flex items-center justify-between" style={{ borderColor: "var(--card-border)" }}>
            <Link href="/guides" className="text-xs font-semibold hover:underline" style={{ color: "var(--accent)" }}>
              ← Back to All Guides
            </Link>
            <Link href="/tools/crypto-liquidation-calculator" className="text-xs font-semibold hover:underline" style={{ color: "var(--accent)" }}>
              Calculate Invalidation Levels →
            </Link>
          </footer>
        </article>
      </div>
    </>
  );
}
