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
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicitate</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>📉 Calculadora Promediar a la Baja Cripto</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Calculați prețul mediu real de achiziție pentru mai multe tranzacții crypto. Aflați pragul de rentabilitate și vedeți profitul sau pierderea reală. 100% gratuit și fără înregistrare.</p>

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
              <div className="text-xs uppercase tracking-widest mb-1" style={{ color: "var(--muted)" }}>Tu Prag de Rentabilitate (Break-Even) / Costo Medio</div>
              <div className="text-4xl font-bold font-mono" style={{ color: "var(--accent)" }}>${fmt(avgCostBasis, 0)}</div>
              <div className="text-sm mt-1" style={{ color: isProfitable ? "var(--success)" : "var(--danger)" }}>
                {isProfitable ? `✅ Ești pe profit cu +${fmt(Math.abs(breakEvenDist), 1)}%` : `📉 Mai ai nevoie de ${fmt(Math.abs(breakEvenDist), 1)}% pentru a atinge pragul de rentabilitate`}
              </div>
            </div>

            {/* P&L stats */}
            <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="space-y-2 text-sm">
                {[
                  { label: "Total Invertido", value: `$${fmt(totalInvested)}` },
                  { label: "Total BTC", value: `₿${totalBTC.toFixed(8)}` },
                  { label: "Costo Medio de Compra", value: `$${fmt(avgCostBasis, 0)}`, accent: true },
                  { label: "Valor Actual", value: `$${fmt(currentValue)}` },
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
                <div className="text-xs mb-2 font-medium" style={{ color: "var(--muted)" }}>PRECIO ACTUAL vs PUNTO DE EQUILIBRIO</div>
                <div className="relative h-4 rounded-full overflow-hidden" style={{ background: "var(--background)" }}>
                  <div className="absolute h-full rounded-full" style={{ width: `${Math.min(100, (curPrice / Math.max(curPrice, avgCostBasis)) * 100)}%`, background: isProfitable ? "var(--success)" : "var(--danger)" }} />
                </div>
                <div className="flex justify-between text-xs mt-1" style={{ color: "var(--muted)" }}>
                  <span style={{ color: "var(--danger)" }}>$0</span>
                  <span style={{ color: "var(--foreground)" }}>Punto de equilibrio: ${fmt(avgCostBasis, 0)}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Average down calculator */}
        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>📊 Calculadora para Promediar a la Baja / Objetivo de Preț Mediu</h2>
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
                    <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Preț de Cumpărare</th>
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
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicitate</div>
        </div>

        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Calculator Scădere Preț Mediu Crypto — Cost Mediu Exact și Prag de Rentabilitate</h2>
</div>
</div>
</div>
  );
}
