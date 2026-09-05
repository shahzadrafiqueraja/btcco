"use client";

import { useState } from "react";

const BEAR_MARKETS = [
  { cycle: "2011", ath: 31, bottom: 2, drop: 94, recoveryMonths: 13, athDate: "Jun 2011", bottomDate: "Nov 2011", recoveryDate: "Dec 2012" },
  { cycle: "2013-15", ath: 1242, bottom: 175, drop: 86, recoveryMonths: 26, athDate: "Dec 2013", bottomDate: "Jan 2015", recoveryDate: "Feb 2017" },
  { cycle: "2017-18", ath: 19891, bottom: 3122, drop: 84, recoveryMonths: 36, athDate: "Dec 2017", bottomDate: "Dec 2018", recoveryDate: "Dec 2020" },
  { cycle: "2021-22", ath: 68789, bottom: 15599, drop: 77, recoveryMonths: 26, athDate: "Nov 2021", bottomDate: "Nov 2022", recoveryDate: "Jan 2024" },
];

const AVG_DROP = 85;

const SCENARIOS = [
  { label: "Mild (-30%)", drop: 30, color: "#f7931a" },
  { label: "Moderate (-50%)", drop: 50, color: "#e8852a" },
  { label: "Historical Avg (-85%)", drop: 85, color: "#f85149" },
  { label: "2011 Worst Case (-94%)", drop: 94, color: "#ff0000" },
];

export default function BearMarketPage() {
  const [currentPrice, setCurrentPrice] = useState("94000");
  const [holdings, setHoldings] = useState("0.1");
  const [customDrop, setCustomDrop] = useState(80);
  const [dipBuyAmount, setDipBuyAmount] = useState("1000");

  const price = parseFloat(currentPrice) || 94000;
  const btc = parseFloat(holdings) || 0;
  const currentValue = btc * price;
  const dipBuy = parseFloat(dipBuyAmount) || 0;

  const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });

  const allScenarios = [
    ...SCENARIOS,
    { label: `Custom (-${customDrop}%)`, drop: customDrop, color: "#a371f7" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🐻 Bitcoin Bear Market Calculator</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>How low could Bitcoin go in the next bear market? Calculate potential bottoms based on historical drawdowns and see your portfolio value at each scenario.</p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Your Setup</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Current BTC Price (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={currentPrice} onChange={e => setCurrentPrice(e.target.value)} className="flex-1 bg-transparent outline-none font-mono text-lg" style={{ color: "var(--foreground)" }} />
                </div>
              </div>
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Your BTC Holdings</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>₿</span>
                  <input type="number" value={holdings} onChange={e => setHoldings(e.target.value)} step="0.001" className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
                {btc > 0 && <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>Current value: ${fmt(currentValue)}</div>}
              </div>
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Custom drop %: <span className="font-bold" style={{ color: "var(--danger)" }}>-{customDrop}%</span></label>
                <input type="range" min={10} max={95} value={customDrop} onChange={e => setCustomDrop(parseInt(e.target.value))} className="w-full" style={{ accentColor: "var(--danger)" }} />
              </div>
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>If BTC dips, I&apos;ll buy ($)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={dipBuyAmount} onChange={e => setDipBuyAmount(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Quick scenario cards */}
          <div className="space-y-3">
            {allScenarios.map(s => {
              const bottom = price * (1 - s.drop / 100);
              const portfolioValue = btc * bottom;
              const loss = currentValue - portfolioValue;
              const dipBTC = dipBuy > 0 ? dipBuy / bottom : 0;
              return (
                <div key={s.label} className="rounded-xl p-4" style={{ background: "var(--card)", border: `1px solid ${s.color}40` }}>
                  <div className="flex justify-between items-start mb-2">
                    <div className="font-semibold text-sm" style={{ color: s.color }}>{s.label}</div>
                    <div className="text-right">
                      <div className="font-mono font-bold" style={{ color: s.color }}>${fmt(bottom)}</div>
                      <div className="text-xs" style={{ color: "var(--muted)" }}>BTC bottom</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <div style={{ color: "var(--muted)" }}>Your portfolio</div>
                      <div className="font-semibold" style={{ color: "var(--danger)" }}>${fmt(portfolioValue)}</div>
                    </div>
                    <div>
                      <div style={{ color: "var(--muted)" }}>Loss</div>
                      <div className="font-semibold" style={{ color: "var(--danger)" }}>-${fmt(loss)}</div>
                    </div>
                    <div>
                      <div style={{ color: "var(--muted)" }}>BTC from ${dipBuy}</div>
                      <div className="font-semibold" style={{ color: "var(--success)" }}>₿{dipBTC.toFixed(4)}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Historical bears */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Every Bitcoin Bear Market — Complete Historical Data</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Cycle</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>ATH</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Bottom</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Drop</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Recovery</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Equiv. Bottom Now</th>
                </tr>
              </thead>
              <tbody>
                {BEAR_MARKETS.map((b, i) => {
                  const equivBottom = price * (1 - b.drop / 100);
                  return (
                    <tr key={b.cycle} style={{ background: i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                      <td className="px-4 py-3">
                        <div className="font-medium" style={{ color: "var(--foreground)" }}>{b.cycle}</div>
                        <div className="text-xs" style={{ color: "var(--muted)" }}>{b.athDate} → {b.bottomDate}</div>
                      </td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--success)" }}>${fmt(b.ath)}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--danger)" }}>${fmt(b.bottom)}</td>
                      <td className="px-4 py-2 text-right font-bold" style={{ color: "var(--danger)" }}>-{b.drop}%</td>
                      <td className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>{b.recoveryMonths} months</td>
                      <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: "var(--accent)" }}>${fmt(equivBottom)}</td>
                    </tr>
                  );
                })}
                <tr style={{ background: "rgba(248,81,73,0.08)", borderTop: "2px solid var(--danger)" }}>
                  <td className="px-4 py-2 font-bold" style={{ color: "var(--danger)" }}>Average</td>
                  <td colSpan={2} className="px-4 py-2" />
                  <td className="px-4 py-2 text-right font-bold" style={{ color: "var(--danger)" }}>-{AVG_DROP}%</td>
                  <td className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>~25 months</td>
                  <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: "var(--danger)" }}>${fmt(price * (1 - AVG_DROP / 100))}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Bitcoin Bear Market Calculator — Historical Crashes, Bottom Signals &amp; Recovery Timelines</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>Bear markets are where Bitcoin wealth is built or destroyed, depending entirely on your preparation. I have traded through two of them — 2018 and 2022 — and both times the difference between profit and loss came down to one thing: knowing the historical data before the crash arrived. This calculator puts that data in front of you.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Every Major Bitcoin Bear Market — Complete Data</h3>
            <p>Four major Bitcoin bear markets have occurred since 2011, and every single one followed a halving-cycle bull run. Here is the complete record: The 2011 bear was Bitcoin&apos;s first — price collapsed from $31.91 to $2.01, a 93.7% drawdown over just 6 months, then recovered to a new ATH in 13 months. The 2013-2015 bear was the longest — peak $1,242, bottom $152 (-87.8%), 13 months to bottom, a brutal 37 months to recover to new highs. The 2017-2018 bear is what most people know — $19,891 ATH, crashed to $3,122 (-84.3%), 12 months to bottom, 36 months to recover. The 2021-2022 bear was fastest in dollar terms — $68,789 ATH, collapsed to $15,599 (-77.3%) partly due to the FTX collapse in November 2022, then recovered in just 15 months due to Bitcoin ETF demand pulling institutional capital. The average drawdown from ATH across all four cycles is approximately 85%. The average recovery time to a new ATH is roughly 25 months. Neither number is guaranteed to hold in future cycles, but ignoring them entirely would be foolish.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>How to Calculate Potential Bitcoin Bottom</h3>
            <p>The calculator above applies these exact historical percentages to whatever current price you input. But here is the underlying math if you want to run it yourself:</p>
            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              <div className="mb-1">Conservative bear (-77%):  Current Price × 0.23 = Bottom estimate</div>
              <div className="mb-1">Historical avg bear (-85%): Current Price × 0.15 = Bottom estimate</div>
              <div>Worst case 2011 (-94%):    Current Price × 0.06 = Bottom estimate</div>
            </div>
            <p>Worked example from the $94,000 ATH: A -77% scenario (matching 2021-22) gives a bottom of approximately $21,620. The historical average -85% scenario lands at $14,100. The 2011 worst-case -94% scenario produces a bottom of $5,640. Seeing these numbers before a bear market hits is psychologically different from seeing them during the crash. Preparation is everything.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>What Causes Bitcoin Bear Markets</h3>
            <p>Every bear market has unique triggers, but they fall into recurring categories. Overlevered speculation unwinding is the most common driver — when retail and institutional traders use 10-50x leverage in a bull market, even a small price drop triggers cascading liquidations that accelerate the decline. Exchange collapses have twice created systemic shocks: Mt. Gox collapsed in 2014 mid-bear, and FTX imploded in November 2022, accelerating a drop that was already 60% underway. Macro headwinds matter too — the Fed&apos;s 2022 rate hiking cycle was the most aggressive in 40 years and made risk assets globally unattractive, Bitcoin included. Regulatory crackdowns, particularly China&apos;s multiple crypto bans (2013, 2017, 2021), have each caused sharp sell-offs. Finally, natural profit-taking after halving cycle peaks is a structural feature of Bitcoin&apos;s four-year rhythm.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Surviving (and Profiting From) Bitcoin Bear Markets</h3>
            <p>The single most effective bear market strategy, backed by historical data, is DCA buying through the downturn. Buying $500/month from December 2018 through December 2020 would have accumulated BTC at an average price below $8,000 — delivering massive returns in the 2021 bull market. The key is continuing to buy when it feels most uncomfortable. Two on-chain signals have historically marked Bitcoin cycle bottoms: MVRV ratio falling below 1.0 (meaning market cap drops below realized cap) and sustained long-term holder accumulation despite falling prices. Both occurred in late 2022 before the recovery. Avoid leverage during bear markets entirely — liquidation risk compounds losses in ways that eliminate the ability to accumulate at low prices, which is exactly where you want to be. I keep 20-30% of my crypto allocation in cash or stablecoins specifically for extreme lows. When the Fear &amp; Greed Index drops below 10 — extreme fear territory — historically that has been within 15% of major cycle bottoms.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "How long do Bitcoin bear markets last?", a: "Bitcoin bear markets have lasted 6-13 months from ATH to bottom historically. 2011 bear: 6 months. 2013-15 bear: 13 months. 2017-18 bear: 12 months. 2021-22 bear: 13 months. Recovery to new ATH has taken 13-37 months after each bottom. Total peak-to-peak cycle is roughly 4 years tied to the halving schedule. The 2021-22 bear was unusually fast to recover (15 months to new ATH) partly due to institutional demand from Bitcoin ETF anticipation." },
              { q: "What causes Bitcoin bear markets?", a: "Bitcoin bear markets are typically caused by: (1) Overlevered speculation unwinding after rapid price increases, creating cascading liquidations. (2) Exchange collapses — Mt. Gox in 2014 (-87% bear) and FTX in November 2022 (-77% bear) both triggered sharp accelerations of existing downtrends. (3) Macro headwinds: the Fed raising interest rates in 2022 hit all risk assets hard. (4) Regulatory events: China crypto bans in 2021 contributed to the market top. Each bear market has unique triggers, but the pattern of overextension followed by painful correction has repeated every cycle." },
              { q: "Should I buy more Bitcoin during a bear market?", a: "Historically, buying Bitcoin during bear markets — especially near the bottom — has been the single best entry point of every cycle. The 2018-2019 period ($3,000-$5,000) and the March 2020 COVID crash ($3,800-$5,000) were generational buying opportunities. However, identifying the exact bottom is essentially impossible. The practical approach used by experienced Bitcoin investors is to begin DCA buying when the price is already down 50%+ from ATH, knowing you may buy early and average down further. Patience is the key variable." },
              { q: "What was the worst Bitcoin bear market in history?", a: "The worst Bitcoin bear market by percentage was 2011, when BTC dropped from $31.91 to $2.01 — a 93.7% decline over approximately 6 months. This was also the fastest recovery — Bitcoin made a new ATH in 13 months. The 2013-2015 bear market had the longest duration, taking 37 months to recover to new highs after an 87.8% drop. In absolute dollar terms, the 2021-2022 bear market was most damaging, wiping out approximately $700 billion in Bitcoin market cap." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Past bear markets do not predict future ones. Not financial advice.</p>
      </div>
    </div>
  );
}
