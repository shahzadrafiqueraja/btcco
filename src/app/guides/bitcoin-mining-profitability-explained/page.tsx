import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Bitcoin Mining Profitability in 2026: Hashrate, Power Costs & Yield | BTCCO",
  description:
    "An engineer's breakdown of ASIC Bitcoin mining profitability. Learn how terahash per second (TH/s), energy efficiency (J/TH), electricity tariffs, and network difficulty adjustments determine your net ROI.",
  alternates: {
    canonical: "https://btcco.online/guides/bitcoin-mining-profitability-explained",
  },
  openGraph: {
    title: "Bitcoin Mining Profitability Guide | BTCCO",
    description: "Learn the mathematics behind ASIC mining profitability, hashrate, and power tariffs.",
    url: "https://btcco.online/guides/bitcoin-mining-profitability-explained",
    siteName: "BTCCO",
    type: "article",
  },
};

export default function MiningGuidePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Bitcoin Mining Profitability in 2026: Hashrate, Energy Efficiency & Operational Breakeven",
    description: "In-depth engineering analysis of proof-of-work mining economics and hardware efficiency.",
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
            <span style={{ color: "var(--foreground)" }}>Mining Profitability Guide</span>
          </nav>

          {/* Header */}
          <header className="mb-10">
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest inline-block mb-3"
              style={{ background: "rgba(247,147,26,0.15)", color: "var(--accent)" }}
            >
              Mining Engineering &amp; Hardware
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 leading-tight" style={{ color: "var(--foreground)" }}>
              Bitcoin Mining Profitability in 2026: Hashrate, Energy Efficiency &amp; Operational Breakeven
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
              <div className="font-bold text-sm mb-1" style={{ color: "var(--accent)" }}>⛏️ Calculate ASIC mining profit live</div>
              <p className="text-xs" style={{ color: "var(--muted)" }}>Input your hashrate, wattage, and power tariff ($/kWh) to estimate daily and monthly BTC yield.</p>
            </div>
            <Link
              href="/tools/mining-profitability-calculator"
              className="px-4 py-2 rounded-lg text-xs font-bold shrink-0 transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)", color: "#000" }}
            >
              Open Mining Calculator →
            </Link>
          </div>

          {/* Body */}
          <div className="space-y-8 text-sm leading-relaxed" style={{ color: "var(--foreground)" }}>
            <section className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>1. The Fundamental Bitcoin Mining Yield Formula</h2>
              <p className="mb-3" style={{ color: "var(--muted)" }}>
                Bitcoin mining is a probabilistic competition where specialized application-specific integrated circuits (ASICs) compute billions of SHA-256 hashes per second.
              </p>
              <div className="rounded-lg p-4 font-mono text-xs my-3 space-y-1" style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--accent)" }}>
                <div>Expected Daily BTC Yield = (Hashrate_user ÷ Hashrate_network) × Block_Reward_Daily</div>
                <div>Where Block_Reward_Daily = 144 blocks/day × 3.125 BTC = 450 BTC/day</div>
              </div>
              <p style={{ color: "var(--muted)" }}>
                Because network hashrate continually adjusts upwards as newer, denser 3nm and 2nm ASICs enter datacenters, your relative share of the total global hash pie naturally dilutes over time unless you periodically upgrade rigs.
              </p>
            </section>

            <section className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>2. Hardware Efficiency: Joules per Terahash (J/TH)</h2>
              <p className="mb-3" style={{ color: "var(--muted)" }}>
                In 2026, raw hashrate alone does not guarantee profitability. The decisive metric is electrical efficiency, measured in Joules per Terahash (J/TH):
              </p>
              <ul className="list-disc pl-5 space-y-2 text-xs" style={{ color: "var(--muted)" }}>
                <li><strong>Next-Gen ASICs (&le; 17.5 J/TH):</strong> Bitmain Antminer S21 series and MicroBT Whatsminer M60S operate comfortably in green zones even at $0.06/kWh power tariffs.</li>
                <li><strong>Legacy Hardware (&gt; 30 J/TH):</strong> Older units (Antminer S19 Pro) become loss-making during downward price corrections unless supplied by near-zero marginal cost stranded hydro or flared gas power.</li>
              </ul>
            </section>

            <section className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>3. Calculating Daily Electrical Operational Cost</h2>
              <div className="rounded-lg p-4 font-mono text-xs my-3 space-y-1" style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--accent)" }}>
                <div>Daily Power Cost ($) = (Wattage ÷ 1,000) × 24 hours × Electricity Rate ($/kWh)</div>
                <div>Daily Net Profit ($) = (Daily BTC Mined × Spot Price) − Daily Power Cost − Pool Fees</div>
              </div>
            </section>
          </div>

          {/* Footer Backlink */}
          <footer className="mt-12 pt-6 border-t flex items-center justify-between" style={{ borderColor: "var(--card-border)" }}>
            <Link href="/guides" className="text-xs font-semibold hover:underline" style={{ color: "var(--accent)" }}>
              ← Back to All Guides
            </Link>
            <Link href="/tools/mining-profitability-calculator" className="text-xs font-semibold hover:underline" style={{ color: "var(--accent)" }}>
              Simulate Your Mining Hardware →
            </Link>
          </footer>
        </article>
      </div>
    </>
  );
}
