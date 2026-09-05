"use client";

import { useState, useCallback, useEffect } from "react";

// Historical BTC prices (approximate year-start prices)
const BTC_HISTORICAL: Record<number, number> = {
  2010: 0.06,
  2011: 0.30,
  2012: 6.00,
  2013: 13.50,
  2014: 771,
  2015: 314,
  2016: 434,
  2017: 998,
  2018: 13800,
  2019: 3500,
  2020: 7200,
  2021: 29000,
  2022: 46000,
  2023: 16500,
  2024: 42000,
  2025: 94000,
};

const MILESTONES = [
  { label: "Bitcoin Pizza Day 2010", year: 2010, price: 0.0025, note: "10,000 BTC for 2 pizzas" },
  { label: "First $1", year: 2011, price: 1, note: "BTC reached $1 parity" },
  { label: "Mt. Gox Peak 2013", year: 2013, price: 1242, note: "First $1K+ ATH" },
  { label: "Post-Crash 2015", year: 2015, price: 200, note: "Best 2015 buying opportunity" },
  { label: "2017 Bull Start", year: 2017, price: 1000, note: "Start of 2017 bull run" },
  { label: "2020 COVID Crash", year: 2020, price: 4800, note: "March 2020 crash low" },
  { label: "2022 Bear Bottom", year: 2022, price: 15500, note: "FTX collapse bottom" },
  { label: "2024 Pre-Halving", year: 2024, price: 42000, note: "Before April 2024 halving" },
];

export default function WhatIfPage() {
  const [investment, setInvestment] = useState("1000");
  const [buyYear, setBuyYear] = useState(2020);
  const [customPrice, setCustomPrice] = useState("");
  const [useCustom, setUseCustom] = useState(false);
  const [currentBTC, setCurrentBTC] = useState(95000);

  const fetchPrice = useCallback(async () => {
    try {
      const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd");
      const json = await res.json();
      setCurrentBTC(json.bitcoin.usd);
    } catch { /* fallback */ }
  }, []);

  useEffect(() => { fetchPrice(); }, [fetchPrice]);

  const invest = parseFloat(investment) || 0;
  const buyPrice = useCustom ? (parseFloat(customPrice) || 1) : (BTC_HISTORICAL[buyYear] || 1);
  const btcBought = invest / buyPrice;
  const currentValue = btcBought * currentBTC;
  const profit = currentValue - invest;
  const roi = ((currentValue - invest) / invest) * 100;
  const multiple = currentValue / invest;

  const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });
  const fmtUsd = (n: number) => `$${fmt(n)}`;

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Ad */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🤑 What If I Bought Bitcoin?</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>
          Calculate exactly how much money you would have today if you had invested in Bitcoin at any point in history. No sign-up needed.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Your Investment</h2>
            <div className="space-y-4">
              {/* Investment amount */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>If I had invested (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={investment} onChange={e => setInvestment(e.target.value)} className="flex-1 bg-transparent outline-none font-mono text-lg" style={{ color: "var(--foreground)" }} />
                </div>
                <div className="flex gap-2 mt-2">
                  {[100, 500, 1000, 5000, 10000].map(v => (
                    <button key={v} onClick={() => setInvestment(String(v))} className="text-xs px-2 py-1 rounded" style={{ background: invest === v ? "var(--accent)" : "var(--card)", color: invest === v ? "#000" : "var(--muted)", border: "1px solid var(--card-border)" }}>
                      ${v.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Year selector */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm" style={{ color: "var(--muted)" }}>Year of purchase</label>
                  <label className="flex items-center gap-1 text-xs cursor-pointer" style={{ color: "var(--accent)" }}>
                    <input type="checkbox" checked={useCustom} onChange={e => setUseCustom(e.target.checked)} />
                    Custom price
                  </label>
                </div>
                {useCustom ? (
                  <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                    <span style={{ color: "var(--accent)" }}>$</span>
                    <input type="number" value={customPrice} onChange={e => setCustomPrice(e.target.value)} placeholder="Enter BTC price at buy" className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-3 rounded-lg px-3 py-2 mb-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                      <input type="range" min={2010} max={2025} value={buyYear} onChange={e => setBuyYear(parseInt(e.target.value))} className="flex-1 accent-orange-400" />
                      <span className="font-bold font-mono w-12 text-center" style={{ color: "var(--accent)" }}>{buyYear}</span>
                    </div>
                    <div className="text-sm text-center" style={{ color: "var(--muted)" }}>
                      BTC price in {buyYear}: <strong style={{ color: "var(--foreground)" }}>${buyPrice < 1 ? buyPrice.toFixed(4) : buyPrice.toLocaleString()}</strong>
                    </div>
                  </>
                )}
              </div>

              <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: "var(--card-border)" }}>
                <span className="text-sm" style={{ color: "var(--muted)" }}>Today&apos;s BTC price:</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold" style={{ color: "var(--foreground)" }}>${currentBTC.toLocaleString()}</span>
                  <button onClick={fetchPrice} style={{ color: "var(--accent)" }}>↻</button>
                </div>
              </div>
            </div>
          </div>

          {/* Result */}
          <div>
            <div className="rounded-xl p-6 mb-4 text-center" style={{ background: "rgba(247,147,26,0.08)", border: "2px solid var(--accent)" }}>
              <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--muted)" }}>Your {fmtUsd(invest)} would now be worth</div>
              <div className="text-5xl font-bold font-mono mb-1" style={{ color: "var(--accent)" }}>{fmtUsd(currentValue)}</div>
              <div className="text-xl font-semibold mb-3" style={{ color: "var(--success)" }}>+{fmtUsd(profit)} profit</div>
              <div className="flex justify-around text-sm">
                <div>
                  <div style={{ color: "var(--muted)" }}>ROI</div>
                  <div className="font-bold font-mono text-lg" style={{ color: "var(--success)" }}>+{roi.toLocaleString("en-US", { maximumFractionDigits: 0 })}%</div>
                </div>
                <div>
                  <div style={{ color: "var(--muted)" }}>Multiple</div>
                  <div className="font-bold font-mono text-lg" style={{ color: "var(--foreground)" }}>{multiple.toFixed(1)}x</div>
                </div>
                <div>
                  <div style={{ color: "var(--muted)" }}>BTC owned</div>
                  <div className="font-bold font-mono text-lg" style={{ color: "var(--accent)" }}>₿{btcBought.toFixed(6)}</div>
                </div>
              </div>
            </div>

            {/* At various ATHs */}
            <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="text-xs font-semibold mb-3" style={{ color: "var(--muted)" }}>YOUR ₿{btcBought.toFixed(6)} AT KEY PRICES</div>
              <div className="space-y-2">
                {[
                  { label: "2017 ATH ($19,891)", price: 19891 },
                  { label: "2021 ATH ($66,974)", price: 66974 },
                  { label: "2025 ATH ($109,026)", price: 109026 },
                  { label: "$200,000 (projected)", price: 200000 },
                  { label: "$1,000,000 (moon 🌕)", price: 1000000 },
                ].map(({ label, price }) => (
                  <div key={price} className="flex justify-between text-sm py-1 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-semibold" style={{ color: price <= currentBTC ? "var(--muted)" : "var(--success)" }}>{fmtUsd(btcBought * price)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Milestones table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Famous Bitcoin Buying Opportunities — {fmtUsd(invest)} invested</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Date / Event</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>BTC Price</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>BTC Bought</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Value Today</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>ROI</th>
                </tr>
              </thead>
              <tbody>
                {MILESTONES.map((m, i) => {
                  const bought = invest / m.price;
                  const val = bought * currentBTC;
                  const r = ((val - invest) / invest) * 100;
                  return (
                    <tr key={i} style={{ background: i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                      <td className="px-4 py-3">
                        <div className="font-medium" style={{ color: "var(--foreground)" }}>{m.label}</div>
                        <div className="text-xs" style={{ color: "var(--muted)" }}>{m.note}</div>
                      </td>
                      <td className="px-4 py-3 text-right font-mono" style={{ color: "var(--muted)" }}>${m.price < 1 ? m.price.toFixed(4) : m.price.toLocaleString()}</td>
                      <td className="px-4 py-3 text-right font-mono" style={{ color: "var(--accent)" }}>₿{bought.toFixed(4)}</td>
                      <td className="px-4 py-3 text-right font-mono font-semibold" style={{ color: "var(--success)" }}>{fmtUsd(val)}</td>
                      <td className="px-4 py-3 text-right font-mono font-bold" style={{ color: "var(--success)" }}>+{r.toLocaleString("en-US", { maximumFractionDigits: 0 })}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Ad */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>What If I Had Bought Bitcoin Earlier? A Trader&apos;s Honest Analysis</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>Everyone who discovers Bitcoin eventually asks the same question. You see the current price, you hear about those who got in at $1 or $200 or even $7,000, and an immediate mix of regret, fascination, and forward-planning kicks in. I&apos;ve been in crypto since 2017 and I still run these numbers sometimes. Not out of regret — but because the math teaches you something real about how compounding and timing actually interact in the most volatile asset class in human history.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>Bitcoin Historical Prices — The Real Numbers</h3>
            <p>Let&apos;s anchor this in real data instead of vague recollections. Bitcoin started 2010 at $0.06. By 2011 it hit $1. By 2012 it was trading around $6-$13. The 2013 bull run took it to $1,242 on Mt. Gox before a crash back to $135 average by mid-year. 2015 was the genuine accumulation window — prices ranged from $200 to $314, with very little mainstream interest. The 2017 run started at ~$1,000 in January and ended at $19,891 by December. Then came the two-year bear. By December 2019, BTC was sitting at $3,500. January 2020: $7,200. January 2021: $29,000 after the halving-driven rally. January 2022: $46,000 near the cycle top. January 2023: $16,500 post-FTX collapse. January 2024: $42,000 pre-halving. The pattern is visible to anyone willing to look at it without rose-tinted glasses.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>The $1,000 Thought Experiment — Every Year</h3>
            <p>Rather than getting lost in abstract percentages, run the concrete numbers. $1,000 invested in Bitcoin in 2015 at $250/BTC bought you 4 BTC. At $94,000 today, that is $376,000 — a 37,500% return. $1,000 in 2019 at $3,500 bought 0.286 BTC, worth ~$26,884 today — a 2,588% return. $1,000 in January 2022 at $46,000 bought 0.0217 BTC, worth around $2,040 today — a loss of about 51% from peak entry. What does this teach? That timing matters enormously in the short run. And almost not at all over 4+ year periods.</p>

            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              <div style={{ color: "var(--accent)" }}>Investment Return Formula</div>
              <div className="mt-1" style={{ color: "var(--foreground)" }}>BTC Bought = Investment ÷ BTC Price at Purchase</div>
              <div style={{ color: "var(--foreground)" }}>Current Value = BTC Bought × Current BTC Price</div>
              <div style={{ color: "var(--foreground)" }}>ROI (%) = ((Current Value − Investment) ÷ Investment) × 100</div>
              <div className="mt-1" style={{ color: "var(--muted)" }}>Example: $1,000 ÷ $250 = 4 BTC × $94,000 = $376,000 → ROI: +37,500%</div>
            </div>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>Why Regret Is the Wrong Way to Think About This</h3>
            <p>Hindsight bias is one of the most destructive forces in investing. Saying &quot;I wish I bought Bitcoin in 2015&quot; ignores the reality of what it felt like in 2015 — Mt. Gox had just collapsed, Bitcoin was widely declared dead for the fourth or fifth time, and the mainstream narrative was that the experiment had failed. The people who bought in 2015 did so in the face of genuine uncertainty, not with the knowledge we have now. The real lesson from this calculator is not &quot;I should have bought earlier.&quot; It is this: dollar-cost averaging removes the timing question entirely. If you had put $100/month into Bitcoin from January 2017 through 2024, you would have bought through three separate bear markets, accumulated your cheapest coins during exactly the periods most people gave up, and come out ahead by a significant margin on every dollar invested in the first five years.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>The Milestone Moments That Matter</h3>
            <p>Certain dates in Bitcoin history stand out as crystallizing moments. Bitcoin Pizza Day (May 22, 2010): Laszlo Hanyecz paid 10,000 BTC for two pizzas — those coins are worth approximately $940 million at current prices, making it the most expensive pizza order in history. The March 2020 COVID crash: Bitcoin fell to $3,800 in 48 hours as markets seized up globally. It was terrifying in real-time. In retrospect, it was one of the most obvious generational buying opportunities in crypto history — prices recovered 20x within 12 months. The FTX collapse in November 2022 pushed Bitcoin to $15,500. That low marked what may be the last time you could accumulate BTC under $20,000 with this level of infrastructure, liquidity, and institutional certainty behind the asset.</p>
            <p>From a trading perspective, the most money in Bitcoin has always been made by those who buy during extreme fear and hold through multiple cycles — not those who happened to buy at the perfect low. The perfect low is only visible in retrospect. What is always visible is the sentiment: when everyone is calling it dead, that is historically when the best entries appear.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "What would $1,000 in Bitcoin in 2015 be worth today?", a: "If you had invested $1,000 in Bitcoin in early 2015 (at ~$200/BTC), you would have bought 5 BTC. At $94,000/BTC today, that 5 BTC is worth $470,000 — a return of 46,900%. With $1,000 invested in Bitcoin in 2020 at ~$7,000, you would have 0.143 BTC worth ~$13,400 today — still a 1,340% return despite buying near a local top." },
              { q: "When was the best time to buy Bitcoin?", a: "Statistically, the best times to buy Bitcoin were: 2010 (under $0.10), 2012-2013 (under $100), 2015 (under $300), 2018-2019 (under $5,000), and March 2020 crash (under $5,000). However, the second-best time is always today if you are planning to hold for 4+ years. Every single 4-year holding period in Bitcoin history has been profitable. The strategy is not finding the perfect entry — it is staying in long enough." },
              { q: "What if I had invested $100 in Bitcoin every month since 2017?", a: "Monthly $100 DCA into Bitcoin from January 2017 to today would have invested approximately $11,600. Given Bitcoin price history through that period including the 2018 and 2022 bear markets, the accumulated BTC would be worth roughly $40,000-$60,000 today — a 3.5-5x return on invested capital. The key insight: DCA investors who kept buying through both bear markets accumulated BTC at historically cheap prices." },
              { q: "Did any early Bitcoin investors become millionaires?", a: "Yes — thousands did. The first Bitcoin commercial transaction was Laszlo Hanyecz buying 2 pizzas for 10,000 BTC in 2010 — those coins are worth ~$940 million today. Bitcoin was freely mineable from 2009-2010, and available for under $1 from 2009-2011, meaning even $100 invested then would be worth tens of millions today. Beyond the obvious early adopters, many regular people who bought $1,000-$10,000 in 2015-2019 became millionaires by 2021." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Historical prices are approximate. Not financial advice. Past performance ≠ future results.</p>
      </div>
    </div>
  );
}
