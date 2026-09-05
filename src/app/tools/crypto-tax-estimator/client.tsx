"use client";

import { useState, useCallback, useEffect } from "react";

// Tax rates by country
const TAX_PROFILES = [
  { country: "United States", shortRate: 37, longRate: 20 },
  { country: "United Kingdom", shortRate: 20, longRate: 20 },
  { country: "Germany", shortRate: 25, longRate: 0 },
  { country: "Australia", shortRate: 45, longRate: 22.5 },
  { country: "Canada", shortRate: 33, longRate: 16.5 },
  { country: "India", shortRate: 30, longRate: 30 },
  { country: "Pakistan", shortRate: 15, longRate: 15 },
  { country: "UAE", shortRate: 0, longRate: 0 },
  { country: "Custom", shortRate: 30, longRate: 15 },
];

export default function CryptoTaxEstimatorPage() {
  const [buyPrice, setBuyPrice] = useState("30000");
  const [sellPrice, setSellPrice] = useState("65000");
  const [amount, setAmount] = useState("0.5");
  const [holdingPeriod, setHoldingPeriod] = useState<"short" | "long">("long");
  const [selectedProfile, setSelectedProfile] = useState(0);
  const [customShort, setCustomShort] = useState("30");
  const [customLong, setCustomLong] = useState("15");
  const [btcPrice, setBtcPrice] = useState<number | null>(null);

  const fetchPrice = useCallback(async () => {
    try {
      const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd");
      const json = await res.json();
      setBtcPrice(json.bitcoin.usd);
    } catch { /* fallback */ }
  }, []);

  useEffect(() => { fetchPrice(); }, [fetchPrice]);

  const profile = TAX_PROFILES[selectedProfile];
  const taxRate = holdingPeriod === "short"
    ? (selectedProfile === TAX_PROFILES.length - 1 ? parseFloat(customShort) : profile.shortRate)
    : (selectedProfile === TAX_PROFILES.length - 1 ? parseFloat(customLong) : profile.longRate);

  const buy = parseFloat(buyPrice) || 0;
  const sell = parseFloat(sellPrice) || 0;
  const btc = parseFloat(amount) || 0;
  const costBasis = buy * btc;
  const proceeds = sell * btc;
  const capitalGain = proceeds - costBasis;
  const taxLiability = capitalGain > 0 ? capitalGain * (taxRate / 100) : 0;
  const netProfit = capitalGain - taxLiability;
  const isGain = capitalGain >= 0;

  const fmt = (n: number) => `$${Math.abs(n).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🧾 Crypto Tax Estimator</h1>
        <p className="mb-2" style={{ color: "var(--muted)" }}>
          Estimate your cryptocurrency capital gains tax — completely free. Tools like Koinly charge $199/year for this. We don&apos;t.
        </p>
        {btcPrice && (
          <div className="mb-4 flex items-center gap-2 text-sm">
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--success)" }} />
            <span style={{ color: "var(--muted)" }}>Live BTC: <strong style={{ color: "var(--foreground)" }}>${btcPrice.toLocaleString()}</strong></span>
            <button onClick={() => setSellPrice(String(btcPrice))} className="text-xs underline ml-1" style={{ color: "var(--accent)" }}>Use as sell price</button>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Transaction Details</h2>
            <div className="space-y-4">
              {[
                { label: "Buy Price (per BTC)", value: buyPrice, set: setBuyPrice },
                { label: "Sell Price (per BTC)", value: sellPrice, set: setSellPrice },
                { label: "Amount (BTC)", value: amount, set: setAmount },
              ].map(({ label, value, set }) => (
                <div key={label}>
                  <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>{label}</label>
                  <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                    <input type="number" value={value} onChange={(e) => set(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} step="any" />
                  </div>
                </div>
              ))}

              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Holding Period</label>
                <div className="flex gap-2">
                  {(["short", "long"] as const).map((p) => (
                    <button key={p} onClick={() => setHoldingPeriod(p)} className="flex-1 py-2 rounded-lg text-sm font-medium transition-all capitalize" style={{ background: holdingPeriod === p ? "var(--accent)" : "var(--card)", color: holdingPeriod === p ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                      {p}-term {p === "short" ? "(<1yr)" : "(>1yr)"}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Country / Tax Rate</label>
                <select
                  value={selectedProfile}
                  onChange={(e) => setSelectedProfile(parseInt(e.target.value))}
                  className="w-full rounded-lg px-3 py-2 text-sm outline-none"
                  style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--foreground)" }}
                >
                  {TAX_PROFILES.map((t, i) => (
                    <option key={i} value={i} style={{ background: "#161b22" }}>
                      {t.country} — {holdingPeriod === "short" ? t.shortRate : t.longRate}% {holdingPeriod}-term
                    </option>
                  ))}
                </select>
                {selectedProfile === TAX_PROFILES.length - 1 && (
                  <div className="flex gap-2 mt-2">
                    <div className="flex-1">
                      <label className="text-xs" style={{ color: "var(--muted)" }}>Short-term %</label>
                      <input type="number" value={customShort} onChange={(e) => setCustomShort(e.target.value)} className="w-full rounded px-2 py-1 font-mono text-sm outline-none" style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--foreground)" }} />
                    </div>
                    <div className="flex-1">
                      <label className="text-xs" style={{ color: "var(--muted)" }}>Long-term %</label>
                      <input type="number" value={customLong} onChange={(e) => setCustomLong(e.target.value)} className="w-full rounded px-2 py-1 font-mono text-sm outline-none" style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--foreground)" }} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Tax Estimate</h2>
            <div className="space-y-3 mb-4">
              {[
                { label: "Cost Basis (Buy)", value: fmt(costBasis) },
                { label: "Proceeds (Sell)", value: fmt(proceeds) },
                { label: `Capital ${isGain ? "Gain" : "Loss"}`, value: fmt(capitalGain), highlight: true, isGain },
                { label: `Tax Rate (${holdingPeriod}-term)`, value: `${taxRate}%` },
                { label: "Estimated Tax", value: fmt(taxLiability), isRed: true },
                { label: "Net Profit After Tax", value: fmt(netProfit) },
              ].map(({ label, value, highlight, isGain: g, isRed }) => (
                <div key={label} className="flex justify-between py-2 border-b" style={{ borderColor: "var(--card-border)" }}>
                  <span className="text-sm" style={{ color: "var(--muted)" }}>{label}</span>
                  <span className="font-mono font-medium" style={{ color: isRed ? "var(--danger)" : highlight ? (g ? "var(--success)" : "var(--danger)") : "var(--foreground)" }}>
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-xl p-4 text-center" style={{ background: "rgba(247,147,26,0.08)", border: "1px solid rgba(247,147,26,0.3)" }}>
              <div className="text-xs mb-1" style={{ color: "var(--muted)" }}>You Keep (After Tax)</div>
              <div className="text-3xl font-bold font-mono" style={{ color: "var(--accent)" }}>{fmt(netProfit)}</div>
            </div>

            <p className="text-xs mt-3" style={{ color: "var(--muted)" }}>
              ⚠️ This is an estimate only. Consult a certified tax professional for your actual tax obligations.
            </p>
          </div>
        </div>

        {/* Country comparison table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Crypto Tax Rates by Country</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Country</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Short-term</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Long-term</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Your Tax</th>
                </tr>
              </thead>
              <tbody>
                {TAX_PROFILES.filter(t => t.country !== "Custom").map((t, i) => {
                  const rate = holdingPeriod === "short" ? t.shortRate : t.longRate;
                  const taxAmt = capitalGain > 0 ? capitalGain * (rate / 100) : 0;
                  return (
                    <tr key={i} style={{ background: i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                      <td className="px-4 py-2" style={{ color: "var(--foreground)" }}>{t.country}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--muted)" }}>{t.shortRate}%</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--muted)" }}>{t.longRate}%</td>
                      <td className="px-4 py-2 text-right font-mono font-semibold" style={{ color: rate === 0 ? "var(--success)" : "var(--danger)" }}>
                        {rate === 0 ? "Tax Free!" : `-${fmt(taxAmt)}`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Crypto Tax Calculator 2026 — Estimate Your Bitcoin Capital Gains Tax</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>Tax season hits crypto investors twice as hard — once when they calculate what they owe, and again when they realize how much the rules differ from what they assumed. The most common misconception I hear: &quot;I didn&apos;t cash out to dollars, so it&apos;s not taxable.&quot; Wrong. In most countries, trading BTC to ETH is a taxable event. Spending Bitcoin on a product is a taxable event. Even some staking rewards are taxable at receipt. If you have been active in crypto for more than a year without tracking these events, this calculator is your starting point for understanding the scope of what you might owe.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>How Crypto Is Taxed — The Basics</h3>
            <p>In the United States, United Kingdom, Australia, Canada, and most of the EU, cryptocurrency is classified as property — not currency. That means every disposal of crypto triggers a taxable event. A disposal is any transaction where you give up control of crypto in exchange for something else: fiat money, another crypto, a product, a service. The taxable gain or loss is always calculated the same way: Sale Price minus Cost Basis equals Capital Gain or Loss. What varies by country and holding period is the rate at which that gain is taxed.</p>

            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              <div style={{ color: "var(--accent)" }}>Crypto Tax Calculation</div>
              <div className="mt-1" style={{ color: "var(--foreground)" }}>Capital Gain = Sale Price − Cost Basis</div>
              <div style={{ color: "var(--foreground)" }}>Tax Owed = Capital Gain × Applicable Tax Rate</div>
              <div style={{ color: "var(--foreground)" }}>Net Profit = Capital Gain − Tax Owed</div>
              <div className="mt-1" style={{ color: "var(--muted)" }}>Example: Bought 0.5 BTC at $30,000 ($15,000 total), sold at $94,000 ($47,000) = $32,000 gain</div>
              <div style={{ color: "var(--muted)" }}>At 20% long-term rate: $6,400 tax owed, $25,600 kept</div>
            </div>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>US Crypto Tax Rates in 2026</h3>
            <p>For US taxpayers, the holding period is the single most important variable in your crypto tax bill. Short-term capital gains — from assets held for less than 12 months — are taxed at ordinary income tax rates, which range from 10% at the lowest bracket to 37% at the top. Long-term capital gains — from assets held for more than 12 months — are taxed at preferential rates of 0%, 15%, or 20% depending on your total taxable income. High earners (single filers above $200K, joint filers above $250K) also owe an additional 3.8% Net Investment Income Tax on top of the capital gains rate. Staking rewards and mining income are taxed as ordinary income at the time you receive them — not when you eventually sell the coins.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>International Crypto Tax Comparison</h3>
            <p>Tax treatment varies dramatically by country and this is genuinely important for anyone with geographic flexibility. Germany remains one of the most crypto-favorable jurisdictions among developed economies: hold your Bitcoin for more than one year and you pay zero capital gains tax — no matter how large the gain. The UK taxes crypto at 10% for basic rate taxpayers and 20% for higher rate taxpayers. Australia gives a 50% CGT discount if you hold for 12 months or more, effectively halving your taxable gain. At the extreme end, both the UAE and El Salvador currently impose no personal tax on crypto gains whatsoever, which is why both have become popular relocation destinations for wealthy crypto holders. Portugal changed its previously tax-free rules in 2023 — gains from crypto held under one year are now taxable.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>Legal Strategies to Reduce Your Crypto Tax Bill</h3>
            <p>The most impactful single action most crypto holders can take is simply holding for more than 12 months before selling. In the US, this can cut your tax rate from as high as 37% to as low as 0-20%. The second major strategy is tax-loss harvesting — selling positions that are currently at a loss to realize those losses, which then offset gains elsewhere. Critically, unlike stocks, crypto in the US currently has no wash-sale rule as of 2026, meaning you can sell BTC at a loss and immediately buy it back without the loss being disallowed. Using the HIFO cost basis method (selling your highest-cost lots first) reduces taxable gains when you have purchased BTC at multiple price levels. For larger holdings, donating appreciated crypto directly to a qualified charity allows you to deduct the full fair market value without triggering capital gains at all — a powerful strategy for long-term holders with significant unrealized gains.</p>
            <p><strong style={{ color: "var(--foreground)" }}>Limitation:</strong> This calculator provides estimates only. Tax law is complex, jurisdiction-specific, and subject to change. Always consult a qualified crypto tax professional before filing.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "Do I have to pay taxes on Bitcoin?", a: "In most countries, yes. The US, UK, Australia, Canada, and most EU countries treat Bitcoin as a capital asset. Selling, trading, or spending crypto triggers a taxable event. The gain or loss = Sale Price − Cost Basis. Not reporting crypto taxes can result in IRS penalties of 20-25% of unpaid taxes plus interest. Exchanges now report to tax authorities in most jurisdictions, so unreported crypto gains are increasingly detectable." },
              { q: "What is the crypto tax rate in the US?", a: "US crypto tax rates in 2026: Short-term capital gains (held under 1 year) are taxed at ordinary income rates (10-37% depending on your total income). Long-term capital gains (held over 1 year) are taxed at 0%, 15%, or 20% depending on income level. High earners may also owe 3.8% Net Investment Income Tax. Staking and mining income is taxed as ordinary income at the time of receipt, not when you eventually sell." },
              { q: "How do I reduce my crypto tax bill?", a: "Legal crypto tax reduction strategies: (1) Hold for over 1 year to qualify for long-term capital gains rates — this alone can halve your tax bill. (2) Tax-loss harvesting: sell losing positions to offset gains (unlike stocks, crypto has no wash-sale rule in the US as of 2026). (3) Use HIFO cost basis method to minimize taxable gains. (4) Donate appreciated crypto directly to charity — you deduct the full market value and avoid capital gains entirely. (5) Consider a Bitcoin IRA for tax-advantaged growth." },
              { q: "What crypto transactions are taxable?", a: "Taxable crypto events: selling crypto for fiat currency, trading one crypto for another (e.g., BTC to ETH is a taxable event), paying for goods or services with crypto, receiving staking rewards or mining income (taxed as ordinary income), receiving crypto as payment for work. NOT taxable: buying crypto with fiat, transferring between your own wallets, holding without selling. The key trigger is disposal — any time crypto leaves your control in exchange for something else." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Informational and educational purposes only. Not financial or tax advice. Tax laws vary by country. Cryptocurrency investing involves risk of loss. Consult a qualified tax professional.</p>
      </div>
    </div>
  );
}
