"use client";

import { useState } from "react";

// S2F historical data
const S2F_HISTORY = [
  { period: "Pre-2012", s2f: 11, modelPrice: 0.5, actualPrice: 6, halving: "1st halving (Nov 2012)" },
  { period: "2012-2016", s2f: 22, modelPrice: 11, actualPrice: 650, halving: "2nd halving (Jul 2016)" },
  { period: "2016-2020", s2f: 54, modelPrice: 368, actualPrice: 8500, halving: "3rd halving (May 2020)" },
  { period: "2020-2024", s2f: 111, modelPrice: 55000, actualPrice: 68789, halving: "4th halving (Apr 2024)" },
  { period: "2024-2028", s2f: 227, modelPrice: 288000, actualPrice: null, halving: "5th halving (Apr 2028)" },
  { period: "2028-2032", s2f: 450, modelPrice: 1000000, actualPrice: null, halving: "6th halving (~2032)" },
];

// PlanB's S2F formula: ln(price) = 3.31819 * ln(S2F) + 14.9
function s2fModelPrice(s2f: number): number {
  return Math.exp(3.31819 * Math.log(s2f) + 14.9);
}

// Current supply and production
const CURRENT_SUPPLY = 19_850_000;
const ANNUAL_PRODUCTION_POST_4TH = 328500; // 3.125 BTC/block * 144 * 365 ≈ 164,250 per 6 months... 
// Actually: 3.125 * 144 * 365 = 164,250 BTC/year
const ANNUAL_PRODUCTION = 164250;
const CURRENT_S2F = CURRENT_SUPPLY / ANNUAL_PRODUCTION;

export default function StockToFlowPage() {
  const [holdings, setHoldings] = useState("0.1");
  const [currentPrice] = useState(94000);

  const btc = parseFloat(holdings) || 0;
  const modelPriceNow = s2fModelPrice(CURRENT_S2F);
  const modelValue = btc * modelPriceNow;
  const currentValue = btc * currentPrice;
  const premiumDiscount = ((currentPrice - modelPriceNow) / modelPriceNow) * 100;

  const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🔮 Bitcoin Stock-to-Flow (S2F) Calculator</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Calculate Bitcoin&apos;s fair value using the Stock-to-Flow model by PlanB. See historical accuracy and projected prices for each halving cycle.</p>

        {/* Current S2F stats */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {[
            { label: "Current S2F Ratio", value: CURRENT_S2F.toFixed(1), sub: `${fmt(CURRENT_SUPPLY)} BTC supply / ${fmt(ANNUAL_PRODUCTION)} annual`, color: "var(--accent)" },
            { label: "S2F Model Price", value: `$${fmt(modelPriceNow)}`, sub: "PlanB formula output", color: "var(--foreground)" },
            { label: "Current vs Model", value: `${premiumDiscount > 0 ? "+" : ""}${premiumDiscount.toFixed(0)}%`, sub: currentPrice < modelPriceNow ? "📉 Below model (undervalued?)" : "📈 Above model (overvalued?)", color: premiumDiscount < 0 ? "var(--success)" : "var(--danger)" },
          ].map(s => (
            <div key={s.label} className="rounded-xl p-4 text-center" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="text-xs mb-1" style={{ color: "var(--muted)" }}>{s.label}</div>
              <div className="text-2xl font-bold font-mono" style={{ color: s.color }}>{s.value}</div>
              <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Portfolio calc */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Your Portfolio at S2F Price</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Your BTC Holdings</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>₿</span>
                  <input type="number" value={holdings} onChange={e => setHoldings(e.target.value)} step="0.0001" className="flex-1 bg-transparent outline-none font-mono text-lg" style={{ color: "var(--foreground)" }} />
                </div>
              </div>
              <div className="space-y-2 text-sm">
                {[
                  { label: "Current value", value: `$${fmt(currentValue)}` },
                  { label: "S2F model value (now)", value: `$${fmt(modelValue)}`, accent: true },
                  { label: "2028 cycle S2F value", value: `$${fmt(btc * s2fModelPrice(227))}`, green: true },
                  { label: "2032 cycle S2F value", value: `$${fmt(btc * s2fModelPrice(450))}`, green: true },
                ].map(({ label, value, accent, green }) => (
                  <div key={label} className="flex justify-between py-1.5 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-bold" style={{ color: accent ? "var(--accent)" : green ? "var(--success)" : "var(--foreground)" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Next halving countdown info */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Halving Schedule &amp; S2F Evolution</h2>
            <div className="space-y-3">
              {[
                { halving: "5th (Apr 2028)", newS2F: 227, reward: "1.5625 BTC", modelP: s2fModelPrice(227), current: false },
                { halving: "6th (~2032)", newS2F: 450, reward: "0.78125 BTC", modelP: s2fModelPrice(450), current: false },
                { halving: "7th (~2036)", newS2F: 890, reward: "0.39 BTC", modelP: s2fModelPrice(890), current: false },
              ].map(h => (
                <div key={h.halving} className="rounded-lg p-3 text-sm" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <div className="flex justify-between mb-1">
                    <span className="font-semibold" style={{ color: "var(--foreground)" }}>{h.halving}</span>
                    <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>S2F: {h.newS2F}</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: "var(--muted)" }}>Block reward: {h.reward}</span>
                    <span className="font-bold" style={{ color: "var(--success)" }}>${fmt(h.modelP)} model</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Historical accuracy table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>S2F Model vs Actual Bitcoin Price — Historical Accuracy</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Cycle</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>S2F Ratio</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Model Price</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Actual ATH</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Accuracy</th>
                </tr>
              </thead>
              <tbody>
                {S2F_HISTORY.map((row, i) => {
                  const accuracy = row.actualPrice
                    ? ((row.actualPrice - row.modelPrice) / row.modelPrice) * 100
                    : null;
                  return (
                    <tr key={row.period} style={{ background: row.actualPrice === null ? "rgba(247,147,26,0.08)" : i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                      <td className="px-4 py-3">
                        <div className="font-medium" style={{ color: row.actualPrice === null ? "var(--accent)" : "var(--foreground)" }}>{row.period}</div>
                        <div className="text-xs" style={{ color: "var(--muted)" }}>{row.halving}</div>
                      </td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--muted)" }}>{row.s2f}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--accent)" }}>${fmt(row.modelPrice)}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--success)" }}>
                        {row.actualPrice ? `$${fmt(row.actualPrice)}` : "Future"}
                      </td>
                      <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: accuracy === null ? "var(--muted)" : Math.abs(accuracy) < 50 ? "var(--success)" : "var(--danger)" }}>
                        {accuracy === null ? "Pending" : `${accuracy > 0 ? "+" : ""}${accuracy.toFixed(0)}%`}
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
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Bitcoin Stock-to-Flow Model — Scarcity, PlanB, and What S2F Actually Predicts</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>S2F is the most controversial and most discussed Bitcoin price model in existence. I have followed PlanB since 2019, watched the model hit within 25% of its cycle target, then watched it miss spectacularly when S2FX predicted $288,000 for the 2020-21 cycle. Here is an honest assessment of what it gets right, what it gets wrong, and how to actually use it without deluding yourself.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>What Stock-to-Flow Measures</h3>
            <p>Stock-to-Flow is a commodity scarcity model. &quot;Stock&quot; is the total existing supply of a commodity — all the Bitcoin ever mined that still exists. &quot;Flow&quot; is the annual new production — the new Bitcoin created by miners each year. Divide stock by flow and you get the S2F ratio: how many years it would take to double the existing supply at current production rates.</p>
            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              <div className="mb-1">S2F = Total Supply (Stock) ÷ Annual New Production (Flow)</div>
              <div className="mb-1">Bitcoin (post-2024 halving): ~19,850,000 ÷ 164,250 = S2F ~120.9</div>
              <div className="mb-1">Gold:   S2F ~62  (62 years to double supply at current mining)</div>
              <div>Silver: S2F ~22  (22 years to double supply)</div>
            </div>
            <p>Bitcoin at S2F 120.9 is now approximately twice as scarce as gold by this metric. After the 5th halving in 2028 (block reward drops to 1.5625 BTC), the annual flow halves again, pushing Bitcoin&apos;s S2F ratio toward ~450 — entering mathematically uncharted territory for any asset in human history.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>The S2F Model History</h3>
            <p>The Bitcoin S2F model was created by a pseudonymous Dutch investor and former institutional money manager known as PlanB (@100trillionUSD on X/Twitter) and published in March 2019 in a paper titled &quot;Modeling Bitcoin Value with Scarcity.&quot; The original model applied regression analysis across Bitcoin&apos;s price history relative to its changing S2F ratio and found a remarkably tight correlation. The paper spread rapidly through the Bitcoin community and became one of the most-read analyses in the space. PlanB later extended it into the S2FX (cross-asset) model, which incorporated gold and silver data points to project $288,000 for the 2020-2024 cycle. The original S2F model was directionally correct: it predicted $55,000+ for the cycle, and BTC hit $68,789 in November 2021. The S2FX extension predicted $288,000 for that same cycle — a level BTC never reached.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>How to Read the S2F Chart</h3>
            <p>The S2F chart plots model price versus actual price over time. The model price is the output of PlanB&apos;s formula — ln(price) = 3.31819 × ln(S2F) + 14.9 — which produces a smooth curve that steps up with each halving. The actual price oscillates wildly around this curve. When Bitcoin trades significantly below the model price, historically this has represented undervaluation by S2F metrics. When Bitcoin trades significantly above the model price (as in late 2017 and late 2021), this has indicated overvaluation and has often preceded corrections. The current S2F model price, calculated using the formula above with today&apos;s ratio of approximately 120.9, sits in the range shown in the calculator above. If Bitcoin is below that value, the model calls it undervalued. For the 2024-2028 cycle, S2F model targets range from $200,000 to $300,000 depending on which version of the model you use.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Criticism and Limitations — An Honest Take</h3>
            <p>S2F ignores the demand side of the equation entirely. Supply scarcity is a necessary condition for high value, but it is not sufficient — demand must exist for that scarcity to translate into price. The model cannot predict regulatory bans, exchange collapses, macro rate cycles, or shifts in institutional appetite. The self-fulfilling prophecy criticism has merit: many traders buy Bitcoin because the S2F model says it should be worth more, not because of independent demand analysis. This creates reflexivity that may inflate price toward model targets, then collapse when believers lose confidence. PlanB himself acknowledged after the 2022 miss that the model may need revision for future cycles. My honest take: S2F is a genuinely useful framework for understanding Bitcoin&apos;s monetary policy and thinking about scarcity-driven value. As a precise price prediction tool, treat its targets as one scenario in a range of possibilities, not as a certainty.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "What is the Bitcoin Stock-to-Flow model?", a: `Stock-to-Flow (S2F) is a valuation model that measures an asset's scarcity by dividing its existing supply (stock) by its annual new production (flow). For Bitcoin after the 2024 halving: S2F = ~19.85M BTC ÷ 164,250 BTC/year = approximately ${CURRENT_S2F.toFixed(1)}. For comparison, gold's S2F is ~62. A higher S2F ratio indicates greater scarcity — it would take longer to significantly inflate the supply. Bitcoin is now mathematically twice as scarce as gold by this metric.` },
              { q: "Who created the Bitcoin Stock-to-Flow model?", a: "The Bitcoin S2F model was created by the pseudonymous Dutch investor and former institutional money manager known as PlanB (@100trillionUSD on X/Twitter) and published in March 2019. PlanB applied scarcity modeling frameworks previously used for commodities like gold and silver to Bitcoin. Their paper \"Modeling Bitcoin Value with Scarcity\" became one of the most-read and most-debated Bitcoin analyses ever published, generating significant academic and investment community discussion." },
              { q: "How accurate is the Bitcoin S2F model?", a: "The S2F model has been directionally accurate but imprecise in its specific predictions. Successes: it correctly predicted Bitcoin would reach the $50,000-$100,000 range in the 2020-21 bull cycle (BTC hit $68,789). Failures: its cross-asset model (S2FX) predicted $288,000 for the 2020-24 cycle — never reached. The model failed to predict the 2021-22 bear market timing. Most serious analysts now view S2F as an interesting scarcity framework rather than a reliable price predictor." },
              { q: "What does the S2F model predict for Bitcoin in 2025-2028?", a: "PlanB's current models suggest $200,000-$288,000 per BTC for the 2024-2028 cycle based on post-4th-halving S2F ratios. After the 5th halving in 2028 (S2F ratio approaching 450), longer-term models project $1,000,000+. These are mathematical model outputs based on the assumption that scarcity drives price — they are not guaranteed targets. Multiple other factors including regulation, macro conditions, and adoption rates influence actual Bitcoin price independent of supply mechanics." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ S2F is a mathematical model, not a price guarantee. Not financial advice.</p>
      </div>
    </div>
  );
}
