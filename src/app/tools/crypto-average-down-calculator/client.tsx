"use client";

import { useState } from "react";

interface Purchase { id: number; invested: string; price: string; }

export default function AverageDownPage() {
  const [purchases, setPurchases] = useState<Purchase[]>([
    { id: 1, invested: "1000", price: "70000" },
    { id: 2, invested: "500", price: "55000" },
  ]);
  const [currentPrice, setCurrentPrice] = useState("94000");
  const [targetAvg, setTargetAvg] = useState("");
  const [targetBuyAmount, setTargetBuyAmount] = useState("1000");
  const [nextId, setNextId] = useState(3);

  const addPurchase = () => {
    if (purchases.length < 10) {
      setPurchases(p => [...p, { id: nextId, invested: "", price: "" }]);
      setNextId(n => n + 1);
    }
  };

  const removePurchase = (id: number) => {
    if (purchases.length > 1) setPurchases(p => p.filter(x => x.id !== id));
  };

  const updatePurchase = (id: number, field: keyof Purchase, value: string) => {
    setPurchases(p => p.map(x => x.id === id ? { ...x, [field]: value } : x));
  };

  // Calculations
  const validPurchases = purchases.filter(p => parseFloat(p.invested) > 0 && parseFloat(p.price) > 0);
  const totalInvested = validPurchases.reduce((s, p) => s + parseFloat(p.invested), 0);
  const totalBTC = validPurchases.reduce((s, p) => s + parseFloat(p.invested) / parseFloat(p.price), 0);
  const avgCostBasis = totalBTC > 0 ? totalInvested / totalBTC : 0;

  const curPrice = parseFloat(currentPrice) || 0;
  const currentValue = totalBTC * curPrice;
  const pnl = currentValue - totalInvested;
  const pnlPct = totalInvested > 0 ? (pnl / totalInvested) * 100 : 0;

  // Target average calculator
  const tAvg = parseFloat(targetAvg) || 0;
  const tBuy = parseFloat(targetBuyAmount) || 0;
  let neededBuyUSD = 0;
  let newAvgAfterBuy = avgCostBasis;
  if (tAvg > 0 && tAvg < avgCostBasis && curPrice < avgCostBasis) {
    // Formula: (totalInvested + X) / (totalBTC + X/curPrice) = tAvg
    // X = tAvg*totalBTC - totalInvested) / (1 - tAvg/curPrice)
    neededBuyUSD = (tAvg * totalBTC - totalInvested) / (1 - tAvg / curPrice);
  }
  if (tBuy > 0 && curPrice > 0) {
    const newBTC = totalBTC + tBuy / curPrice;
    const newInvested = totalInvested + tBuy;
    newAvgAfterBuy = newBTC > 0 ? newInvested / newBTC : avgCostBasis;
  }

  const fmt = (n: number, dec = 2) => n.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  const isProfitable = pnl >= 0;
  const breakEvenDist = curPrice > 0 ? ((avgCostBasis - curPrice) / curPrice) * 100 : 0;

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>📉 Crypto Average Down Calculator</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Calculate your true cost basis across multiple crypto purchases. Find your break-even price and see your real P&L. Koinly charges $199/year for this — it&apos;s free here.</p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Purchases input */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Your Purchases</h2>
              <button onClick={addPurchase} disabled={purchases.length >= 10} className="text-xs px-3 py-1 rounded-lg font-medium" style={{ background: "var(--accent)", color: "#000" }}>
                + Add Purchase
              </button>
            </div>
            <div className="space-y-3">
              {purchases.map((p, i) => (
                <div key={p.id} className="rounded-lg p-3" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium" style={{ color: "var(--muted)" }}>Purchase #{i + 1}</span>
                    {purchases.length > 1 && (
                      <button onClick={() => removePurchase(p.id)} className="text-xs" style={{ color: "var(--danger)" }}>✕ Remove</button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs mb-1" style={{ color: "var(--muted)" }}>Invested ($)</label>
                      <div className="flex items-center gap-1 rounded px-2 py-1.5" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
                        <span className="text-xs" style={{ color: "var(--accent)" }}>$</span>
                        <input type="number" value={p.invested} onChange={e => updatePurchase(p.id, "invested", e.target.value)} className="flex-1 bg-transparent outline-none font-mono text-sm" style={{ color: "var(--foreground)" }} placeholder="1000" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs mb-1" style={{ color: "var(--muted)" }}>BTC Price ($)</label>
                      <div className="flex items-center gap-1 rounded px-2 py-1.5" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
                        <span className="text-xs" style={{ color: "var(--accent)" }}>$</span>
                        <input type="number" value={p.price} onChange={e => updatePurchase(p.id, "price", e.target.value)} className="flex-1 bg-transparent outline-none font-mono text-sm" style={{ color: "var(--foreground)" }} placeholder="65000" />
                      </div>
                    </div>
                  </div>
                  {parseFloat(p.invested) > 0 && parseFloat(p.price) > 0 && (
                    <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>
                      = ₿{(parseFloat(p.invested) / parseFloat(p.price)).toFixed(8)} BTC
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t" style={{ borderColor: "var(--card-border)" }}>
              <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Current BTC Price ($)</label>
              <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                <span style={{ color: "var(--accent)" }}>$</span>
                <input type="number" value={currentPrice} onChange={e => setCurrentPrice(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {/* Break-even */}
            <div className="rounded-xl p-5 text-center" style={{ background: "var(--card)", border: `2px solid ${isProfitable ? "var(--success)" : "var(--danger)"}` }}>
              <div className="text-xs uppercase tracking-widest mb-1" style={{ color: "var(--muted)" }}>Your Break-Even / Cost Basis</div>
              <div className="text-4xl font-bold font-mono" style={{ color: "var(--accent)" }}>${fmt(avgCostBasis, 0)}</div>
              <div className="text-sm mt-1" style={{ color: isProfitable ? "var(--success)" : "var(--danger)" }}>
                {isProfitable ? `✅ You're ${fmt(Math.abs(breakEvenDist), 1)}% in profit` : `📉 Need ${fmt(Math.abs(breakEvenDist), 1)}% more to break even`}
              </div>
            </div>

            {/* P&L stats */}
            <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="space-y-2 text-sm">
                {[
                  { label: "Total Invested", value: `$${fmt(totalInvested)}` },
                  { label: "Total BTC", value: `₿${totalBTC.toFixed(8)}` },
                  { label: "Avg Cost Basis", value: `$${fmt(avgCostBasis, 0)}`, accent: true },
                  { label: "Current Value", value: `$${fmt(currentValue)}` },
                  { label: "Unrealized P&L", value: `${pnl >= 0 ? "+" : ""}$${fmt(pnl)}`, green: pnl >= 0, red: pnl < 0 },
                  { label: "ROI", value: `${pnlPct >= 0 ? "+" : ""}${fmt(pnlPct, 1)}%`, green: pnlPct >= 0, red: pnlPct < 0 },
                ].map(({ label, value, accent, green, red }) => (
                  <div key={label} className="flex justify-between py-1.5 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-semibold" style={{ color: accent ? "var(--accent)" : green ? "var(--success)" : red ? "var(--danger)" : "var(--foreground)" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Break-even visual bar */}
            {avgCostBasis > 0 && curPrice > 0 && (
              <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
                <div className="text-xs mb-2 font-medium" style={{ color: "var(--muted)" }}>CURRENT PRICE vs BREAK-EVEN</div>
                <div className="relative h-4 rounded-full overflow-hidden" style={{ background: "var(--background)" }}>
                  <div className="absolute h-full rounded-full" style={{ width: `${Math.min(100, (curPrice / Math.max(curPrice, avgCostBasis)) * 100)}%`, background: isProfitable ? "var(--success)" : "var(--danger)" }} />
                </div>
                <div className="flex justify-between text-xs mt-1" style={{ color: "var(--muted)" }}>
                  <span style={{ color: "var(--danger)" }}>$0</span>
                  <span style={{ color: "var(--foreground)" }}>Break-even: ${fmt(avgCostBasis, 0)}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Average down calculator */}
        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>📊 Average Down / Target Average Calculator</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Target average cost (USD)</label>
              <div className="flex items-center gap-2 rounded-lg px-3 py-2 mb-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                <span style={{ color: "var(--accent)" }}>$</span>
                <input type="number" value={targetAvg} onChange={e => setTargetAvg(e.target.value)} placeholder={`< $${fmt(avgCostBasis, 0)}`} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
              </div>
              {tAvg > 0 && neededBuyUSD > 0 && (
                <div className="text-sm p-3 rounded-lg" style={{ background: "rgba(247,147,26,0.1)", border: "1px solid rgba(247,147,26,0.3)" }}>
                  Buy <strong style={{ color: "var(--accent)" }}>${fmt(neededBuyUSD)}</strong> more at <strong style={{ color: "var(--accent)" }}>${fmt(curPrice, 0)}</strong> to reach avg of ${fmt(tAvg, 0)}
                </div>
              )}
            </div>
            <div>
              <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>If I buy this much more ($)</label>
              <div className="flex items-center gap-2 rounded-lg px-3 py-2 mb-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                <span style={{ color: "var(--accent)" }}>$</span>
                <input type="number" value={targetBuyAmount} onChange={e => setTargetBuyAmount(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
              </div>
              {tBuy > 0 && curPrice > 0 && (
                <div className="text-sm p-3 rounded-lg" style={{ background: "rgba(63,185,80,0.1)", border: "1px solid rgba(63,185,80,0.3)" }}>
                  New average: <strong style={{ color: "var(--success)" }}>${fmt(newAvgAfterBuy, 0)}</strong>
                  {newAvgAfterBuy < avgCostBasis && <span style={{ color: "var(--success)" }}> (↓ ${fmt(avgCostBasis - newAvgAfterBuy, 0)} cheaper)</span>}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Purchases table */}
        {validPurchases.length > 0 && (
          <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
            <div className="px-4 py-3" style={{ background: "var(--card)" }}>
              <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Purchase History</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                    <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>#</th>
                    <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Invested</th>
                    <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Buy Price</th>
                    <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>BTC Bought</th>
                    <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>P&L Now</th>
                  </tr>
                </thead>
                <tbody>
                  {validPurchases.map((p, i) => {
                    const btcBought = parseFloat(p.invested) / parseFloat(p.price);
                    const currentVal = btcBought * curPrice;
                    const pnlRow = currentVal - parseFloat(p.invested);
                    return (
                      <tr key={p.id} style={{ background: i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                        <td className="px-4 py-2" style={{ color: "var(--muted)" }}>#{i + 1}</td>
                        <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--foreground)" }}>${fmt(parseFloat(p.invested))}</td>
                        <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--muted)" }}>${fmt(parseFloat(p.price), 0)}</td>
                        <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--accent)" }}>₿{btcBought.toFixed(8)}</td>
                        <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: pnlRow >= 0 ? "var(--success)" : "var(--danger)" }}>{pnlRow >= 0 ? "+" : ""}${fmt(pnlRow)}</td>
                      </tr>
                    );
                  })}
                  <tr style={{ background: "rgba(247,147,26,0.08)", borderTop: "2px solid var(--accent)" }}>
                    <td className="px-4 py-2 font-bold" style={{ color: "var(--accent)" }}>TOTAL</td>
                    <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: "var(--foreground)" }}>${fmt(totalInvested)}</td>
                    <td className="px-4 py-2 text-right font-bold" style={{ color: "var(--accent)" }}>Avg: ${fmt(avgCostBasis, 0)}</td>
                    <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: "var(--accent)" }}>₿{totalBTC.toFixed(8)}</td>
                    <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: pnl >= 0 ? "var(--success)" : "var(--danger)" }}>{pnl >= 0 ? "+" : ""}${fmt(pnl)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Crypto Average Down Calculator — Exact Cost Basis and Break-Even After Multiple Buys</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>I have averaged down into Bitcoin positions more times than I can count. The math is simple but the psychology is brutal. In the middle of a bear market when every crypto influencer has deleted their Twitter and mainstream media is running &quot;Bitcoin is dead&quot; headlines for the fourth time, opening your portfolio app and buying more requires a specific type of conviction. This calculator handles the math — the psychology is on you.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>How Cost Basis Works Across Multiple Purchases</h3>
            <p>Cost basis is the most important number for understanding your actual position, yet most investors either guess at it or check it wrong. The formula is straightforward: total USD invested divided by total coins purchased. When you add a new purchase, the new average is not simply the average of the two prices — it is weighted by how much you invested at each price. Buy a small amount at a high price and a large amount at a low price, and your average is pulled heavily toward the lower price.</p>

            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              <div style={{ color: "var(--accent)" }}>Average Down Formula</div>
              <div className="mt-1" style={{ color: "var(--foreground)" }}>New Average Cost = Total USD Invested ÷ Total BTC Purchased</div>
              <div className="mt-1" style={{ color: "var(--muted)" }}>Example: 0.1 BTC at $90,000 + 0.15 BTC at $60,000</div>
              <div style={{ color: "var(--muted)" }}>Total: $9,000 + $9,000 = $18,000 for 0.25 BTC</div>
              <div style={{ color: "var(--foreground)" }}>New Average = $18,000 ÷ 0.25 = $72,000/BTC</div>
              <div style={{ color: "var(--muted)" }}>Break-even: $72,000 (vs original entry of $90,000)</div>
            </div>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>When Averaging Down Makes Sense</h3>
            <p>Averaging down is not a universal strategy — it is a conditional one. The conditions that make it rational: you have strong conviction in the long-term thesis of the asset, the price drop is market-wide rather than a response to fundamental deterioration in that specific asset, you have capital specifically reserved for this purpose that you can afford to lock up for an extended period, and you are not using leverage. That last point cannot be overstated. Never average down into a leveraged position. A 2x leverage position can be wiped out by a 50% drop in the underlying — and crypto has repeatedly done 80-90% drops from peak to trough. Bitcoin has recovered from every single major drawdown in its history. That track record is the core thesis that makes averaging down into BTC rational in a way that it would not be for most assets.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>The Real Danger of Averaging Down</h3>
            <p>The strategy has genuine risks that are worth being honest about. The primary danger is capital concentration — by adding more money to a falling asset, you are increasing your total exposure to something that is currently going the wrong direction. The deeper psychological trap is what I call thesis drift: you keep buying because the price has fallen further, but you have unconsciously stopped asking whether the original thesis is still valid. The question you must answer honestly before adding to a position is not &quot;is the price lower?&quot; — it is &quot;has anything changed about why I own this?&quot; For Bitcoin, the answer is usually no — the monetary properties, the network effect, the halvings, the institutional adoption — none of these deteriorated because the price fell. For most altcoins during a bear market, the answer requires much more scrutiny.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>Smart Averaging Down Strategies</h3>
            <p>The most important rule: decide your averaging-down strategy before the crash, not during it. Pre-committing to add at specific price levels — say, every 20-25% decline from your entry — removes the emotional component entirely. You execute mechanically because you already made the decision with a clear head. Set a maximum total allocation to any single asset before you start, and stick to it. Buy fixed dollar amounts rather than &quot;doubling your position&quot; — fixed amounts are sustainable; doubling compounds quickly to absurd exposure. The two best averaging-down opportunities in Bitcoin history were the 2018 bear market low (~$3,100, an 84% decline from the $19,891 peak) and the 2022 FTX crash low (~$15,500, an 77% decline from the $68,789 peak). Both were followed by significant recoveries. Neither felt like an obvious buy at the time.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "What does it mean to average down in crypto?", a: "Averaging down means buying more of a cryptocurrency after its price has fallen below your initial purchase price, which lowers your average cost basis. For example, buying 0.1 BTC at $90,000 then buying another 0.1 BTC at $70,000 gives you an average cost of $80,000 — even though you never bought at that price. You now need BTC to only reach $80,000 (not $90,000) to break even." },
              { q: "Is averaging down a good strategy for Bitcoin?", a: "Averaging down works well for assets with strong long-term fundamentals that have temporarily declined. Bitcoin has recovered from every major drawdown in its history including a -94% crash in 2011 and a -93% crash in 2018. However, averaging down into failing altcoins or scam projects accelerates losses. The critical question before averaging down is: has anything changed about the fundamental thesis for owning this asset, or has only the price changed?" },
              { q: "How do I calculate my crypto cost basis?", a: "Cost basis = Total USD invested ÷ Total coins purchased. Example: Buy 0.1 BTC at $90,000 ($9,000) + 0.15 BTC at $60,000 ($9,000) = 0.25 BTC for $18,000 total. Cost basis = $18,000 ÷ 0.25 = $72,000/BTC. This is your break-even price before fees. For tax purposes, your cost basis must be tracked per lot (each purchase) using FIFO, LIFO, or HIFO method depending on your jurisdiction." },
              { q: "Does averaging down reduce my risk?", a: "Averaging down reduces your break-even price but increases your total exposure and capital at risk. By adding more capital to a falling asset, you are making a larger bet on recovery. It is most effective when you have a predetermined plan, available capital reserves, and strong conviction backed by fundamentals. Never average down into leveraged positions — combining declining asset price with leverage is how accounts get wiped out in crypto." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Informational and educational purposes only. Not financial or tax advice. Cryptocurrency investing involves risk of loss. Consult a qualified professional.</p>
      </div>
    </div>
  );
}
