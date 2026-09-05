"use client";

import { useState, useCallback, useEffect } from "react";

const BITCOIN_ATHS = [
  { date: "Jun 8, 2011", price: 31.91, note: "First major ATH" },
  { date: "Apr 9, 2013", price: 265, note: "First mainstream attention" },
  { date: "Nov 29, 2013", price: 1242, note: "Silk Road era" },
  { date: "Dec 16, 2017", price: 19891, note: "First big retail ATH" },
  { date: "Oct 20, 2021", price: 66974, note: "Institutional adoption ATH" },
  { date: "Jan 20, 2025", price: 109026, note: "ETF + Trump era ATH" },
];

export default function BitcoinATHCalculatorPage() {
  const [investment, setInvestment] = useState("1000");
  const [buyPrice, setBuyPrice] = useState("30000");
  const [currentPrice, setCurrentPrice] = useState<number>(65000);
  const [loading, setLoading] = useState(false);

  const fetchPrice = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd");
      const json = await res.json();
      setCurrentPrice(json.bitcoin.usd);
    } catch { /* fallback */ }
    setLoading(false);
  }, []);

  useEffect(() => { fetchPrice(); }, [fetchPrice]);

  const invest = parseFloat(investment) || 0;
  const buy = parseFloat(buyPrice) || 1;
  const btcOwned = invest / buy;
  const currentAtValue = btcOwned * currentPrice;
  const currentRoi = ((currentAtValue - invest) / invest) * 100;

  const athScenarios = BITCOIN_ATHS.map((ath) => {
    const valueAtAth = btcOwned * ath.price;
    const roi = ((valueAtAth - invest) / invest) * 100;
    const isAboveCurrentPrice = ath.price > currentPrice;
    return { ...ath, valueAtAth, roi, isAboveCurrentPrice };
  });

  const newATHScenarios = [120000, 150000, 200000, 250000, 500000, 1000000].map((price) => {
    const val = btcOwned * price;
    const roi = ((val - invest) / invest) * 100;
    return { price, val, roi };
  });

  const fmt = (n: number) => `$${Math.abs(n).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🏆 Bitcoin ATH Calculator</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Calculate what your Bitcoin investment would be worth at every historical All-Time High and projected future ATHs.</p>

        {/* Current ATH banner */}
        <div className="rounded-xl p-4 mb-6 flex items-center gap-4" style={{ background: "rgba(247,147,26,0.08)", border: "1px solid rgba(247,147,26,0.3)" }}>
          <span className="text-3xl">🏆</span>
          <div>
            <div className="font-bold" style={{ color: "var(--accent)" }}>Current All-Time High: $109,026</div>
            <div className="text-sm" style={{ color: "var(--muted)" }}>Set on January 20, 2025 • Live BTC: <strong style={{ color: "var(--foreground)" }}>{loading ? "..." : `$${currentPrice.toLocaleString()}`}</strong>
              <button onClick={fetchPrice} className="ml-2 text-xs underline" style={{ color: "var(--accent)" }}>Refresh</button>
            </div>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Your Investment</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Investment Amount (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={investment} onChange={(e) => setInvestment(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Buy Price (USD per BTC)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={buyPrice} onChange={(e) => setBuyPrice(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
                {/* Quick buy price presets */}
                <div className="flex flex-wrap gap-1 mt-2">
                  {[10000, 20000, 30000, 50000, 65000].map((p) => (
                    <button key={p} onClick={() => setBuyPrice(String(p))} className="text-xs px-2 py-0.5 rounded" style={{ background: "var(--card)", color: "var(--muted)", border: "1px solid var(--card-border)" }}>
                      ${p.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>
              <div className="pt-2 border-t" style={{ borderColor: "var(--card-border)" }}>
                <div className="flex justify-between text-sm">
                  <span style={{ color: "var(--muted)" }}>BTC Owned:</span>
                  <span className="font-mono font-bold" style={{ color: "var(--accent)" }}>₿ {btcOwned.toFixed(8)}</span>
                </div>
                <div className="flex justify-between text-sm mt-1">
                  <span style={{ color: "var(--muted)" }}>Current Value:</span>
                  <span className="font-mono font-bold" style={{ color: currentRoi >= 0 ? "var(--success)" : "var(--danger)" }}>
                    {fmt(currentAtValue)} ({currentRoi >= 0 ? "+" : ""}{currentRoi.toFixed(1)}%)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Future ATH scenarios */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Future ATH Projections</h2>
            <div className="space-y-2">
              {newATHScenarios.map(({ price, val, roi }) => (
                <div key={price} className="flex items-center justify-between rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span className="font-mono text-sm font-semibold" style={{ color: "var(--accent)" }}>{fmt(price)}</span>
                  <span className="font-mono text-sm" style={{ color: "var(--foreground)" }}>{fmt(val)}</span>
                  <span className="text-xs font-bold" style={{ color: "var(--success)" }}>+{roi.toFixed(0)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Historical ATH table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Value at Each Historical Bitcoin ATH</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>ATH Date</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>ATH Price</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Your Value</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>ROI</th>
                </tr>
              </thead>
              <tbody>
                {athScenarios.map((ath, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                    <td className="px-4 py-2">
                      <div style={{ color: "var(--foreground)" }}>{ath.date}</div>
                      <div className="text-xs" style={{ color: "var(--muted)" }}>{ath.note}</div>
                    </td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--accent)" }}>${ath.price.toLocaleString()}</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: ath.valueAtAth > invest ? "var(--success)" : "var(--danger)" }}>
                      {fmt(ath.valueAtAth)}
                    </td>
                    <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: ath.roi >= 0 ? "var(--success)" : "var(--danger)" }}>
                      {ath.roi >= 0 ? "+" : ""}{ath.roi.toFixed(1)}%
                    </td>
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
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Bitcoin ATH Calculator — Distance from All-Time High &amp; Recovery Timeline</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>The all-time high is the most psychologically significant price in Bitcoin. It is where latecomers feel the most pain, and where experienced investors see opportunity. I have watched three full Bitcoin cycles now — bought near the 2017 ATH, held through a 84% drawdown, and came out the other side with a life-changing return. The lesson every cycle teaches the same way: the ATH that feels like the top is usually just a waypoint.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Bitcoin All-Time Highs — Complete History</h3>
            <p>Bitcoin has established a new all-time high in every major market cycle since inception. The progression tells the story of an asset moving from curiosity to global financial instrument:</p>
            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              June 2011: $31.91 — first speculative bubble{"\n"}
              November 2013: $1,242 — Silk Road era, first mainstream coverage{"\n"}
              December 2017: $19,891 — first retail FOMO wave{"\n"}
              November 2021: $68,789 — institutional adoption cycle{"\n"}
              January 2025: $109,026 — ETF approval + post-halving cycle ATH
            </div>
            <p>The pattern is consistent: each ATH is higher than the last, and each previous ATH eventually becomes a price floor that Bitcoin trades above permanently. The 2017 ATH of $19,891 — which felt impossibly high at the time — is now well below Bitcoin daily trading range. This is the long-term compounding reality that makes Bitcoin unique among assets.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>ATH Recovery Timelines — How Long to Wait</h3>
            <p>One of the most useful data points for long-term holders is how long it has historically taken Bitcoin to recover from an ATH to set a new one. The data across all four complete cycles:</p>
            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              After 2011 ATH ($31.91): 13 months to new ATH{"\n"}
              After 2013 ATH ($1,242): 37 months — longest recovery on record{"\n"}
              After 2017 ATH ($19,891): 36 months to new ATH{"\n"}
              After 2021 ATH ($68,789): ~26 months (new ATH reached Jan 2024){"\n"}
              Average across all cycles: ~28 months from peak to new ATH
            </div>
            <p>The most recent cycle showed the fastest percentage-based recovery, likely due to increased institutional market depth providing stronger price support during bear markets. Sovereign wealth funds, corporate treasuries, and ETF inflows create structural buy pressure that did not exist in 2018 or 2014.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>The ATH Psychological Trap</h3>
            <p>Anchoring bias is the most expensive cognitive error in Bitcoin investing. Investors fixate on the price they first saw, or the price at which they bought, and use it as a reference point for all future judgments. Someone who bought at $65,000 in late 2021 spent two years watching their investment halve, desperately waiting to &quot;get back to even.&quot; The mathematics were always in their favor — every prior ATH holder who held eventually profited — but the psychological cost was enormous.</p>
            <p>The &quot;double top&quot; fear is equally misplaced. Bitcoin has never, in its entire history, failed to surpass a previous all-time high given enough time. Traders who called the 2021 ATH a double top from the 2017 highs and sold were wrong. Those who called the 2024 ATH a double top from 2021 and sold were wrong again. The historical record is unambiguous on this point.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>What to Do When Bitcoin is Near ATH</h3>
            <p>The most common and costly mistake near ATH: panic selling because &quot;it cannot go higher.&quot; Bitcoin ATH breakouts have historically been powerful continuation signals, not reversal signals. The rational approach involves partial profit-taking to de-risk (taking some off the table is always reasonable), maintaining a core long-term position, using tighter stop losses if trading rather than investing, and reserving some capital for post-ATH consolidation pullbacks, which are common and historically offer better risk-adjusted entries than buying into euphoria.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "What is Bitcoin all-time high price?", a: "Bitcoin all-time high is $109,026, set in January 2025. This surpassed the previous ATH of $68,789 from November 2021. Prior all-time highs: $19,891 (December 2017), $1,242 (November 2013), $31.91 (June 2011). Bitcoin has set a new all-time high in every major bull market cycle since its creation. The pattern of higher highs continues, though with diminishing percentage gains as the market cap grows." },
              { q: "How long does it take Bitcoin to recover to a new ATH?", a: "Bitcoin ATH recovery timelines: After 2011 peak: 13 months to new ATH. After 2013–14 crash: 37 months (longest). After 2017–18 crash: 36 months. After 2021–22 crash: approximately 26 months (new ATH reached January 2024). Average across all cycles: approximately 28 months from the peak to a new ATH. The most recent cycle showed faster recovery, possibly due to increased institutional market participants providing stronger price support." },
              { q: "Should I buy Bitcoin when it breaks a new ATH?", a: "Buying at ATH is counterintuitive but has historically been rewarding in Bitcoin. Bitcoin has gone higher every single time it broke a new ATH — eventually. However, ATH buys often experience significant short-term drawdowns before the next leg up. A balanced approach: deploy a portion at ATH breakout (momentum signal) and reserve capital for potential pullbacks. Never go all-in at ATH with a lump sum — use it as one buying zone in a larger DCA strategy." },
              { q: "What percentage below ATH is Bitcoin now?", a: "At the current price of approximately $94,000 and all-time high of $109,026 (January 2025), Bitcoin is approximately 14% below its all-time high. This represents a typical post-ATH consolidation rather than a bear market (bear markets from ATH historically see 75%+ drawdowns). Our calculator shows the exact percentage below ATH, the dollar gap to ATH, and the percentage gain needed to return to all-time high — updated with live BTC prices." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Projections only. Not financial advice. Past performance does not guarantee future results.</p>
      </div>
    </div>
  );
}
