"use client";

import { useState, useCallback, useEffect } from "react";

export default function BitcoinFutureValuePage() {
  const [currentHolding, setCurrentHolding] = useState("0.1");
  const [targetPrice, setTargetPrice] = useState("200000");
  const [liveBtcPrice, setLiveBtcPrice] = useState<number>(65000);
  const [additionalBTC, setAdditionalBTC] = useState("0");

  const fetchLivePrice = useCallback(async () => {
    try {
      const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd");
      const json = await res.json();
      setLiveBtcPrice(json.bitcoin.usd);
    } catch { /* fallback */ }
  }, []);

  useEffect(() => { fetchLivePrice(); }, [fetchLivePrice]);

  const btc = parseFloat(currentHolding) || 0;
  const extra = parseFloat(additionalBTC) || 0;
  const totalBtc = btc + extra;
  const target = parseFloat(targetPrice) || 0;
  const currentValue = totalBtc * liveBtcPrice;
  const futureValue = totalBtc * target;
  const gain = futureValue - currentValue;
  const gainPct = currentValue > 0 ? ((futureValue - currentValue) / currentValue) * 100 : 0;

  const priceScenarios = [
    { label: "$100K", price: 100000 },
    { label: "$200K", price: 200000 },
    { label: "$500K", price: 500000 },
    { label: "$1M", price: 1000000 },
    { label: "$2M", price: 2000000 },
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Ad Top */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px solid var(--card-border)", color: "var(--muted)" }}>
            Advertisement
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🔮 Bitcoin Future Value Calculator</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>
          Project the future value of your Bitcoin holdings at any target price. Plan your financial goals with precision.
        </p>

        <div className="flex items-center gap-2 mb-6 p-3 rounded-lg" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--success)" }} />
          <span className="text-sm" style={{ color: "var(--muted)" }}>
            Live BTC Price: <span className="font-mono font-bold" style={{ color: "var(--foreground)" }}>${liveBtcPrice.toLocaleString()}</span>
          </span>
          <button onClick={fetchLivePrice} className="ml-auto text-xs" style={{ color: "var(--accent)" }}>Refresh</button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Your Holdings</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Current BTC Holdings</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>₿</span>
                  <input type="number" value={currentHolding} onChange={(e) => setCurrentHolding(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} step="0.00000001" />
                </div>
              </div>
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Additional BTC to Buy</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>₿</span>
                  <input type="number" value={additionalBTC} onChange={(e) => setAdditionalBTC(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} step="0.00000001" />
                </div>
              </div>
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Target BTC Price (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={targetPrice} onChange={(e) => setTargetPrice(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {priceScenarios.map((s) => (
                  <button key={s.label} onClick={() => setTargetPrice(String(s.price))} className="px-3 py-1 rounded-full text-xs font-semibold transition-all" style={{ background: parseFloat(targetPrice) === s.price ? "var(--accent)" : "var(--background)", color: parseFloat(targetPrice) === s.price ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Projected Value</h2>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b" style={{ borderColor: "var(--card-border)" }}>
                <span className="text-sm" style={{ color: "var(--muted)" }}>Total BTC</span>
                <span className="font-mono font-semibold" style={{ color: "var(--foreground)" }}>₿ {totalBtc.toFixed(8)}</span>
              </div>
              <div className="flex justify-between py-2 border-b" style={{ borderColor: "var(--card-border)" }}>
                <span className="text-sm" style={{ color: "var(--muted)" }}>Current Value</span>
                <span className="font-mono" style={{ color: "var(--foreground)" }}>${currentValue.toLocaleString("en-US", { maximumFractionDigits: 2 })}</span>
              </div>
              <div className="rounded-xl p-4 mt-2 text-center" style={{ background: "rgba(247,147,26,0.1)", border: "1px solid var(--accent)" }}>
                <div className="text-xs mb-1" style={{ color: "var(--muted)" }}>At ${Number(targetPrice).toLocaleString()} per BTC</div>
                <div className="text-4xl font-bold mb-1" style={{ color: "var(--accent)" }}>
                  ${futureValue.toLocaleString("en-US", { maximumFractionDigits: 0 })}
                </div>
                <div className="flex justify-around mt-2">
                  <div>
                    <div className="text-xs" style={{ color: "var(--muted)" }}>Gain</div>
                    <div className="font-mono font-semibold" style={{ color: "var(--success)" }}>+${gain.toLocaleString("en-US", { maximumFractionDigits: 0 })}</div>
                  </div>
                  <div>
                    <div className="text-xs" style={{ color: "var(--muted)" }}>ROI</div>
                    <div className="font-mono font-semibold" style={{ color: "var(--success)" }}>+{gainPct.toFixed(1)}%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scenario Table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Multi-Scenario Projection ({totalBtc.toFixed(4)} BTC)</h2>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>BTC Price</th>
                <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Portfolio Value</th>
                <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Gain</th>
                <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>ROI</th>
              </tr>
            </thead>
            <tbody>
              {[100000, 200000, 500000, 1000000, 2000000, 5000000].map((price, i) => {
                const val = totalBtc * price;
                const g = val - currentValue;
                const r = currentValue > 0 ? ((val - currentValue) / currentValue) * 100 : 0;
                return (
                  <tr key={i} className="border-b last:border-0" style={{ borderColor: "var(--card-border)", background: i % 2 === 0 ? "var(--background)" : "var(--card)" }}>
                    <td className="px-4 py-3 font-mono" style={{ color: "var(--accent)" }}>${price.toLocaleString()}</td>
                    <td className="px-4 py-3 text-right font-mono" style={{ color: "var(--foreground)" }}>${val.toLocaleString("en-US", { maximumFractionDigits: 0 })}</td>
                    <td className="px-4 py-3 text-right font-mono" style={{ color: "var(--success)" }}>+${g.toLocaleString("en-US", { maximumFractionDigits: 0 })}</td>
                    <td className="px-4 py-3 text-right font-mono font-bold" style={{ color: "var(--success)" }}>+{r.toFixed(0)}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Ad Bottom */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px solid var(--card-border)", color: "var(--muted)" }}>
            Advertisement
          </div>
        </div>

        {/* Educational */}
        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Bitcoin Future Value Calculator — How to Project BTC Price at Any Growth Rate</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>One of the most powerful questions a Bitcoin holder can ask is: <em>&quot;If Bitcoin continues to grow, what will my holdings be worth?&quot;</em> Future value calculations aren&apos;t magic — they&apos;re compound interest math applied to an asset with a fixed supply and growing global demand. I use this kind of projection not to predict the future, but to set meaningful financial goals and understand the range of realistic outcomes. Whether you hold 0.1 BTC or 10 BTC, knowing your potential upside at different price levels helps you make informed decisions about buying more, taking profits, or simply holding.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>The Bitcoin Future Value Formula</h3>
            <p>The standard compound growth formula applies perfectly here:</p>
            <div className="rounded-lg p-4 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              Future Value = Present Value × (1 + Annual Growth Rate)^Years
            </div>
            <p>Concrete example: Starting at <strong style={{ color: "var(--foreground)" }}>$94,000</strong> with a <strong style={{ color: "var(--foreground)" }}>40% annual growth rate</strong> for <strong style={{ color: "var(--foreground)" }}>5 years</strong>:</p>
            <div className="rounded-lg p-4 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              $94,000 × (1.40)^5 = $94,000 × 5.378 = ~$505,000
            </div>
            <p>Compare that to the same $94,000 invested in the S&amp;P 500 at its long-run average of 10%/year: $94,000 × (1.10)^5 = <strong style={{ color: "var(--foreground)" }}>$151,485</strong>. That&apos;s the difference between Bitcoin&apos;s historical growth and traditional equity markets — though of course, past performance doesn&apos;t guarantee future results.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>What Growth Rate Should I Use?</h3>
            <p>This is the most important input, and the one most people get wrong. Here&apos;s how I think about it:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong style={{ color: "var(--foreground)" }}>Conservative: 20%/year</strong> — assumes Bitcoin is maturing and returns are diminishing as it becomes a larger asset class</li>
              <li><strong style={{ color: "var(--foreground)" }}>Moderate: 40%/year</strong> — close to Bitcoin&apos;s actual 5-year CAGR in recent cycles, accounting for bear markets</li>
              <li><strong style={{ color: "var(--foreground)" }}>Historical (2015–2025): ~65%/year CAGR</strong> — actual realized return including crashes and recoveries</li>
              <li><strong style={{ color: "var(--foreground)" }}>Bull case: 100%+/year</strong> — only if mass institutional adoption, sovereign reserve holdings, or ETF inflows dramatically accelerate</li>
            </ul>
            <p>For financial planning, I always use the <em>lower</em> rate. It keeps expectations realistic and forces you to make decisions that hold up even in conservative scenarios. If Bitcoin overperforms, that&apos;s a bonus — not a plan.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>Bitcoin Price Predictions — Expert Forecasts</h3>
            <p>Several credible institutions have published Bitcoin price targets. Here&apos;s a summary — treat these as <em>scenarios</em>, not guarantees:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong style={{ color: "var(--foreground)" }}>Cathie Wood / ARK Invest:</strong> $1M–$1.5M per BTC by 2030, based on institutional allocation models</li>
              <li><strong style={{ color: "var(--foreground)" }}>Michael Saylor / MicroStrategy:</strong> $13M per BTC by 2045, based on Bitcoin capturing global store-of-value market share</li>
              <li><strong style={{ color: "var(--foreground)" }}>PlanB S2F Model:</strong> $288K in the 2025–2028 cycle (model has had mixed accuracy)</li>
              <li><strong style={{ color: "var(--foreground)" }}>Bear case:</strong> Below $100K due to regulatory crackdown or technological disruption</li>
            </ul>
            <p>I don&apos;t blindly follow any one model. The range of credible outcomes spans from $50K to $10M+ — which is why scenario planning (exactly what this calculator does) is more useful than picking a single price target.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>The Effect of Time on Bitcoin Investment</h3>
            <p>Compounding is genuinely remarkable at Bitcoin-scale growth rates. Consider <strong style={{ color: "var(--foreground)" }}>$1,000 invested today</strong> at 40%/year:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong style={{ color: "var(--foreground)" }}>5 years:</strong> $5,378</li>
              <li><strong style={{ color: "var(--foreground)" }}>10 years:</strong> $28,925</li>
              <li><strong style={{ color: "var(--foreground)" }}>15 years:</strong> $155,568</li>
              <li><strong style={{ color: "var(--foreground)" }}>20 years:</strong> $836,683</li>
            </ul>
            <p>The math shows that <strong style={{ color: "var(--foreground)" }}>starting early matters enormously</strong> — far more than the amount. Someone who invests $500 today will likely outperform someone who invests $5,000 in 5 years. This is especially true with Bitcoin&apos;s halving cycles: each halving historically triggers a new bull market, meaning the best time to accumulate is always before the next halving, not after.</p>
          </div>
        </div>

        {/* FAQ */}
        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "What will Bitcoin be worth in 2030?", a: "Bitcoin price predictions for 2030 vary widely. Bull case scenarios (Cathie Wood/ARK): $1M-$1.5M. Moderate scenarios based on current growth rates: $200,000-$500,000. Bear case: continued sideways or regulatory restrictions keeping it below $100,000. No prediction is reliable; these are speculative projections based on different assumptions." },
              { q: "How is Bitcoin future value calculated?", a: "Bitcoin future value = Current Price × (1 + Annual Growth Rate)^Years. For example, $94,000 growing at 40%/year for 5 years = $94,000 × (1.40)^5 = $94,000 × 5.38 = ~$505,000. This is a simplified projection that does not account for volatility or changing growth rates over time." },
              { q: "Can Bitcoin reach $1 million?", a: "Bitcoin reaching $1 million would require a market cap of approximately $21 trillion — about 1.5x the current US GDP. While technically possible given global M2 money supply of $100+ trillion, it represents a very bullish scenario requiring massive institutional and government adoption. Many credible analysts including ARK Invest consider this plausible by 2030." },
              { q: "What growth rate should I use for Bitcoin projections?", a: "Common growth rate assumptions: Conservative: 20%/year, Moderate: 40%/year, Historical average (2013-2023): ~80%/year, Bull case: 100-150%/year. More conservative rates are more appropriate for long-term planning as growth tends to slow with increasing market cap. Use multiple scenarios rather than relying on a single projection." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Projections only. Not financial advice. Do your own research.</p>
      </div>
    </div>
  );
}
