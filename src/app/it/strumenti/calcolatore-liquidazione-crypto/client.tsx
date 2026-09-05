"use client";

import { useState } from "react";

type Direction = "long" | "short";

function calcLiquidation(entry: number, leverage: number, direction: Direction): number {
  // Simplified liquidation formula (isolated margin, no fees)
  // Long: liq = entry * (1 - 1/leverage + maintenanceMargin)
  // Short: liq = entry * (1 + 1/leverage - maintenanceMargin)
  const mm = 0.005; // 0.5% maintenance margin (typical)
  if (direction === "long") {
    return entry * (1 - 1 / leverage + mm);
  } else {
    return entry * (1 + 1 / leverage - mm);
  }
}

const LEVERAGES = [2, 3, 5, 10, 20, 25, 50, 75, 100, 125];
const COINS = ["BTC", "ETH", "SOL", "BNB", "XRP", "DOGE", "AVAX", "ADA"];

export default function LiquidationCalculatorPage() {
  const [entry, setEntry] = useState("65000");
  const [leverage, setLeverage] = useState(10);
  const [direction, setDirection] = useState<Direction>("long");
  const [balance, setBalance] = useState("1000");
  const [posSize, setPosSize] = useState("10000");
  const [coin, setCoin] = useState("BTC");

  const entryPrice = parseFloat(entry) || 0;
  const bal = parseFloat(balance) || 0;
  const pos = parseFloat(posSize) || 0;

  const liqPrice = entryPrice > 0 ? calcLiquidation(entryPrice, leverage, direction) : 0;
  const liqDistance = entryPrice > 0 ? Math.abs(((liqPrice - entryPrice) / entryPrice) * 100) : 0;
  const marginUsed = pos / leverage;
  const maxLoss = marginUsed; // isolated margin: you lose your margin
  const liqPct = bal > 0 ? (maxLoss / bal) * 100 : 0;

  // Scenarios table
  const scenarios = [3, 5, 10, 20, 50, 100].map(lev => ({
    leverage: lev,
    liqPrice: calcLiquidation(entryPrice, lev, direction),
    liqDist: Math.abs(((calcLiquidation(entryPrice, lev, direction) - entryPrice) / entryPrice) * 100),
    margin: pos / lev,
  }));

  const isRisky = leverage >= 20;

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Pubblicità</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>💧 Calculadora de Liquidación Cripto</h1>
        <p className="mb-2" style={{ color: "var(--muted)" }}>Calcula tu precio exacto de liquidación en futuros y margen antes de abrir una operación. Herramienta esencial de gestión de riesgo.</p>
        <div className="mb-6 inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full" style={{ background: "rgba(248,81,73,0.1)", color: "var(--danger)", border: "1px solid rgba(248,81,73,0.3)" }}>
          ⚠️ Futures trading is extremely risky. Most retail traders lose money.
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Trade Setup</h2>
            <div className="space-y-4">
              {/* Coin */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Coin</label>
                <div className="flex flex-wrap gap-2">
                  {COINS.map(c => (
                    <button key={c} onClick={() => setCoin(c)} className="px-3 py-1 rounded-lg text-sm font-medium" style={{ background: coin === c ? "var(--accent)" : "var(--card)", color: coin === c ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Direction */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Direction</label>
                <div className="flex gap-2">
                  <button onClick={() => setDirection("long")} className="flex-1 py-2 rounded-lg font-medium text-sm" style={{ background: direction === "long" ? "var(--success)" : "var(--card)", color: direction === "long" ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                    ▲ Long
                  </button>
                  <button onClick={() => setDirection("short")} className="flex-1 py-2 rounded-lg font-medium text-sm" style={{ background: direction === "short" ? "var(--danger)" : "var(--card)", color: direction === "short" ? "#fff" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                    ▼ Short
                  </button>
                </div>
              </div>

              {/* Entry price */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Prezzo di Ingresso ($ USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={entry} onChange={e => setEntry(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>

              {/* Leverage */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Leverage: <span className="font-bold" style={{ color: isRisky ? "var(--danger)" : "var(--accent)" }}>{leverage}x {isRisky ? "⚠️ HIGH RISK" : ""}</span></label>
                <input type="range" min={1} max={125} value={leverage} onChange={e => setLeverage(parseInt(e.target.value))} className="w-full mb-2" style={{ accentColor: isRisky ? "var(--danger)" : "var(--accent)" }} />
                <div className="flex flex-wrap gap-1">
                  {LEVERAGES.map(l => (
                    <button key={l} onClick={() => setLeverage(l)} className="text-xs px-2 py-0.5 rounded" style={{ background: leverage === l ? (l >= 20 ? "var(--danger)" : "var(--accent)") : "var(--card)", color: leverage === l ? (l >= 20 ? "#fff" : "#000") : "var(--muted)", border: "1px solid var(--card-border)" }}>
                      {l}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Position size */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Dimensione della Posizione ($ USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={posSize} onChange={e => setPosSize(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>

              {/* Balance */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Saldo de la Cuenta ($ USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={balance} onChange={e => setBalance(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {/* Liquidation price */}
            <div className="rounded-xl p-6 text-center" style={{ background: "rgba(248,81,73,0.1)", border: "2px solid var(--danger)" }}>
              <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--muted)" }}>Prezzo di Liquidazione ({direction === 'long' ? 'Long (Acquisto)' : 'Short (Vendita)'})</div>
              <div className="text-5xl font-bold font-mono mb-1" style={{ color: "var(--danger)" }}>
                ${liqPrice.toLocaleString("en-US", { maximumFractionDigits: 2 })}
              </div>
              <div className="text-sm" style={{ color: "var(--muted)" }}>
                {liqDistance.toFixed(2)}% away from entry
              </div>
            </div>

            {/* Risk breakdown */}
            <div className="rounded-xl p-5" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="space-y-3">
                {[
                  { label: "Prezzo di Ingresso", value: `$${parseFloat(entry).toLocaleString()}` },
                  { label: "Leva Finanziaria", value: `${leverage}x`, red: leverage >= 20 },
                  { label: "Margine Richiesto", value: `$${marginUsed.toFixed(2)}` },
                  { label: "Perdita Máxima (Margen Aislado)", value: `-$${marginUsed.toFixed(2)}`, red: true },
                  { label: "% del Saldo en Riesgo", value: `${liqPct.toFixed(1)}%`, red: liqPct > 20 },
                ].map(({ label, value, red }) => (
                  <div key={label} className="flex justify-between py-1 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span className="text-sm" style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-semibold text-sm" style={{ color: red ? "var(--danger)" : "var(--foreground)" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual price bar */}
            {entryPrice > 0 && (
              <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
                <div className="text-xs mb-2 font-medium" style={{ color: "var(--muted)" }}>DISTANCIA DE PRECIO A LA LIQUIDACIÓN</div>
                <div className="relative h-6 rounded-full overflow-hidden" style={{ background: "var(--background)" }}>
                  <div className="absolute inset-0 rounded-full" style={{ width: `${Math.min(100, 100 - liqDistance)}%`, background: liqDistance < 10 ? "var(--danger)" : liqDistance < 25 ? "var(--accent)" : "var(--success)" }} />
                </div>
                <div className="flex justify-between text-xs mt-1" style={{ color: "var(--muted)" }}>
                  <span style={{ color: "var(--danger)" }}>Liquidated</span>
                  <span>{liqDistance.toFixed(1)}% safe zone</span>
                  <span style={{ color: "var(--success)" }}>Tu precio de entrada</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Leverage comparison table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Prezzo di Liquidazione según Niveles de Leva Finanziaria</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Leva Finanziaria</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Precio Liq.</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Distance</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Margine Richiesto</th>
                </tr>
              </thead>
              <tbody>
                {scenarios.map((s, i) => (
                  <tr key={s.leverage} className="border-b" style={{ background: s.leverage === leverage ? "rgba(247,147,26,0.08)" : i % 2 === 0 ? "var(--background)" : "var(--card)", borderColor: "var(--card-border)" }}>
                    <td className="px-4 py-2 font-bold" style={{ color: s.leverage >= 20 ? "var(--danger)" : s.leverage === leverage ? "var(--accent)" : "var(--foreground)" }}>
                      {s.leverage}x {s.leverage === leverage ? "◄" : ""}
                    </td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--danger)" }}>${s.liqPrice.toLocaleString("en-US", { maximumFractionDigits: 0 })}</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: s.liqDist < 10 ? "var(--danger)" : s.liqDist < 25 ? "var(--accent)" : "var(--success)" }}>{s.liqDist.toFixed(1)}%</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--foreground)" }}>${s.margin.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Pubblicità
</div>
</div>
</div>
</div>
  );
}
