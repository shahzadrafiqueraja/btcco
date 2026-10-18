import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cryptocurrency Capital Gains Tax Guide (2026): Rates & Strategies | BTCCO",
  description:
    "A comprehensive legal and financial breakdown of cryptocurrency capital gains tax. Understand short-term vs long-term tax brackets, FIFO vs HIFO accounting methods, taxable crypto-to-crypto swaps, and loss harvesting.",
  alternates: {
    canonical: "https://btcco.online/guides/crypto-capital-gains-tax-guide",
  },
  openGraph: {
    title: "Cryptocurrency Capital Gains Tax Guide | BTCCO",
    description: "Master crypto tax liabilities, cost basis methods, and tax-loss harvesting rules.",
    url: "https://btcco.online/guides/crypto-capital-gains-tax-guide",
    siteName: "BTCCO",
    type: "article",
  },
};

export default function CryptoTaxGuidePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Cryptocurrency Capital Gains Tax Explained: Short-Term vs Long-Term",
    description: "In-depth guide to understanding cryptocurrency taxation, calculations, and tax-loss harvesting.",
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
            <span style={{ color: "var(--foreground)" }}>Crypto Tax Guide</span>
          </nav>

          {/* Header */}
          <header className="mb-10">
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest inline-block mb-3"
              style={{ background: "rgba(247,147,26,0.15)", color: "var(--accent)" }}
            >
              Taxation &amp; Regulatory Compliance
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 leading-tight" style={{ color: "var(--foreground)" }}>
              Cryptocurrency Capital Gains Tax Guide: Short-Term vs. Long-Term
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs" style={{ color: "var(--muted)" }}>
              <span>✍️ Written by <Link href="/about" className="font-semibold underline hover:text-[var(--accent)]">Jawad JD</Link></span>
              <span>•</span>
              <span>⏱️ 11 min read</span>
              <span>•</span>
              <span>📅 Certified &amp; Reviewed: October 2026</span>
            </div>
          </header>

          {/* Interactive Tool Banner */}
          <div className="rounded-xl p-5 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ background: "rgba(247,147,26,0.08)", border: "1px solid rgba(247,147,26,0.3)" }}>
            <div>
              <div className="font-bold text-sm mb-1" style={{ color: "var(--accent)" }}>🧾 Estimate your tax liability instantly</div>
              <p className="text-xs" style={{ color: "var(--muted)" }}>Calculate net short-term and long-term crypto capital gains across any tax bracket.</p>
            </div>
            <Link
              href="/tools/crypto-tax-estimator"
              className="px-4 py-2 rounded-lg text-xs font-bold shrink-0 transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)", color: "#000" }}
            >
              Open Tax Estimator →
            </Link>
          </div>

          {/* Body */}
          <div className="space-y-8 text-sm leading-relaxed" style={{ color: "var(--foreground)" }}>
            <section className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>1. How Major Tax Authorities Classify Cryptocurrency</h2>
              <p className="mb-3" style={{ color: "var(--muted)" }}>
                Tax authorities worldwide — including the US Internal Revenue Service (IRS Notice 2014-21), HM Revenue &amp; Customs (HMRC) in the UK, and the Australian Taxation Office (ATO) — treat cryptocurrency as <strong>property</strong> rather than foreign currency.
              </p>
              <p style={{ color: "var(--muted)" }}>
                This classification is pivotal: every time you dispose of a cryptocurrency, you trigger a taxable disposal event. Disposal is not restricted to selling crypto for fiat dollars or euros; it includes trading Bitcoin for Ethereum, swapping on a DEX, spending crypto on merchant goods, or converting altcoins to stablecoins.
              </p>
            </section>

            <section className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>2. Taxable vs. Non-Taxable Cryptocurrency Events</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
                <div className="p-4 rounded-xl border" style={{ background: "var(--background)", borderColor: "rgba(248,81,73,0.3)" }}>
                  <h3 className="font-bold text-xs uppercase tracking-wider mb-2" style={{ color: "var(--danger)" }}>⚠️ Taxable Events (Report Required)</h3>
                  <ul className="list-disc pl-4 space-y-1.5 text-xs" style={{ color: "var(--muted)" }}>
                    <li>Selling cryptocurrency for fiat (USD, EUR, GBP)</li>
                    <li>Crypto-to-crypto trades (e.g., BTC to ETH)</li>
                    <li>Spending crypto to purchase goods or services</li>
                    <li>Receiving crypto as mining or staking income</li>
                    <li>Receiving compensation in cryptocurrency</li>
                  </ul>
                </div>
                <div className="p-4 rounded-xl border" style={{ background: "var(--background)", borderColor: "rgba(63,185,80,0.3)" }}>
                  <h3 className="font-bold text-xs uppercase tracking-wider mb-2" style={{ color: "var(--success)" }}>✅ Non-Taxable Events (No Tax Due)</h3>
                  <ul className="list-disc pl-4 space-y-1.5 text-xs" style={{ color: "var(--muted)" }}>
                    <li>Purchasing crypto with fiat currency and holding</li>
                    <li>Transferring crypto between your own wallets</li>
                    <li>Gifting crypto under the annual statutory gift limit</li>
                    <li>Donating crypto directly to a registered 501(c)(3) charity</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>3. Short-Term vs. Long-Term Capital Gains</h2>
              <p className="mb-3" style={{ color: "var(--muted)" }}>
                In most jurisdictions, the duration of your holding period dictates the tax rate applied to your net realized gains:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-xs" style={{ color: "var(--muted)" }}>
                <li><strong>Short-Term Capital Gains (&le; 365 Days):</strong> Assets held for 12 months or less are taxed at standard ordinary income tax brackets (ranging up to 37% federally in the US, plus state taxes).</li>
                <li><strong>Long-Term Capital Gains (&gt; 365 Days):</strong> Assets held for more than 365 days qualify for preferential statutory tax rates (typically 0%, 15%, or 20% depending on gross taxable income). Holding crypto for even one day past the 1-year mark can cut your total tax liability in half.</li>
              </ul>
            </section>

            <section className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>4. Cost Basis Accounting Methods: FIFO vs. HIFO</h2>
              <p className="mb-3" style={{ color: "var(--muted)" }}>
                When you sell partial holdings from multiple purchase tranches, your cost basis determines your taxable gain:
              </p>
              <div className="rounded-lg p-3 font-mono text-xs my-3" style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--accent)" }}>
                Capital Gain/Loss = Net Sales Proceeds − (Cost Basis + Acquisition Fees)
              </div>
              <ul className="list-disc pl-5 space-y-2 text-xs" style={{ color: "var(--muted)" }}>
                <li><strong>FIFO (First-In, First-Out):</strong> The oldest acquired coins are deemed sold first. During multi-year bull markets, this often yields the highest realized capital gains.</li>
                <li><strong>HIFO (Highest-In, First-Out):</strong> The most expensive units acquired are matched against your sale, minimizing current-year taxable profit or maximizing deductible losses.</li>
              </ul>
            </section>
          </div>

          {/* Footer Backlink */}
          <footer className="mt-12 pt-6 border-t flex items-center justify-between" style={{ borderColor: "var(--card-border)" }}>
            <Link href="/guides" className="text-xs font-semibold hover:underline" style={{ color: "var(--accent)" }}>
              ← Back to All Guides
            </Link>
            <Link href="/tools/crypto-tax-estimator" className="text-xs font-semibold hover:underline" style={{ color: "var(--accent)" }}>
              Calculate Your Tax Estimates →
            </Link>
          </footer>
        </article>
      </div>
    </>
  );
}
