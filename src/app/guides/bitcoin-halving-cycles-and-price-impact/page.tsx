import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Bitcoin Halving Cycles: Supply Shocks, Economics & Price Models | BTCCO",
  description:
    "An authoritative examination of the Bitcoin 4-year halving cycle. Discover the mathematics of programmatic issuance reduction (from 50 to 3.125 BTC), miner capitulation, and long-term valuation models.",
  alternates: {
    canonical: "https://btcco.online/guides/bitcoin-halving-cycles-and-price-impact",
  },
  openGraph: {
    title: "Bitcoin Halving Cycles: Economics & Valuation | BTCCO",
    description: "Detailed analysis of Bitcoin halving supply schedules and price dynamics.",
    url: "https://btcco.online/guides/bitcoin-halving-cycles-and-price-impact",
    siteName: "BTCCO",
    type: "article",
  },
};

export default function HalvingGuidePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Bitcoin Halving Cycles: Historical Supply Dynamics, Miner Economics & Stock-to-Flow",
    description: "In-depth guide exploring the 4-year Bitcoin halving cycle and macroeconomic effects.",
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
            <span style={{ color: "var(--foreground)" }}>Halving Cycles Guide</span>
          </nav>

          {/* Header */}
          <header className="mb-10">
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest inline-block mb-3"
              style={{ background: "rgba(247,147,26,0.15)", color: "var(--accent)" }}
            >
              Macroeconomic Fundamentals
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 leading-tight" style={{ color: "var(--foreground)" }}>
              Bitcoin Halving Cycles: Historical Supply Dynamics, Miner Economics &amp; Valuation
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs" style={{ color: "var(--muted)" }}>
              <span>✍️ Written by <Link href="/about" className="font-semibold underline hover:text-[var(--accent)]">Jawad JD</Link></span>
              <span>•</span>
              <span>⏱️ 12 min read</span>
              <span>•</span>
              <span>📅 Certified &amp; Reviewed: October 2026</span>
            </div>
          </header>

          {/* Tool Link Banner */}
          <div className="rounded-xl p-5 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ background: "rgba(247,147,26,0.08)", border: "1px solid rgba(247,147,26,0.3)" }}>
            <div>
              <div className="font-bold text-sm mb-1" style={{ color: "var(--accent)" }}>📈 Model post-halving target prices</div>
              <p className="text-xs" style={{ color: "var(--muted)" }}>Explore potential cycle peaks using historical multiple regression and stock-to-flow ratios.</p>
            </div>
            <Link
              href="/tools/bitcoin-halving-price-calculator"
              className="px-4 py-2 rounded-lg text-xs font-bold shrink-0 transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)", color: "#000" }}
            >
              Open Halving Price Calculator →
            </Link>
          </div>

          {/* Body */}
          <div className="space-y-8 text-sm leading-relaxed" style={{ color: "var(--foreground)" }}>
            <section className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>1. The Satoshi Nakamoto Issuance Algorithm</h2>
              <p className="mb-3" style={{ color: "var(--muted)" }}>
                Unlike sovereign fiat currencies governed by discretionary central bank interest rate boards, Bitcoin operates on an immutable, deterministic monetary policy hardcoded into its core consensus protocol.
              </p>
              <p style={{ color: "var(--muted)" }}>
                Every 210,000 blocks (roughly every 4 calendar years based on the 10-minute average target block interval), the miner subsidy rewarded for discovering a valid proof-of-work block is cut by exactly 50%. This creates a disinflationary supply curve asymptotically capping the total coin supply at 20,999,999.9769 satoshis.
              </p>
            </section>

            <section className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>2. Chronology of Bitcoin Halvings</h2>
              <div className="overflow-x-auto my-3">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b" style={{ borderColor: "var(--card-border)" }}>
                      <th className="py-2 pr-4 font-bold" style={{ color: "var(--foreground)" }}>Event</th>
                      <th className="py-2 pr-4 font-bold" style={{ color: "var(--foreground)" }}>Block Height</th>
                      <th className="py-2 pr-4 font-bold" style={{ color: "var(--foreground)" }}>Reward</th>
                      <th className="py-2 font-bold" style={{ color: "var(--foreground)" }}>Daily New Supply</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: "var(--card-border)" }}>
                    <tr>
                      <td className="py-2 pr-4 font-semibold" style={{ color: "var(--muted)" }}>Genesis</td>
                      <td className="py-2 pr-4" style={{ color: "var(--muted)" }}>0</td>
                      <td className="py-2 pr-4" style={{ color: "var(--accent)" }}>50.0 BTC</td>
                      <td className="py-2" style={{ color: "var(--muted)" }}>7,200 BTC / day</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-semibold" style={{ color: "var(--muted)" }}>1st Halving (2012)</td>
                      <td className="py-2 pr-4" style={{ color: "var(--muted)" }}>210,000</td>
                      <td className="py-2 pr-4" style={{ color: "var(--accent)" }}>25.0 BTC</td>
                      <td className="py-2" style={{ color: "var(--muted)" }}>3,600 BTC / day</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-semibold" style={{ color: "var(--muted)" }}>2nd Halving (2016)</td>
                      <td className="py-2 pr-4" style={{ color: "var(--muted)" }}>420,000</td>
                      <td className="py-2 pr-4" style={{ color: "var(--accent)" }}>12.5 BTC</td>
                      <td className="py-2" style={{ color: "var(--muted)" }}>1,800 BTC / day</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-semibold" style={{ color: "var(--muted)" }}>3rd Halving (2020)</td>
                      <td className="py-2 pr-4" style={{ color: "var(--muted)" }}>630,000</td>
                      <td className="py-2 pr-4" style={{ color: "var(--accent)" }}>6.25 BTC</td>
                      <td className="py-2" style={{ color: "var(--muted)" }}>900 BTC / day</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-semibold" style={{ color: "var(--muted)" }}>4th Halving (2024)</td>
                      <td className="py-2 pr-4" style={{ color: "var(--muted)" }}>840,000</td>
                      <td className="py-2 pr-4" style={{ color: "var(--accent)" }}>3.125 BTC</td>
                      <td className="py-2" style={{ color: "var(--muted)" }}>450 BTC / day</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>3. The Miner Capitulation Mechanism</h2>
              <p className="mb-3" style={{ color: "var(--muted)" }}>
                Immediately following a halving, miners&apos; primary revenue stream is cut in half overnight while baseline operating expenses (megawatt-hour electricity contracts, hosting, and hardware debt) remain fixed.
              </p>
              <p style={{ color: "var(--muted)" }}>
                This initiates a period of &quot;miner capitulation&quot; where inefficient older ASICs are unplugged, leading to temporary hash rate drops and difficulty downward adjustments until network profitability stabilizes. Historically, the supply contraction takes 6 to 18 months to fully manifest in market pricing.
              </p>
            </section>
          </div>

          {/* Footer Backlink */}
          <footer className="mt-12 pt-6 border-t flex items-center justify-between" style={{ borderColor: "var(--card-border)" }}>
            <Link href="/guides" className="text-xs font-semibold hover:underline" style={{ color: "var(--accent)" }}>
              ← Back to All Guides
            </Link>
            <Link href="/tools/bitcoin-halving-price-calculator" className="text-xs font-semibold hover:underline" style={{ color: "var(--accent)" }}>
              Calculate Post-Halving Targets →
            </Link>
          </footer>
        </article>
      </div>
    </>
  );
}
