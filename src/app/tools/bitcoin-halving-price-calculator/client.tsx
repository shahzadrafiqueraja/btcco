"use client";

import { useState } from "react";

// Bitcoin post-halving historical data
const HALVINGS = [
  { number: 1, date: "Nov 28, 2012", prePrice: 12, peakPrice: 1242, peakDate: "Dec 2013", multiplier: 103.5, daysToAtH: 368 },
  { number: 2, date: "Jul 9, 2016", prePrice: 650, peakPrice: 19891, peakDate: "Dec 2017", multiplier: 30.6, daysToAtH: 526 },
  { number: 3, date: "May 11, 2020", prePrice: 8500, peakPrice: 68789, peakDate: "Nov 2021", multiplier: 8.1, daysToAtH: 549 },
  { number: 4, date: "Apr 20, 2024", prePrice: 63000, peakPrice: 109026, peakDate: "Jan 2025 (so far)", multiplier: 1.73, daysToAtH: 275 },
];

// Projected next halving
const NEXT_HALVING = { number: 5, date: "Apr 2028", estimatedPrePrice: 94000 };

export default function HalvingPriceCalculatorPage() {
  const [currentPrice, setCurrentPrice] = useState("94000");
  const [customMultiplier, setCustomMultiplier] = useState("");
  const [holdings, setHoldings] = useState("0.1");

  const price = parseFloat(currentPrice) || 94000;
  const btc = parseFloat(holdings) || 0;

  // Historical average multiplier (diminishing returns)
  const avg3CycleMultiplier = ((HALVINGS[0].multiplier + HALVINGS[1].multiplier + HALVINGS[2].multiplier) / 3);
  const avg2CycleMultiplier = ((HALVINGS[1].multiplier + HALVINGS[2].multiplier) / 2);

  const scenarios = [
    { label: "Conservative (3x)", multiplier: 3, description: "Diminishing returns, large market cap" },
    { label: "Moderate (5x)", multiplier: 5, description: "Similar to 2020 cycle magnitude" },
    { label: "Bull Case (8x)", multiplier: 8, description: "Matches 2020 halving cycle exactly" },
    { label: "Optimistic (15x)", multiplier: 15, description: "Midpoint of last 2 cycles" },
    { label: "Historical Avg (3-cycle)", multiplier: Math.round(avg3CycleMultiplier), description: `${avg3CycleMultiplier.toFixed(1)}x average of first 3 halvings` },
    { label: "Custom", multiplier: parseFloat(customMultiplier) || 0, description: "Your own multiplier" },
  ];

  const fmt = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>⏳ Bitcoin Post-Halving Price Calculator</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Every Bitcoin halving has historically been followed by a massive price increase. Calculate potential post-halving prices based on historical multipliers. No sign-up needed.</p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Your Setup</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Current / Entry Price (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={currentPrice} onChange={e => setCurrentPrice(e.target.value)} className="flex-1 bg-transparent outline-none font-mono text-lg" style={{ color: "var(--foreground)" }} />
                </div>
              </div>
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>BTC Holdings</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>₿</span>
                  <input type="number" value={holdings} onChange={e => setHoldings(e.target.value)} step="0.0001" className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Custom multiplier (optional)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <input type="number" value={customMultiplier} onChange={e => setCustomMultiplier(e.target.value)} placeholder="e.g. 4" className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                  <span style={{ color: "var(--accent)" }}>x</span>
                </div>
              </div>
              <div className="rounded-lg p-3 text-sm" style={{ background: "rgba(247,147,26,0.08)", border: "1px solid rgba(247,147,26,0.3)" }}>
                <div className="font-semibold mb-1" style={{ color: "var(--accent)" }}>Next Halving: April 2028</div>
                <div style={{ color: "var(--muted)" }}>Block 1,050,000 — reward drops from 3.125 to 1.5625 BTC per block</div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-3">
            {scenarios.filter(s => s.multiplier > 0).map((s, i) => {
              const targetPrice = price * s.multiplier;
              const portfolioValue = btc * targetPrice;
              const gain = portfolioValue - btc * price;
              return (
                <div key={i} className="rounded-xl p-4" style={{ background: i === 0 ? "var(--card)" : i === 2 ? "rgba(247,147,26,0.08)" : "var(--card)", border: `1px solid ${i === 2 ? "var(--accent)" : "var(--card-border)"}` }}>
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-semibold text-sm" style={{ color: i === 2 ? "var(--accent)" : "var(--foreground)" }}>{s.label}</div>
                      <div className="text-xs" style={{ color: "var(--muted)" }}>{s.description}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono font-bold" style={{ color: i === 2 ? "var(--accent)" : "var(--foreground)" }}>{fmt(targetPrice)}</div>
                      {btc > 0 && <div className="text-xs font-semibold" style={{ color: "var(--success)" }}>+{fmt(gain)}</div>}
                    </div>
                  </div>
                  {btc > 0 && (
                    <div className="mt-2 text-xs flex justify-between pt-2 border-t" style={{ borderColor: "var(--card-border)" }}>
                      <span style={{ color: "var(--muted)" }}>Your ₿{btc} worth:</span>
                      <span className="font-mono font-bold" style={{ color: "var(--success)" }}>{fmt(portfolioValue)}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Historical halving table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Every Bitcoin Halving — Historical Data</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Halving #</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Pre-Halving Price</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Cycle ATH</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Multiplier</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Days to ATH</th>
                </tr>
              </thead>
              <tbody>
                {HALVINGS.map((h, i) => (
                  <tr key={h.number} style={{ background: i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                    <td className="px-4 py-3">
                      <div className="font-medium" style={{ color: "var(--foreground)" }}>Halving #{h.number}</div>
                      <div className="text-xs" style={{ color: "var(--muted)" }}>{h.date}</div>
                    </td>
                    <td className="px-4 py-3 text-right font-mono" style={{ color: "var(--muted)" }}>{fmt(h.prePrice)}</td>
                    <td className="px-4 py-3 text-right font-mono" style={{ color: "var(--accent)" }}>
                      <div>{fmt(h.peakPrice)}</div>
                      <div className="text-xs" style={{ color: "var(--muted)" }}>{h.peakDate}</div>
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-bold" style={{ color: "var(--success)" }}>{h.multiplier}x</td>
                    <td className="px-4 py-3 text-right font-mono" style={{ color: "var(--foreground)" }}>{h.daysToAtH} days</td>
                  </tr>
                ))}
                {/* Next halving projection */}
                <tr style={{ background: "rgba(247,147,26,0.08)", borderBottom: "1px solid var(--card-border)" }}>
                  <td className="px-4 py-3">
                    <div className="font-medium" style={{ color: "var(--accent)" }}>Halving #5 (next)</div>
                    <div className="text-xs" style={{ color: "var(--muted)" }}>{NEXT_HALVING.date} (est.)</div>
                  </td>
                  <td className="px-4 py-3 text-right font-mono" style={{ color: "var(--muted)" }}>~{fmt(price)}</td>
                  <td className="px-4 py-3 text-right font-mono" style={{ color: "var(--accent)" }}>
                    <div>{fmt(price * 5)} (5x est.)</div>
                    <div className="text-xs" style={{ color: "var(--muted)" }}>2028-2029 (projected)</div>
                  </td>
                  <td className="px-4 py-3 text-right font-mono" style={{ color: "var(--muted)" }}>?</td>
                  <td className="px-4 py-3 text-right font-mono" style={{ color: "var(--muted)" }}>~400-600?</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Bitcoin Halving Price Calculator — Post-Halving Returns &amp; Cycle Projections</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>The halving is Bitcoin most reliable recurring event. Four times it has cut supply. Four times the price eventually responded dramatically. The question is not whether price rises — history is unambiguous on that. The question is when and by how much. And crucially, whether the pattern can continue as Bitcoin market cap grows into the hundreds of billions and eventually trillions.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Post-Halving Price Performance — All 4 Halvings</h3>
            <p>The historical record across all four halvings shows a consistent pattern of price appreciation followed by a cycle peak, followed by a significant correction. Returns are diminishing in percentage terms but increasing in absolute dollar amounts:</p>
            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              1st halving (Nov 2012, $12.35 pre-halving price):{"\n"}
              → Peak: $1,242 (Nov 2013) · +9,300% · 103.5x multiplier{"\n"}
              {"\n"}
              2nd halving (Jul 2016, $650 pre-halving price):{"\n"}
              → Peak: $19,891 (Dec 2017) · +2,890% · 30.6x multiplier{"\n"}
              {"\n"}
              3rd halving (May 2020, $8,500 pre-halving price):{"\n"}
              → Peak: $68,789 (Nov 2021) · +688% · 8.1x multiplier{"\n"}
              {"\n"}
              4th halving (Apr 2024, $63,800 pre-halving price):{"\n"}
              → Peak so far: $109,026 (Jan 2025) · +71% · cycle ongoing
            </div>
            <p>The diminishing percentage returns are mathematically inevitable: a 100x move requires the Bitcoin market to grow by 100 times its starting size. As market cap grows, the absolute amount of new capital required for each percentage gain increases. The 1st halving starting from a $100M market cap could achieve 9,000%+. Starting from a $1 trillion+ market cap, even a 5x move represents $4–5 trillion of new capital flowing in — still plausible but requiring global institutional adoption at unprecedented scale.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Why the Halving Affects Price</h3>
            <p>The mechanism is straightforward but often misunderstood. Before the 4th halving, miners collectively received 900 BTC per day in new block rewards. After the halving, that dropped to 450 BTC per day. Miners sell a significant portion of their rewards to cover electricity and operational costs. When their revenue is cut in half, sell pressure from miners is reduced — and this happens precisely when the market is entering the period of heightened attention that the halving narrative generates.</p>
            <p>The full price effect takes 6–18 months to materialize. Markets partially price in the halving before it happens, but the sustained demand absorption of reduced supply plays out gradually as new investors enter the market drawn by the narrative and as the reduced daily sell pressure from miners compounds over months. The narrative effect is also real — halving events generate significant media coverage that introduces new buyers to Bitcoin.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Projecting the Next Cycle (5th Halving, April 2028)</h3>
            <p>The 5th halving will occur at approximately block 1,050,000 in April 2028, reducing the block reward from 3.125 to 1.5625 BTC. Annual new Bitcoin issuance will fall from approximately 164,250 BTC/year to 82,125 BTC/year. Using the historical diminishing returns model applied to a starting price of ~$94,000:</p>
            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              Conservative (3x from pre-halving price): ~$282,000/BTC{"\n"}
              Moderate (5x): ~$470,000/BTC{"\n"}
              Bull case (8x, matching 2020 cycle): ~$752,000/BTC{"\n"}
              {"\n"}
              These are scenario ranges, not predictions.{"\n"}
              Actual outcome depends on macro, regulation, and adoption.
            </div>
            <p>Important caveat: each cycle is shaped by external factors that no model can predict. The 2020 cycle was amplified by COVID-era money printing and institutional FOMO. The 2024 cycle was amplified by ETF approval. The 2028 cycle will have its own catalysts and headwinds. Use these projections as thinking frameworks, not investment targets.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "What happens to Bitcoin price after halving?", a: "Historically, Bitcoin price has increased significantly within 12–18 months after each halving event. The 2012 halving preceded a +9,300% gain. The 2016 halving preceded a +2,890% gain. The 2020 halving preceded a +688% gain. Returns are diminishing in percentage terms as Bitcoin market cap grows, but increasing in absolute dollar terms. The mechanism: halving reduces daily new supply from miners while demand continues growing, creating a supply squeeze that eventually drives prices higher." },
              { q: "When is the next Bitcoin halving?", a: "The next (5th) Bitcoin halving is expected in April 2028, when the block reward will decrease from 3.125 to 1.5625 BTC per block. Bitcoin produces approximately 144 blocks per day targeting 10 minutes between blocks. Halvings occur every 210,000 blocks. The exact date shifts based on actual block production speed — sometimes blocks arrive faster or slower than the 10-minute target. Use our live countdown tool for the most current estimate." },
              { q: "What is the Bitcoin halving and why does it matter?", a: "Bitcoin halving is a programmed event that reduces the mining block reward by exactly 50% every 210,000 blocks (approximately 4 years). Satoshi Nakamoto designed this deflationary mechanism to enforce Bitcoin fixed supply cap of 21 million coins. Each halving reduces the rate of new Bitcoin creation: from 50 BTC/block at launch, to 25, to 12.5, to 6.25, to 3.125 (current). This predictable, transparent, and unchangeable supply schedule is fundamentally different from fiat currencies where central banks can print unlimited money." },
              { q: "How many Bitcoin halvings have there been?", a: "There have been 4 Bitcoin halvings in total: 1st halving (November 2012): block reward went from 50 to 25 BTC. 2nd halving (July 2016): 25 to 12.5 BTC. 3rd halving (May 2020): 12.5 to 6.25 BTC. 4th halving (April 2024): 6.25 to 3.125 BTC (current reward). There will be approximately 29 more halvings through around 2140, when the final small fraction of a Bitcoin will be mined and the block reward becomes negligibly small." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Historical patterns do not guarantee future results. Not financial advice.</p>
      </div>
    </div>
  );
}
