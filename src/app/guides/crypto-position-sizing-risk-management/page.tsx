import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Position Sizing & Risk Management Guide for Crypto Traders | BTCCO",
  description:
    "Master institutional risk control: the 1% risk rule, mathematical position sizing based on stop-loss distance, drawdown asymmetry, and expectancy modeling for cryptocurrency trading.",
  alternates: {
    canonical: "https://btcco.online/guides/crypto-position-sizing-risk-management",
  },
  openGraph: {
    title: "Position Sizing & Risk Management Guide | BTCCO",
    description: "Learn how professional quantitative traders size crypto positions and manage portfolio risk.",
    url: "https://btcco.online/guides/crypto-position-sizing-risk-management",
    siteName: "BTCCO",
    type: "article",
  },
};

export default function PositionSizingGuidePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Position Sizing and Risk Management for Crypto Traders: The 1% Rule Explained",
    description: "In-depth guide to trade longevity, capital preservation, and mathematically sound position sizing.",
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
            <span style={{ color: "var(--foreground)" }}>Risk Management Guide</span>
          </nav>

          {/* Header */}
          <header className="mb-10">
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest inline-block mb-3"
              style={{ background: "rgba(247,147,26,0.15)", color: "var(--accent)" }}
            >
              Quantitative Capital Preservation
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 leading-tight" style={{ color: "var(--foreground)" }}>
              Position Sizing and Risk Management for Crypto Traders: The 1% Rule
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs" style={{ color: "var(--muted)" }}>
              <span>✍️ Written by <Link href="/about" className="font-semibold underline hover:text-[var(--accent)]">Jawad JD</Link></span>
              <span>•</span>
              <span>⏱️ 8 min read</span>
              <span>•</span>
              <span>📅 Certified &amp; Reviewed: October 2026</span>
            </div>
          </header>

          {/* Tool Link Banner */}
          <div className="rounded-xl p-5 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ background: "rgba(247,147,26,0.08)", border: "1px solid rgba(247,147,26,0.3)" }}>
            <div>
              <div className="font-bold text-sm mb-1" style={{ color: "var(--accent)" }}>🎯 Calculate your trade size right now</div>
              <p className="text-xs" style={{ color: "var(--muted)" }}>Enter your account balance and stop loss distance to compute exact contract size.</p>
            </div>
            <Link
              href="/tools/crypto-position-size-calculator"
              className="px-4 py-2 rounded-lg text-xs font-bold shrink-0 transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)", color: "#000" }}
            >
              Open Position Sizer →
            </Link>
          </div>

          {/* Body */}
          <div className="space-y-8 text-sm leading-relaxed" style={{ color: "var(--foreground)" }}>
            <section className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>1. The Math of Drawdown Asymmetry</h2>
              <p className="mb-3" style={{ color: "var(--muted)" }}>
                Most novice traders underestimate the non-linear relationship between percentage loss and the subsequent return required to break even:
              </p>
              <div className="overflow-x-auto my-3">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b" style={{ borderColor: "var(--card-border)" }}>
                      <th className="py-2 pr-4 font-bold" style={{ color: "var(--foreground)" }}>Account Loss</th>
                      <th className="py-2 pr-4 font-bold" style={{ color: "var(--foreground)" }}>Gain Required to Break Even</th>
                      <th className="py-2 font-bold" style={{ color: "var(--foreground)" }}>Difficulty Rating</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: "var(--card-border)" }}>
                    <tr>
                      <td className="py-2 pr-4 font-semibold" style={{ color: "var(--muted)" }}>-10%</td>
                      <td className="py-2 pr-4" style={{ color: "var(--success)" }}>+11.1%</td>
                      <td className="py-2" style={{ color: "var(--muted)" }}>Routine trade recovery</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-semibold" style={{ color: "var(--muted)" }}>-25%</td>
                      <td className="py-2 pr-4" style={{ color: "var(--accent)" }}>+33.3%</td>
                      <td className="py-2" style={{ color: "var(--muted)" }}>Moderate effort</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-semibold" style={{ color: "var(--muted)" }}>-50%</td>
                      <td className="py-2 pr-4" style={{ color: "var(--danger)" }}>+100.0%</td>
                      <td className="py-2" style={{ color: "var(--muted)" }}>Doubling required</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-semibold" style={{ color: "var(--muted)" }}>-75%</td>
                      <td className="py-2 pr-4" style={{ color: "var(--danger)" }}>+300.0%</td>
                      <td className="py-2" style={{ color: "var(--muted)" }}>Extreme risk of ruin</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p style={{ color: "var(--muted)" }}>
                Because a 50% loss requires a 100% gain simply to return to zero, capital preservation must always supersede profit maximization.
              </p>
            </section>

            <section className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>2. The Universal Position Sizing Equation</h2>
              <p className="mb-3" style={{ color: "var(--muted)" }}>
                Rather than picking arbitrary position sizes based on excitement, disciplined traders let their stop loss distance dictate their total trade exposure:
              </p>
              <div className="rounded-lg p-4 font-mono text-xs my-4 space-y-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--accent)" }}>
                <div>1. Risk Capital ($) = Account Balance × Risk Tolerance % (e.g. 1%)</div>
                <div>2. Price Risk % = | Entry Price − Stop Loss Price | ÷ Entry Price</div>
                <div>3. Position Size ($) = Risk Capital ($) ÷ Price Risk %</div>
              </div>
              <p style={{ color: "var(--muted)" }}>
                Following this rule guarantees that whether your stop loss is 2% away or 15% away, hitting the invalidation level costs you exactly the pre-planned 1% of your total account.
              </p>
            </section>
          </div>

          {/* Footer Backlink */}
          <footer className="mt-12 pt-6 border-t flex items-center justify-between" style={{ borderColor: "var(--card-border)" }}>
            <Link href="/guides" className="text-xs font-semibold hover:underline" style={{ color: "var(--accent)" }}>
              ← Back to All Guides
            </Link>
            <Link href="/tools/crypto-position-size-calculator" className="text-xs font-semibold hover:underline" style={{ color: "var(--accent)" }}>
              Calculate Your Trade Sizing →
            </Link>
          </footer>
        </article>
      </div>
    </>
  );
}
