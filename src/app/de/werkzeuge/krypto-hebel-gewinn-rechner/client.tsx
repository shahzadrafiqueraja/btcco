"use client";

import { useState } from "react";

type Direction = "long" | "short";

export default function LeveragePnLPage() {
  const [entry, setEntry] = useState("65000");
  const [exit, setExit] = useState("72000");
  const [leverage, setLeverage] = useState(5);
  const [margin, setMargin] = useState("1000");
  const [direction, setDirection] = useState<Direction>("long");

  const entryP = parseFloat(entry) || 0;
  const exitP = parseFloat(exit) || 0;
  const lev = leverage;
  const marginAmt = parseFloat(margin) || 0;

  // Position size = margin × leverage
  const positionSize = marginAmt * lev;
  const positionBTC = entryP > 0 ? positionSize / entryP : 0;

  // P&L calculation
  let priceDiffPct = entryP > 0 ? ((exitP - entryP) / entryP) * 100 : 0;
  if (direction === "short") priceDiffPct = -priceDiffPct;

  const pnlPct = priceDiffPct * lev;
  const pnlUsd = marginAmt * (pnlPct / 100);
  const finalMargin = marginAmt + pnlUsd;
  const roi = pnlPct;

  // Funding rate estimate (0.01% per 8h = ~0.03% per day)
  const fundingPerDay = positionSize * 0.0003;

  const leverages = [2, 3, 5, 10, 20, 50, 100];

  // Quick scenario table at current inputs
  const exitScenarios = direction === "long"
    ? [-20, -10, -5, 0, 5, 10, 20, 50].map(pct => ({ pct, exitPrice: entryP * (1 + pct / 100) }))
    : [-50, -20, -10, 0, 5, 10, 20, 30].map(pct => ({ pct, exitPrice: entryP * (1 + pct / 100) }));

  const fmt = (n: number, dec = 2) => n.toLocaleString("de-DE", { minimumFractionDigits: dec, maximumFractionDigits: dec });

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Werbung</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>⚡ Krypto Hebel Gewinn Rechner (P&amp;L)</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Berechnen Sie Ihren exakten Gewinn oder Verlust bei gehebelten Krypto-Futures und Margin-Trades vor dem Einstieg. Kostenlos und ohne Registrierung.</p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Handelskonfiguration</h2>
            <div className="space-y-4">
              {/* Direction */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Handelsrichtung</label>
                <div className="flex gap-2">
                  <button onClick={() => setDirection("long")} className="flex-1 py-2 rounded-lg font-medium" style={{ background: direction === "long" ? "var(--success)" : "var(--card)", color: direction === "long" ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>▲ Long (Kauf)</button>
                  <button onClick={() => setDirection("short")} className="flex-1 py-2 rounded-lg font-medium" style={{ background: direction === "short" ? "var(--danger)" : "var(--card)", color: direction === "short" ? "#fff" : "var(--foreground)", border: "1px solid var(--card-border)" }}>▼ Short (Verkauf)</button>
                </div>
              </div>

              {/* Entry & exit */}
              {[
                { label: "Einstiegspreis ($ USD)", value: entry, set: setEntry },
                { label: "Ausstiegspreis ($ USD)", value: exit, set: setExit },
              ].map(({ label, value, set }) => (
                <div key={label}>
                  <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>{label}</label>
                  <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                    <span style={{ color: "var(--accent)" }}>$</span>
                    <input type="number" value={value} onChange={e => set(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                  </div>
                </div>
              ))}

              {/* Margin */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Sicherheitsleistung (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={margin} onChange={e => setMargin(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>

              {/* Leverage */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>
                  Hebel: <span className="font-bold" style={{ color: lev >= 20 ? "var(--danger)" : "var(--accent)" }}>{lev}x</span>
                </label>
                <input type="range" min={1} max={125} value={leverage} onChange={e => setLeverage(parseInt(e.target.value))} className="w-full mb-2" style={{ accentColor: lev >= 20 ? "var(--danger)" : "var(--accent)" }} />
                <div className="flex flex-wrap gap-1">
                  {leverages.map(l => (
                    <button key={l} onClick={() => setLeverage(l)} className="text-xs px-2 py-0.5 rounded" style={{ background: lev === l ? (l >= 20 ? "var(--danger)" : "var(--accent)") : "var(--card)", color: lev === l ? (l >= 20 ? "#fff" : "#000") : "var(--muted)", border: "1px solid var(--card-border)" }}>
                      {l}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {/* P&L result */}
            <div className="rounded-xl p-5 text-center" style={{ background: pnlUsd >= 0 ? "rgba(63,185,80,0.1)" : "rgba(248,81,73,0.1)", border: `2px solid ${pnlUsd >= 0 ? "var(--success)" : "var(--danger)"}` }}>
              <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--muted)" }}>
                {direction === "long" ? "Long" : "Short"} Gewinn/Verlust bei ${fmt(exitP, 0)}
              </div>
              <div className="text-5xl font-bold font-mono mb-1" style={{ color: pnlUsd >= 0 ? "var(--success)" : "var(--danger)" }}>
                {pnlUsd >= 0 ? "+" : ""}${fmt(pnlUsd)}
              </div>
              <div className="text-xl font-semibold" style={{ color: pnlUsd >= 0 ? "var(--success)" : "var(--danger)" }}>
                {roi >= 0 ? "+" : ""}{fmt(roi, 1)}% auf Sicherheitsleistung
              </div>
              <div className="text-sm mt-2" style={{ color: "var(--muted)" }}>
                Endguthaben: ${fmt(finalMargin)}
              </div>
            </div>

            {/* Breakdown */}
            <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="space-y-2 text-sm">
                {[
                  { label: "Hinterlegte Sicherheitsleistung", value: `$${fmt(marginAmt)}` },
                  { label: "Effektive Positionsgröße", value: `$${fmt(positionSize)}` },
                  { label: "Position (BTC)", value: `₿${positionBTC.toFixed(6)}` },
                  { label: "Kursbewegung Basiswert", value: `${fmt(priceDiffPct, 2)}%`, col: priceDiffPct >= 0 ? "var(--success)" : "var(--danger)" },
                  { label: "Gehebelte Bewegung", value: `${pnlPct >= 0 ? "+" : ""}${fmt(pnlPct, 2)}%`, col: pnlPct >= 0 ? "var(--success)" : "var(--danger)" },
                  { label: "Reingewinn / Reinverlust", value: `${pnlUsd >= 0 ? "+" : ""}$${fmt(pnlUsd)}`, col: pnlUsd >= 0 ? "var(--success)" : "var(--danger)" },
                  { label: "Geschätzte Funding-Gebühr (täglich)", value: `~$${fundingPerDay.toFixed(2)}`, col: "var(--danger)" },
                ].map(({ label, value, col }) => (
                  <div key={label} className="flex justify-between py-1.5 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-semibold" style={{ color: col || "var(--foreground)" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scenario table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>
              Gewinn &amp; Verlust bei verschiedenen Ausstiegspreisen — {lev}x {direction.toUpperCase()}, ${fmt(marginAmt, 0)} Margin
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Ausstiegspreis</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Kursbewegung</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Gehebelte Rendite</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Gewinn / Verlust (USD)</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Endgültiges Guthaben</th>
                </tr>
              </thead>
              <tbody>
                {exitScenarios.map(({ pct, exitPrice }, i) => {
                  let adjPct = direction === "long" ? pct : -pct;
                  const levPct = adjPct * lev;
                  const pnl = marginAmt * (levPct / 100);
                  const fin = marginAmt + pnl;
                  const isExit = Math.abs(exitPrice - exitP) < 1;
                  return (
                    <tr key={i} style={{ background: isExit ? "rgba(247,147,26,0.08)" : i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                      <td className="px-4 py-2 font-mono" style={{ color: isExit ? "var(--accent)" : "var(--foreground)" }}>${fmt(exitPrice, 0)} {isExit ? "◄" : ""}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: pct === 0 ? "var(--muted)" : pct > 0 ? "var(--success)" : "var(--danger)" }}>{pct > 0 ? "+" : ""}{pct}%</td>
                      <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: levPct === 0 ? "var(--muted)" : levPct > 0 ? "var(--success)" : "var(--danger)" }}>{levPct > 0 ? "+" : ""}{fmt(levPct, 1)}%</td>
                      <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: pnl === 0 ? "var(--muted)" : pnl > 0 ? "var(--success)" : "var(--danger)" }}>{pnl >= 0 ? "+" : ""}${fmt(pnl)}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: fin >= marginAmt ? "var(--success)" : "var(--danger)" }}>${fmt(Math.max(0, fin))}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Werbung</div>
        </div>
      </div>
    </div>
  );
}
