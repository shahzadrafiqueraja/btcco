"use client";

import { useState } from "react";

const BTC_YEAR_PRICES: { year: number; price: number }[] = [
  { year: 2011, price: 0.30 },
  { year: 2012, price: 5.27 },
  { year: 2013, price: 13.50 },
  { year: 2014, price: 732 },
  { year: 2015, price: 314 },
  { year: 2016, price: 434 },
  { year: 2017, price: 998 },
  { year: 2018, price: 13800 },
  { year: 2019, price: 3500 },
  { year: 2020, price: 7200 },
  { year: 2021, price: 29000 },
  { year: 2022, price: 46000 },
  { year: 2023, price: 16500 },
  { year: 2024, price: 42000 },
  { year: 2025, price: 94000 },
];

const ASSETS = [
  { name: "S&P 500", cagr: 10.5, icon: "📊" },
  { name: "Gold", cagr: 7.3, icon: "🥇" },
  { name: "Real Estate", cagr: 8.6, icon: "🏠" },
  { name: "US Bonds", cagr: 3.5, icon: "📄" },
  { name: "Inflation (USD)", cagr: 3.7, icon: "💸" },
];

function cagrFormula(startPrice: number, endPrice: number, years: number): number {
  if (years <= 0 || startPrice <= 0) return 0;
  return (Math.pow(endPrice / startPrice, 1 / years) - 1) * 100;
}

export default function CAGRCalculatorPage() {
  const [startYear, setStartYear] = useState(2017);
  const [endYear, setEndYear] = useState(2025);
  const [investment, setInvestment] = useState("1000");
  const [currentBTC] = useState(94000);

  const startData = BTC_YEAR_PRICES.find(p => p.year === startYear);
  const endData = BTC_YEAR_PRICES.find(p => p.year === endYear);

  const startPrice = startData?.price || 1;
  const endPrice = endData?.price || currentBTC;
  const numYears = Math.max(1, endYear - startYear);

  const btcCAGR = cagrFormula(startPrice, endPrice, numYears);
  const invest = parseFloat(investment) || 0;
  const btcValue = invest * Math.pow(1 + btcCAGR / 100, numYears);

  const allYears = BTC_YEAR_PRICES.map(p => p.year);

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>📊 Bitcoin CAGR Calculator</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Calculate Bitcoin&apos;s Compound Annual Growth Rate (CAGR) between any two years. Compare BTC performance against stocks, gold, and inflation.</p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Select Period</h2>
            <div className="space-y-4">
              {/* Start year */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>
                  Start Year — BTC price: <strong style={{ color: "var(--foreground)" }}>${startPrice < 1 ? startPrice.toFixed(4) : startPrice.toLocaleString()}</strong>
                </label>
                <div className="flex flex-wrap gap-2">
                  {allYears.filter(y => y < endYear).map(y => (
                    <button key={y} onClick={() => setStartYear(y)} className="px-3 py-1 rounded-lg text-sm" style={{ background: startYear === y ? "var(--accent)" : "var(--card)", color: startYear === y ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                      {y}
                    </button>
                  ))}
                </div>
              </div>

              {/* End year */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>
                  End Year — BTC price: <strong style={{ color: "var(--foreground)" }}>${endPrice < 1 ? endPrice.toFixed(4) : endPrice.toLocaleString()}</strong>
                </label>
                <div className="flex flex-wrap gap-2">
                  {allYears.filter(y => y > startYear).map(y => (
                    <button key={y} onClick={() => setEndYear(y)} className="px-3 py-1 rounded-lg text-sm" style={{ background: endYear === y ? "var(--accent)" : "var(--card)", color: endYear === y ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                      {y}
                    </button>
                  ))}
                </div>
              </div>

              {/* Investment */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Initial Investment (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={investment} onChange={e => setInvestment(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Result */}
          <div className="space-y-4">
            {/* CAGR */}
            <div className="rounded-xl p-6 text-center" style={{ background: "rgba(247,147,26,0.08)", border: "2px solid var(--accent)" }}>
              <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--muted)" }}>Bitcoin CAGR {startYear}–{endYear}</div>
              <div className="text-6xl font-bold font-mono" style={{ color: "var(--accent)" }}>{btcCAGR.toFixed(1)}%</div>
              <div className="text-sm mt-1" style={{ color: "var(--muted)" }}>per year, compounded annually</div>
              <div className="text-lg font-semibold mt-3" style={{ color: "var(--foreground)" }}>over {numYears} year{numYears > 1 ? "s" : ""}</div>
            </div>

            {/* Investment result */}
            <div className="rounded-xl p-5" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="space-y-2 text-sm">
                {[
                  { label: "Initial Investment", value: `$${invest.toLocaleString()}` },
                  { label: `BTC price in ${startYear}`, value: `$${startPrice < 1 ? startPrice.toFixed(4) : startPrice.toLocaleString()}` },
                  { label: `BTC price in ${endYear}`, value: `$${endPrice.toLocaleString()}` },
                  { label: "Final Value", value: `$${btcValue.toLocaleString("en-US", { maximumFractionDigits: 0 })}`, accent: true },
                  { label: "Total Gain", value: `+$${(btcValue - invest).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, green: true },
                  { label: "Total Return", value: `+${(((btcValue - invest) / invest) * 100).toLocaleString("en-US", { maximumFractionDigits: 0 })}%`, green: true },
                ].map(({ label, value, accent, green }) => (
                  <div key={label} className="flex justify-between py-1.5 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-semibold" style={{ color: accent ? "var(--accent)" : green ? "var(--success)" : "var(--foreground)" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Comparison table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>
              Bitcoin vs Other Assets — ${invest.toLocaleString()} over {numYears} year{numYears > 1 ? "s" : ""}
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Asset</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>CAGR</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Final Value</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>vs Bitcoin</th>
                </tr>
              </thead>
              <tbody>
                {/* Bitcoin row */}
                <tr style={{ background: "rgba(247,147,26,0.08)", borderBottom: "1px solid var(--card-border)" }}>
                  <td className="px-4 py-3 font-bold" style={{ color: "var(--accent)" }}>₿ Bitcoin</td>
                  <td className="px-4 py-3 text-right font-mono font-bold" style={{ color: "var(--accent)" }}>{btcCAGR.toFixed(1)}%</td>
                  <td className="px-4 py-3 text-right font-mono font-bold" style={{ color: "var(--accent)" }}>${btcValue.toLocaleString("en-US", { maximumFractionDigits: 0 })}</td>
                  <td className="px-4 py-3 text-right text-xs" style={{ color: "var(--muted)" }}>baseline</td>
                </tr>
                {ASSETS.map((asset, i) => {
                  const val = invest * Math.pow(1 + asset.cagr / 100, numYears);
                  const ratio = btcValue / val;
                  return (
                    <tr key={asset.name} style={{ background: i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                      <td className="px-4 py-2">{asset.icon} {asset.name}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--muted)" }}>{asset.cagr}%</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--foreground)" }}>${val.toLocaleString("en-US", { maximumFractionDigits: 0 })}</td>
                      <td className="px-4 py-2 text-right text-xs font-bold" style={{ color: "var(--danger)" }}>BTC = {ratio.toFixed(1)}x more</td>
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
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Bitcoin CAGR Calculator — Compound Annual Growth Rate vs Traditional Assets</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>CAGR strips away volatility to show you what Bitcoin has actually delivered on an annualized basis. The number is either impressive enough to silence skeptics or sobering enough to recalibrate expectations — usually both, depending on which time period you select. I use this calculator specifically to have honest conversations about Bitcoin returns: not cherry-picked single-year spikes, but smoothed compound rates that account for the full cycle including the brutal drawdowns.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>What CAGR Is and Why It Matters</h3>
            <p>CAGR stands for Compound Annual Growth Rate. It answers the question: &quot;If my investment grew at the same rate every year for this entire period, what would that annual rate be?&quot; It removes the distortion of volatile year-by-year returns — the +200% years and the -70% years all wash out into a single, comparable annualized figure. This makes CAGR the most honest way to compare Bitcoin against other asset classes like stocks, gold, or real estate, which also have their own volatile individual years but are usually described by their long-run averages.</p>

            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              <div style={{ color: "var(--accent)" }}>CAGR Formula</div>
              <div className="mt-1" style={{ color: "var(--foreground)" }}>CAGR = (End Price ÷ Start Price)^(1 ÷ Years) − 1</div>
              <div className="mt-1" style={{ color: "var(--muted)" }}>Example: Bitcoin 2020 → 2025 ($7,200 → $94,000, 5 years)</div>
              <div style={{ color: "var(--muted)" }}>CAGR = (94,000 ÷ 7,200)^(1 ÷ 5) − 1 = (13.06)^0.2 − 1 = 67.3%/year</div>
              <div style={{ color: "var(--muted)" }}>Meaning: $10,000 growing at 67.3%/year for 5 years → $93,700</div>
            </div>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>Bitcoin CAGR Across Different Time Frames</h3>
            <p>The CAGR depends entirely on your start and end points, which is why cherry-picking matters and why showing the full range is more informative than a single number. From 2010 to 2025 (15 years from near-zero), Bitcoin&apos;s CAGR exceeds 120% — extraordinary but largely irrelevant for most practical planning because that window required buying before most people knew Bitcoin existed. The 10-year CAGR from 2015 to 2025 is approximately 65% — still exceptional by any measure and achievable by anyone who discovered Bitcoin during that time. The 5-year CAGR from 2020 to 2025 is roughly 67%. Even from the 2022 bear market low of ~$16,500 to the 2025 price of ~$94,000 (3 years), the CAGR works out to approximately 79%. What this tells you: buying during extreme fear consistently produces better CAGR outcomes than buying near peaks.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>Bitcoin vs Traditional Assets — CAGR Comparison</h3>
            <p>The S&P 500 has returned approximately 10-11% per year on average over its 100-year history. Gold has averaged 7-8% per year since 1971 when Nixon ended the gold standard. US real estate appreciates at roughly 5-6% per year (appreciation only — rental income would add to this). US bonds have returned 2-5% per year, often negative in inflation-adjusted terms during periods of high inflation. Bitcoin&apos;s 10-year CAGR of ~65% is roughly 6 times the S&P 500&apos;s long-run average. The critical caveat: Bitcoin achieved this with volatility that most investors cannot realistically stomach — 70-90% drawdowns that lasted 1-2 years. The S&P 500&apos;s maximum drawdown in 2008 was approximately 50% and recovered in about 4 years. Bitcoin&apos;s recovery from the 2022 low took about 14 months. High CAGR and high volatility come as a package.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>The Diminishing Returns Reality</h3>
            <p>Bitcoin&apos;s historical CAGR was 300%+ in the early years (2010-2013) when the market cap was tiny and any new demand could move the price dramatically. Each successive cycle has shown lower percentage returns because the base price is higher and the market cap larger. At $94,000 per BTC, Bitcoin&apos;s total market cap is approximately $1.86 trillion. A 100x return from here would require a market cap of $186 trillion — larger than the entire global stock market. Expecting 2010-era returns in 2025 and beyond is mathematically unrealistic. A more grounded planning assumption for future Bitcoin returns is a CAGR of 20-50% annually as the market matures — still extraordinary compared to traditional assets, but not the four-digit returns of the first era.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "What is Bitcoin's CAGR?", a: "Bitcoin's CAGR (Compound Annual Growth Rate) depends entirely on the time period measured. From 2010 to 2025: approximately 120-130%. The 5-year CAGR (2020-2025) is approximately 67%. The 10-year CAGR (2015-2025) is approximately 65%. CAGR is the smoothed annual growth rate assuming steady compounding — it hides the extreme volatility (years of -70% to -90% drops mixed with 200-600% gains) within those periods." },
              { q: "How does Bitcoin CAGR compare to stocks?", a: "Bitcoin 10-year CAGR (~65%/year) dramatically outperforms traditional assets: S&P 500 averages 10-11%/year historically, gold averages 7-8%/year since 1971, US real estate averages 5-6%/year appreciation. However, Bitcoin achieved this with volatility that most investors cannot stomach — drawdowns of 70-90% that lasted 1-2 years. The S&P 500 maximum drawdown in 2008 was ~50%, and it recovered in 4 years. Bitcoin recovery from 2022 low took about 14 months." },
              { q: "What is a good CAGR for investments?", a: "Generally accepted CAGR benchmarks: Excellent: above 20%/year, Good: 10-20%/year, Average: 7-10%/year (matches long-term S&P 500), Poor: below 7%/year (inflation often erodes purchasing power below this). Bitcoin historical CAGR of 65%+ is extraordinary but comes with extreme volatility and uncertainty not present in traditional asset classes. For planning purposes, using a conservative 20-30% CAGR assumption for Bitcoin is more prudent than historical averages." },
              { q: "How is CAGR calculated for Bitcoin?", a: "CAGR = (End Value / Start Value)^(1/Years) − 1. Example: Bitcoin $10,000 in January 2020 → $94,000 in January 2025 (5 years): CAGR = (94,000 / 10,000)^(1/5) − 1 = (9.4)^0.2 − 1 = 1.673 − 1 = 67.3% annual growth. Our calculator lets you input any two dates and BTC prices to compute the exact CAGR for any holding period." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Historical prices approximate. Not financial advice.</p>
      </div>
    </div>
  );
}
