import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Financial Disclaimer & Risk Disclosure | BTCCO",
  description:
    "Official financial disclaimer and risk disclosure for BTCCO. Understand the risks associated with cryptocurrency trading, calculation limitations, and non-advisory status.",
  alternates: {
    canonical: "https://btcco.online/disclaimer",
  },
  openGraph: {
    title: "Financial Disclaimer & Risk Disclosure | BTCCO",
    description: "BTCCO cryptocurrency tools disclaimer: educational calculations only, not financial, investment, or tax advice.",
    url: "https://btcco.online/disclaimer",
    siteName: "BTCCO",
    type: "website",
  },
};

export default function DisclaimerPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Financial Disclaimer & Risk Disclosure | BTCCO",
    "url": "https://btcco.online/disclaimer",
    "description": "Risk disclosure and financial disclaimer statement for BTCCO tools.",
    "publisher": {
      "@type": "Organization",
      "name": "BTCCO",
      "url": "https://btcco.online",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="min-h-screen py-12 px-4" style={{ background: "var(--background)" }}>
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-6 flex items-center gap-2 text-xs" style={{ color: "var(--muted)" }}>
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <span style={{ color: "var(--foreground)" }}>Financial Disclaimer</span>
          </nav>

          {/* Header */}
          <div className="mb-10">
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest inline-block mb-3"
              style={{ background: "rgba(248,81,73,0.15)", color: "var(--danger)" }}
            >
              Regulatory &amp; YMYL Compliance
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3" style={{ color: "var(--foreground)" }}>
              Financial Disclaimer &amp; Risk Disclosure
            </h1>
            <p className="text-sm" style={{ color: "var(--muted)" }}>
              Effective Date: September 2026 • Last Reviewed: Today
            </p>
          </div>

          {/* High-visibility Warning Box */}
          <div
            className="rounded-2xl p-6 mb-8 border-l-4"
            style={{
              background: "rgba(247,147,26,0.08)",
              borderColor: "var(--accent)",
              border: "1px solid rgba(247,147,26,0.25)",
            }}
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <h3 className="font-bold text-base mb-1" style={{ color: "var(--foreground)" }}>
                  Important Risk Warning for Cryptocurrency Traders
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  Trading cryptocurrencies, spot digital assets, futures contracts, options, and leveraged derivatives carries a <strong style={{ color: "var(--foreground)" }}>very high level of market risk</strong> and may not be suitable for all investors. You may sustain a total loss of your initial investment capital. Never invest money that you cannot afford to lose.
                </p>
              </div>
            </div>
          </div>

          {/* Detailed Clauses */}
          <div className="space-y-6">
            {[
              {
                title: "1. Not Financial, Investment, or Trading Advice",
                content:
                  "None of the calculators, models, indicators, guides, tables, articles, or data feeds provided on BTCCO (btcco.online) constitute financial advice, investment advice, trading advice, tax advice, or legal advice. The content is published strictly for informational, mathematical, and educational purposes. Neither BTCCO nor its founder Jawad JD is a registered investment advisor, broker-dealer, financial analyst, or certified financial planner with the U.S. Securities and Exchange Commission (SEC), Financial Industry Regulatory Authority (FINRA), Financial Conduct Authority (FCA), or any equivalent global regulatory authority.",
              },
              {
                title: "2. Mathematical Modeling & Calculation Limits",
                content:
                  "All tools on BTCCO operate as client-side mathematical simulation models. Outputs (such as projected Bitcoin future value, DCA historical returns, liquidation thresholds, and staking rewards) are mathematical extrapolations based on user-entered variables and publicly available market feeds. Real market conditions involve variable slippage, exchange fees, dynamic network gas costs, funding rates, sudden liquidity contractions, and unforeseen black swan events that no automated algorithm or static calculation can anticipate.",
              },
              {
                title: "3. Accuracy of Third-Party Market Data",
                content:
                  "BTCCO sources live cryptocurrency price tickers, Fear & Greed Index values, and recommended Bitcoin mempool fee rates from independent third-party APIs (including CoinGecko, Alternative.me, Binance, and Mempool.space). While we engineer multi-tier failovers and caching mechanisms to maximize data fidelity, market quotes may occasionally experience latency, rounding anomalies, or temporary connection disruptions. Users must independently verify live execution prices directly on their respective exchange platforms prior to committing capital.",
              },
              {
                title: "4. No Tax or Legal Counsel",
                content:
                  "Cryptocurrency tax regulations (including capital gains, income tax on mining/staking, and reporting requirements) vary significantly across jurisdictions, state laws, and federal tax authorities (such as the IRS in the US, HMRC in the UK, ATO in Australia, and MiCA frameworks in Europe). The BTCCO Crypto Tax Estimator provides only a simplified baseline estimation and must not be used as a substitute for consulting with a qualified certified public accountant (CPA), chartered tax advisor, or legal attorney.",
              },
              {
                title: "5. Independent User Due Diligence",
                content:
                  "You are solely responsible for evaluating the merits and risks associated with the use of any information or calculators on BTCCO. Any trading or investment decisions you execute are made strictly at your own discretion and independent judgment. BTCCO and its creators expressly disclaim any liability for financial losses, missed opportunities, liquidated margin positions, or damages arising directly or indirectly from reliance upon any tools or content on this website.",
              },
            ].map((section) => (
              <div
                key={section.title}
                className="rounded-xl p-6"
                style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}
              >
                <h2 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
                  {section.title}
                </h2>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {section.content}
                </p>
              </div>
            ))}
          </div>

          {/* Contact Box */}
          <div className="mt-8 text-center text-xs" style={{ color: "var(--muted)" }}>
            Questions regarding our risk disclosures? Contact our compliance desk at{" "}
            <a href="mailto:privacy@btcco.online" className="underline" style={{ color: "var(--accent)" }}>
              privacy@btcco.online
            </a>
            .
          </div>
        </div>
      </div>
    </>
  );
}
