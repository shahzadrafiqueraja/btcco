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
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertentie</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>⏳ Calculadora de Precios Post-Halving de Bitcoin</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Históricamente, cada halving de Bitcoin ha desencadenado un ciclo alcista de precios. Simula proyecciones de precio post-halving basadas en múltiplos históricos.</p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Your Setup</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Huidige Koers / de Entrada ($ USD)</label>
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
                <div className="font-semibold mb-1" style={{ color: "var(--accent)" }}>Próximo Halving: Abril 2028</div>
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
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Historial de Halvings de Bitcoin — Datos Históricos</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Halving Nº</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Precio Pre-Halving</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Cycle ATH</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Multiplicador</th>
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
                    <div className="text-xs" style={{ color: "var(--muted)" }}>2028-2029 (proyección)</div>
                  </td>
                  <td className="px-4 py-3 text-right font-mono" style={{ color: "var(--muted)" }}>?</td>
                  <td className="px-4 py-3 text-right font-mono" style={{ color: "var(--muted)" }}>~400-600?</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertentie
</div>
</div>
</div>
</div>
  );
}
