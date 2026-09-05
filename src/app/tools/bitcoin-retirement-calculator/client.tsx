"use client";

import { useState } from "react";

const GROWTH_PRESETS = [
  { label: "Conservative (20%/yr)", rate: 20, color: "#8b949e" },
  { label: "Moderate (40%/yr)", rate: 40, color: "#3fb950" },
  { label: "Historical Avg (80%/yr)", rate: 80, color: "#f7931a" },
  { label: "Bull Case (150%/yr)", rate: 150, color: "#f85149" },
];

const PRICE_PRESETS = [200000, 500000, 1000000, 5000000];

export default function RetirementCalculatorPage() {
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(55);
  const [monthlyInvest, setMonthlyInvest] = useState("500");
  const [currentHoldings, setCurrentHoldings] = useState("0.1");
  const [growthRate, setGrowthRate] = useState(40);
  const [retirementPrice, setRetirementPrice] = useState(1000000);
  const [currentBtcPrice] = useState(94000);

  const monthly = parseFloat(monthlyInvest) || 0;
  const currentBTC = parseFloat(currentHoldings) || 0;
  const years = Math.max(1, retirementAge - currentAge);
  const r = growthRate / 100;

  // DCA accumulation (monthly, using annual growth converted to monthly)
  const monthlyRate = Math.pow(1 + r, 1 / 12) - 1;
  const months = years * 12;

  // Future BTC price at retirement (using growth rate)
  const futureBTCPrice = currentBtcPrice * Math.pow(1 + r, years);
  const monthlyBTCBought = monthly / currentBtcPrice; // simplified: buying at today's price avg

  // Future value of DCA (in BTC terms, simplified)
  // Total BTC from DCA = monthly USD / avg BTC price (we assume price averages out, simple approximation)
  const totalInvested = monthly * months;
  // More accurate: accumulate BTC monthly at slowly increasing price
  let dcaBTC = 0;
  let priceAtMonth = currentBtcPrice;
  for (let m = 0; m < months; m++) {
    priceAtMonth = currentBtcPrice * Math.pow(1 + r, m / 12);
    dcaBTC += monthly / priceAtMonth;
  }

  const totalBTC = currentBTC + dcaBTC;
  const portfolioValue = totalBTC * retirementPrice;
  const withdrawalMonthly = (portfolioValue * 0.04) / 12; // 4% rule

  // S&P 500 comparison (10% annual)
  const sp500Value = monthly * ((Math.pow(1.1 / 12 + 1, months) - 1) / (1.1 / 12)) + 0; // simplified

  const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });

  // Year by year data (simplified)
  const yearlyData = Array.from({ length: Math.min(years, 30) }, (_, i) => {
    const y = i + 1;
    let btcFromDCA = 0;
    let p = currentBtcPrice;
    for (let m = 0; m < y * 12; m++) {
      p = currentBtcPrice * Math.pow(1 + r, m / 12);
      btcFromDCA += monthly / p;
    }
    const totalBtcY = currentBTC + btcFromDCA;
    const priceY = currentBtcPrice * Math.pow(1 + r, y);
    return { year: y, age: currentAge + y, totalBTC: totalBtcY, btcPrice: priceY, value: totalBtcY * retirementPrice };
  });

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🎯 Bitcoin Retirement Calculator</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Plan your Bitcoin retirement strategy. Calculate how much BTC you could accumulate by retirement and what your monthly passive income could be.</p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Your Plan</h2>
            <div className="space-y-4">
              {/* Ages */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Current Age: <span className="font-bold" style={{ color: "var(--foreground)" }}>{currentAge}</span></label>
                  <input type="range" min={18} max={70} value={currentAge} onChange={e => setCurrentAge(parseInt(e.target.value))} className="w-full" style={{ accentColor: "var(--accent)" }} />
                </div>
                <div>
                  <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Retire Age: <span className="font-bold" style={{ color: "var(--foreground)" }}>{retirementAge}</span></label>
                  <input type="range" min={currentAge + 1} max={80} value={retirementAge} onChange={e => setRetirementAge(parseInt(e.target.value))} className="w-full" style={{ accentColor: "var(--accent)" }} />
                </div>
              </div>

              <div className="text-center text-sm py-2 rounded-lg" style={{ background: "rgba(247,147,26,0.08)", color: "var(--accent)" }}>
                ⏳ <strong>{years} years</strong> until retirement
              </div>

              {/* Monthly investment */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Monthly Bitcoin Investment ($)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={monthlyInvest} onChange={e => setMonthlyInvest(e.target.value)} className="flex-1 bg-transparent outline-none font-mono text-lg" style={{ color: "var(--foreground)" }} />
                </div>
                <div className="flex gap-2 mt-2">
                  {[100, 250, 500, 1000, 2500].map(v => (
                    <button key={v} onClick={() => setMonthlyInvest(String(v))} className="text-xs px-2 py-1 rounded" style={{ background: monthly === v ? "var(--accent)" : "var(--card)", color: monthly === v ? "#000" : "var(--muted)", border: "1px solid var(--card-border)" }}>
                      ${v >= 1000 ? `${v / 1000}K` : v}
                    </button>
                  ))}
                </div>
              </div>

              {/* Current BTC */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Current BTC Holdings (optional)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>₿</span>
                  <input type="number" value={currentHoldings} onChange={e => setCurrentHoldings(e.target.value)} step="0.001" className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>

              {/* Growth rate */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Expected BTC Annual Growth</label>
                <div className="grid grid-cols-2 gap-2">
                  {GROWTH_PRESETS.map(p => (
                    <button key={p.rate} onClick={() => setGrowthRate(p.rate)} className="py-2 rounded-lg text-xs font-medium text-left px-3" style={{ background: growthRate === p.rate ? `${p.color}20` : "var(--background)", border: `1px solid ${growthRate === p.rate ? p.color : "var(--card-border)"}`, color: growthRate === p.rate ? p.color : "var(--muted)" }}>
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Retirement BTC price */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Assumed BTC Price at Retirement</label>
                <div className="flex flex-wrap gap-2">
                  {PRICE_PRESETS.map(p => (
                    <button key={p} onClick={() => setRetirementPrice(p)} className="text-xs px-2 py-1 rounded" style={{ background: retirementPrice === p ? "var(--accent)" : "var(--card)", color: retirementPrice === p ? "#000" : "var(--muted)", border: "1px solid var(--card-border)" }}>
                      ${p >= 1000000 ? `${p / 1000000}M` : `${p / 1000}K`}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {/* Main result */}
            <div className="rounded-xl p-5 text-center" style={{ background: "rgba(247,147,26,0.08)", border: "2px solid var(--accent)" }}>
              <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--muted)" }}>Retirement Portfolio at {retirementAge}</div>
              <div className="text-5xl font-bold font-mono" style={{ color: "var(--accent)" }}>${fmt(portfolioValue)}</div>
              <div className="text-sm mt-1" style={{ color: "var(--muted)" }}>₿{totalBTC.toFixed(4)} @ assumed ${fmt(retirementPrice)}/BTC</div>
            </div>

            {/* Monthly income */}
            <div className="rounded-xl p-4 text-center" style={{ background: "rgba(63,185,80,0.1)", border: "1px solid var(--success)" }}>
              <div className="text-xs mb-1" style={{ color: "var(--muted)" }}>Monthly Passive Income (4% rule)</div>
              <div className="text-3xl font-bold font-mono" style={{ color: "var(--success)" }}>${fmt(withdrawalMonthly)}/mo</div>
              <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>${fmt(withdrawalMonthly * 12)}/year</div>
            </div>

            {/* Key stats */}
            <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="space-y-2 text-sm">
                {[
                  { label: "Total invested", value: `$${fmt(totalInvested)}` },
                  { label: "BTC from DCA", value: `₿${dcaBTC.toFixed(4)}` },
                  { label: "Existing BTC", value: `₿${currentBTC}` },
                  { label: "Total BTC at retirement", value: `₿${totalBTC.toFixed(4)}`, accent: true },
                  { label: "Growth rate used", value: `${growthRate}%/year` },
                  { label: "Years of investment", value: `${years} years` },
                ].map(({ label, value, accent }) => (
                  <div key={label} className="flex justify-between py-1.5 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-semibold" style={{ color: accent ? "var(--accent)" : "var(--foreground)" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Year by year */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Year-by-Year Accumulation ($${monthly}/mo @ {growthRate}% growth)</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Year</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Age</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Total BTC</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Value @ ${fmt(retirementPrice)}/BTC</th>
                </tr>
              </thead>
              <tbody>
                {yearlyData.filter((_, i) => i % (years > 15 ? 3 : 1) === 0 || i === yearlyData.length - 1).map((d, i) => (
                  <tr key={d.year} style={{ background: d.year === years ? "rgba(247,147,26,0.08)" : i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                    <td className="px-4 py-2 font-medium" style={{ color: d.year === years ? "var(--accent)" : "var(--foreground)" }}>Year {d.year} {d.year === years ? "🎯 Retirement" : ""}</td>
                    <td className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Age {d.age}</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--accent)" }}>₿{d.totalBTC.toFixed(4)}</td>
                    <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: "var(--success)" }}>${fmt(d.value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Bitcoin Retirement Calculator — Can You Retire on Bitcoin? The Real Math</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>Retire on Bitcoin. Three words that sound either brilliant or reckless depending on who you ask. Having run the numbers myself across multiple price scenarios and DCA strategies, the answer is genuinely nuanced — possible for those who started early or accumulate aggressively, risky without a diversification and conversion plan near retirement.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>The 4% Rule Applied to Bitcoin</h3>
            <p>The 4% rule — from William Bengen&apos;s 1994 study on sustainable withdrawal rates — says you can withdraw 4% of your investment portfolio annually and not run out of money over 30+ years. It was designed for diversified stock/bond portfolios with 200-year track records, not single-asset crypto portfolios, but it provides a useful baseline for sizing Bitcoin retirement goals.</p>
            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              <div className="mb-1">Required portfolio = Annual spending ÷ 0.04</div>
              <div className="mb-1">$50,000/year income needed: $1,250,000 portfolio</div>
              <div className="mb-1">$100,000/year income needed: $2,500,000 portfolio</div>
              <div className="mb-1">At $94,000/BTC → need 26.6 BTC for $100K/year</div>
              <div>At $500,000/BTC → need only 5.0 BTC for $100K/year</div>
            </div>
            <p>The leverage effect of Bitcoin price appreciation is dramatic. At current prices of around $94,000, reaching a $2.5M retirement portfolio requires accumulating roughly 26.6 BTC — a significant challenge for most investors. At $500,000/BTC, that same retirement goal requires just 5 BTC — achievable through several years of consistent DCA. This is why Bitcoin&apos;s price trajectory matters so much to retirement planning: a 5x price increase cuts the BTC accumulation target by 5x.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>DCA Accumulation to Retirement — Real Projections</h3>
            <p>Dollar-cost averaging is the primary accumulation strategy for most Bitcoin retirement savers, and the mathematics of compound growth are genuinely compelling when applied to Bitcoin&apos;s historical returns. Consider two scenarios starting from age 30, retiring at age 50, investing $500/month. At 40% annual growth (Bitcoin&apos;s approximate post-2017 annualized return): the portfolio grows to approximately $9.8 million over 20 years — enough to generate $392,000 annually at a 4% withdrawal rate. The same $500/month invested in the S&P 500 at the historical 10% annual return produces approximately $378,000 — roughly 26x less. Even at a conservative 20% annual Bitcoin growth rate, the 20-year DCA portfolio reaches approximately $1.1 million. The crucial caveat: these returns assume continued Bitcoin adoption and price appreciation, which is not guaranteed. They also ignore bear market volatility that would temporarily crush portfolio value during the accumulation phase.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>The Risks of Bitcoin Retirement Planning</h3>
            <p>Volatility is the existential risk for Bitcoin retirement strategies. A 70-90% bear market drawdown that occurs in the first year of retirement — when you are withdrawing, not accumulating — can permanently impair a Bitcoin retirement plan in a way that recovering later cannot fix. This is called sequencing risk, and it is more dangerous for Bitcoin than for diversified portfolios due to the magnitude of potential drawdowns. Regulatory risk is real and underappreciated: governments could impose heavy capital gains taxes, restrict withdrawals, or in extreme cases ban Bitcoin custody. The mitigation strategy I use: begin converting a meaningful portion (30-50%) of Bitcoin holdings into stablecoins or diversified assets 3-5 years before the target retirement date. This creates a cash runway that allows you to weather a bear market without selling BTC at a loss.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Bitcoin IRA — Tax-Advantaged Path to BTC Retirement</h3>
            <p>In the United States, Bitcoin can be held in a self-directed IRA, providing significant tax advantages for long-term holders. A Traditional Bitcoin IRA uses pre-tax contributions — you get a tax deduction now, and pay ordinary income tax when you withdraw in retirement. A Roth Bitcoin IRA uses after-tax contributions — you pay tax now, the Bitcoin appreciates tax-free, and withdrawals in retirement are completely tax-free. The Roth is almost always superior for Bitcoin specifically because of the potential for massive appreciation. On a $10,000 Roth contribution that grows to $1 million over 20 years, you owe zero federal tax at withdrawal — versus potentially $200,000-$400,000 in a taxable account. Bitcoin IRA providers in 2026 include iTrustCapital, Alto IRA, and Bitcoin IRA. Annual contribution limits are $7,000/year ($8,000 if you are 50+). The downsides: custody fees of 1-2%/year are higher than regular exchange costs, and the contribution limits make it a supplementary vehicle rather than a primary accumulation strategy for most people. Best suited for investors already maxing their traditional 401k who want additional tax-advantaged Bitcoin exposure.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "Can I retire on Bitcoin?", a: "Theoretically yes, but it requires significant BTC accumulation, price appreciation, and a conversion-to-stable-assets strategy near retirement. At $94,000/BTC and a conservative 3% annual withdrawal rate, you need 35 BTC ($3.3M) to sustain $100,000/year withdrawals. At $500,000/BTC, you need only 6.6 BTC. The key risks: Bitcoin's volatility means a bear market in early retirement can devastate the plan, and unlike traditional markets, there is no 200-year track record guaranteeing recovery." },
              { q: "How much Bitcoin should I save for retirement?", a: "The answer depends entirely on your projected BTC price at retirement and your withdrawal needs. At $1M/BTC, just 2 BTC supports $80,000/year (4% rule). At $500K/BTC, you need 4 BTC. At current $94,000/BTC, you need over 40 BTC — a goal most people cannot achieve directly. The practical approach: accumulate as much as possible through consistent DCA, convert a portion to stable assets 5 years before retirement, and treat Bitcoin as the growth engine of a diversified retirement portfolio." },
              { q: "What is the 4% withdrawal rule?", a: "The 4% rule (from the 1994 Bengen study) states you can withdraw 4% of your investment portfolio annually in retirement without running out of money over 30+ years — based on historical US stock and bond market data. For a $1 million portfolio: $40,000/year or $3,333/month. For Bitcoin-heavy portfolios, many advisors suggest a more conservative 2-3% withdrawal rate given higher volatility. The rule was designed for diversified stock/bond portfolios, not for single-asset crypto portfolios." },
              { q: "Is a Bitcoin IRA a good idea?", a: "Bitcoin IRAs offer genuine tax advantages for long-term holders. Roth Bitcoin IRA is the most attractive: you contribute after-tax dollars, the Bitcoin appreciates tax-free, and withdrawals in retirement are completely tax-free. On a $10,000 investment that grows to $1 million, you owe zero tax at withdrawal in a Roth IRA vs potentially hundreds of thousands in a taxable account. Downsides: higher annual fees (1-2% custody vs 0.1% on regular exchanges) and $7,000/year contribution limits. Best suited for investors already maxing their traditional 401k." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ This is a projection tool only. Bitcoin returns are highly uncertain. Not financial advice.</p>
      </div>
    </div>
  );
}
