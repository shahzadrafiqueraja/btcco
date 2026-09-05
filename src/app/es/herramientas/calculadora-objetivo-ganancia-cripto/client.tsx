"use client";

import { useState } from "react";

type GoalMode = "dollar" | "percent" | "multiplier";

const QUICK_TARGETS = [
  { label: "2x", multiplier: 2 },
  { label: "3x", multiplier: 3 },
  { label: "5x", multiplier: 5 },
  { label: "10x", multiplier: 10 },
  { label: "50x", multiplier: 50 },
  { label: "100x", multiplier: 100 },
];

export default function ProfitTargetPage() {
  const [invested, setInvested] = useState("5000");
  const [entryPrice, setEntryPrice] = useState("65000");
  const [currentPrice, setCurrentPrice] = useState("94000");
  const [goalMode, setGoalMode] = useState<GoalMode>("dollar");
  const [dollarGoal, setDollarGoal] = useState("10000");
  const [percentGoal, setPercentGoal] = useState("100");
  const [multiplierGoal, setMultiplierGoal] = useState("3");

  const inv = parseFloat(invested) || 0;
  const entry = parseFloat(entryPrice) || 0;
  const curPrice = parseFloat(currentPrice) || 0;

  const btcOwned = entry > 0 ? inv / entry : 0;
  const currentValue = btcOwned * curPrice;
  const currentPnL = currentValue - inv;
  const currentPnLPct = inv > 0 ? (currentPnL / inv) * 100 : 0;

  // Calcular target price based on goal mode
  let targetProfit = 0;
  let targetValue = 0;
  let targetPrice = 0;

  if (goalMode === "dollar") {
    targetProfit = parseFloat(dollarGoal) || 0;
    targetValue = inv + targetProfit;
    targetPrice = btcOwned > 0 ? targetValue / btcOwned : 0;
  } else if (goalMode === "percent") {
    const pct = parseFloat(percentGoal) || 0;
    targetProfit = inv * (pct / 100);
    targetValue = inv + targetProfit;
    targetPrice = btcOwned > 0 ? targetValue / btcOwned : 0;
  } else {
    const mult = parseFloat(multiplierGoal) || 0;
    targetValue = inv * mult;
    targetProfit = targetValue - inv;
    targetPrice = btcOwned > 0 ? targetValue / btcOwned : 0;
  }

  const movePctFromEntry = entry > 0 ? ((targetPrice - entry) / entry) * 100 : 0;
  const movePctFromCurrent = curPrice > 0 ? ((targetPrice - curPrice) / curPrice) * 100 : 0;

  const fmt = (n: number, d = 0) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

  const MILESTONE_ROWS = [
    { label: "+25% de ganancia", pct: 25 },
    { label: "+50% de ganancia", pct: 50 },
    { label: "+100% (2x)", pct: 100 },
    { label: "+200% (3x)", pct: 200 },
    { label: "+400% (5x)", pct: 400 },
    { label: "+900% (10x)", pct: 900 },
    { label: "+4,900% (50x)", pct: 4900 },
    { label: "+9,900% (100x)", pct: 9900 },
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicidad</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>💰 Crypto Calculadora de Objetivo de Ganancia</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>
          What price does Bitcoin need to reach to hit your profit goal? Enter your investment, choose your target — get the exact BTC price needed. Free reverse profit calculator.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Tu Posición</h2>
            <div className="space-y-4">
              {[
                { label: "Monto Invertido ($ USD)", value: invested, set: setInvested },
                { label: "Precio de Entrada ($ USD) — lo que pagaste por BTC", value: entryPrice, set: setEntryPrice },
                { label: "Precio Actual de BTC ($ USD)", value: currentPrice, set: setCurrentPrice },
              ].map(({ label, value, set }) => (
                <div key={label}>
                  <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>{label}</label>
                  <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                    <span style={{ color: "var(--accent)" }}>$</span>
                    <input type="number" value={value} onChange={e => set(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                  </div>
                </div>
              ))}

              {/* Current status */}
              {btcOwned > 0 && (
                <div className="rounded-lg p-3 text-sm" style={{ background: currentPnL >= 0 ? "rgba(63,185,80,0.1)" : "rgba(248,81,73,0.1)", border: `1px solid ${currentPnL >= 0 ? "var(--success)" : "var(--danger)"}` }}>
                  <div className="flex justify-between mb-1">
                    <span style={{ color: "var(--muted)" }}>BTC owned:</span>
                    <span className="font-mono font-bold" style={{ color: "var(--accent)" }}>₿{btcOwned.toFixed(8)}</span>
                  </div>
                  <div className="flex justify-between mb-1">
                    <span style={{ color: "var(--muted)" }}>Current value:</span>
                    <span className="font-mono font-bold" style={{ color: "var(--foreground)" }}>${fmt(currentValue)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: "var(--muted)" }}>Current P&L:</span>
                    <span className="font-mono font-bold" style={{ color: currentPnL >= 0 ? "var(--success)" : "var(--danger)" }}>{currentPnL >= 0 ? "+" : ""}${fmt(currentPnL)} ({currentPnLPct >= 0 ? "+" : ""}{currentPnLPct.toFixed(1)}%)</span>
                  </div>
                </div>
              )}

              {/* Goal mode */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Tipo de Meta de Beneficio</label>
                <div className="flex gap-2 mb-3">
                  {(["dollar", "percent", "multiplier"] as GoalMode[]).map(m => (
                    <button key={m} onClick={() => setGoalMode(m)} className="flex-1 py-2 rounded-lg text-xs capitalize" style={{ background: goalMode === m ? "var(--accent)" : "var(--card)", color: goalMode === m ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                      {m === "dollar" ? "$ Amount" : m === "percent" ? "% ROI" : "X Multiplier"}
                    </button>
                  ))}
                </div>

                {goalMode === "dollar" && (
                  <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                    <span style={{ color: "var(--accent)" }}>$</span>
                    <input type="number" value={dollarGoal} onChange={e => setDollarGoal(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} placeholder="Beneficio Objetivo in USD" />
                  </div>
                )}
                {goalMode === "percent" && (
                  <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                    <input type="number" value={percentGoal} onChange={e => setPercentGoal(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} placeholder="ROI Objetivo %" />
                    <span style={{ color: "var(--accent)" }}>%</span>
                  </div>
                )}
                {goalMode === "multiplier" && (
                  <div>
                    <div className="flex items-center gap-2 rounded-lg px-3 py-2 mb-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                      <input type="number" value={multiplierGoal} onChange={e => setMultiplierGoal(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} placeholder="e.g. 3" />
                      <span style={{ color: "var(--accent)" }}>x</span>
                    </div>
                    <div className="flex gap-2">
                      {QUICK_TARGETS.map(t => (
                        <button key={t.label} onClick={() => setMultiplierGoal(String(t.multiplier))} className="text-xs px-2 py-1 rounded" style={{ background: parseFloat(multiplierGoal) === t.multiplier ? "var(--accent)" : "var(--card)", color: parseFloat(multiplierGoal) === t.multiplier ? "#000" : "var(--muted)", border: "1px solid var(--card-border)" }}>
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Result */}
          <div className="space-y-4">
            {/* Main answer */}
            <div className="rounded-xl p-5 text-center" style={{ background: "rgba(247,147,26,0.08)", border: "2px solid var(--accent)" }}>
              <div className="text-xs uppercase tracking-widest mb-1" style={{ color: "var(--muted)" }}>Precio de BTC necesario para tu objetivo</div>
              <div className="text-5xl font-bold font-mono" style={{ color: "var(--accent)" }}>
                ${targetPrice > 0 ? fmt(targetPrice) : "—"}
              </div>
              <div className="text-sm mt-2" style={{ color: "var(--muted)" }}>
                {movePctFromCurrent > 0 ? "📈" : "📉"} {Math.abs(movePctFromCurrent).toFixed(1)}% {movePctFromCurrent > 0 ? "above" : "below"} current price
              </div>
            </div>

            {/* Stats */}
            <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="space-y-2 text-sm">
                {[
                  { label: "Valor Objetivo del Portafolio", value: `$${fmt(targetValue)}` },
                  { label: "Beneficio Objetivo", value: `+$${fmt(targetProfit)}`, green: true },
                  { label: "ROI", value: `${(targetProfit / inv * 100).toFixed(1)}%`, green: true },
                  { label: "BTC move from entry", value: `${movePctFromEntry > 0 ? "+" : ""}${movePctFromEntry.toFixed(1)}%`, col: "var(--foreground)" },
                  { label: "BTC move from current", value: `${movePctFromCurrent > 0 ? "+" : ""}${movePctFromCurrent.toFixed(1)}%`, col: movePctFromCurrent > 0 ? "var(--success)" : "var(--danger)" },
                ].map(({ label, value, green, col }) => (
                  <div key={label} className="flex justify-between py-1.5 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-bold" style={{ color: col || (green ? "var(--success)" : "var(--foreground)") }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Milestone table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Todos los Hitos de Beneficio — ${fmt(inv)} invested @ ${fmt(entry, 0)} entry</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Goal</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Precio de BTC Necesario</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Valor del Portafolio</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Beneficio</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>From Current</th>
                </tr>
              </thead>
              <tbody>
                {MILESTONE_ROWS.map((m, i) => {
                  const val = inv * (1 + m.pct / 100);
                  const priceNeeded = btcOwned > 0 ? val / btcOwned : 0;
                  const profit = val - inv;
                  const fromCurrent = curPrice > 0 ? ((priceNeeded - curPrice) / curPrice) * 100 : 0;
                  const alreadyReached = curPrice >= priceNeeded;
                  return (
                    <tr key={m.label} style={{ background: alreadyReached ? "rgba(63,185,80,0.08)" : i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                      <td className="px-4 py-2 font-medium" style={{ color: alreadyReached ? "var(--success)" : "var(--foreground)" }}>{alreadyReached ? "✅ " : ""}{m.label}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--accent)" }}>${fmt(priceNeeded)}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--foreground)" }}>${fmt(val)}</td>
                      <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: "var(--success)" }}>+${fmt(profit)}</td>
                      <td className="px-4 py-2 text-right font-mono text-xs" style={{ color: alreadyReached ? "var(--success)" : fromCurrent > 0 ? "var(--muted)" : "var(--danger)" }}>
                        {alreadyReached ? "Done! 🎉" : `+${fmt(fromCurrent, 0)}%`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicidad
</div>
</div>
</div>
</div>
  );
}
