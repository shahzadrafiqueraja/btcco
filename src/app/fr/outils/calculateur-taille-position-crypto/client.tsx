"use client";

import { useState } from "react";

export default function PositionSizePage() {
  const [accountSize, setAccountSize] = useState("10000");
  const [riskPct, setRiskPct] = useState("1");
  const [entryPrice, setEntryPrice] = useState("65000");
  const [stopLoss, setStopLoss] = useState("62000");
  const [takeProfit, setTakeProfit] = useState("72000");
  const [direction, setDirection] = useState<"long" | "short">("long");

  const account = parseFloat(accountSize) || 0;
  const risk = parseFloat(riskPct) || 0;
  const entry = parseFloat(entryPrice) || 0;
  const stop = parseFloat(stopLoss) || 0;
  const target = parseFloat(takeProfit) || 0;

  const maxLossUsd = account * (risk / 100);
  const stopDistance = Math.abs(entry - stop);
  const stopDistPct = entry > 0 ? (stopDistance / entry) * 100 : 0;
  const positionSize = stopDistance > 0 ? maxLossUsd / stopDistance : 0; // in BTC
  const positionUsd = positionSize * entry;
  const targetDistance = Math.abs(target - entry);
  const targetDistPct = entry > 0 ? (targetDistance / entry) * 100 : 0;
  const potentialProfit = positionSize * targetDistance;
  const riskReward = stopDistance > 0 ? targetDistance / stopDistance : 0;
  const requiredMargin1x = positionUsd; // no leverage
  const leverage = account > 0 ? positionUsd / account : 0;

  const riskLevels = [0.5, 1, 2, 3, 5].map(r => {
    const loss = account * (r / 100);
    const size = stopDistance > 0 ? loss / stopDistance : 0;
    return { riskPct: r, maxLoss: loss, btcSize: size, usdSize: size * entry };
  });

  const isGoodRR = riskReward >= 2;

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicité</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🎯 Calculateur de Taille de Position Crypto</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>
          Calculez la taille de position exacte pour tout trade crypto selon votre capital et votre tolérance au risque. Fonctionnalité TradingView Pro — 100% gratuite ici.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Paramètres du Trade</h2>
            <div className="space-y-4">
              {/* Direction */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Direction</label>
                <div className="flex gap-2">
                  <button onClick={() => setDirection("long")} className="flex-1 py-2 rounded-lg font-medium text-sm" style={{ background: direction === "long" ? "var(--success)" : "var(--card)", color: direction === "long" ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>▲ Long</button>
                  <button onClick={() => setDirection("short")} className="flex-1 py-2 rounded-lg font-medium text-sm" style={{ background: direction === "short" ? "var(--danger)" : "var(--card)", color: direction === "short" ? "#fff" : "var(--foreground)", border: "1px solid var(--card-border)" }}>▼ Short</button>
                </div>
              </div>

              {[
                { label: "Solde du compte ($ USD)", value: accountSize, set: setAccountSize, prefix: "$" },
                { label: "Prix d'entrée (achat) ($ USD)", value: entryPrice, set: setEntryPrice, prefix: "$" },
                { label: `Stop Loss ($ USD) ${direction === "long" ? "↓ sous le prix d'entrée" : "↑ au-dessus du prix d'entrée"}`, value: stopLoss, set: setStopLoss, prefix: "$" },
                { label: `Take Profit ($ USD) ${direction === "long" ? "↑ au-dessus du prix d'entrée" : "↓ sous le prix d'entrée"}`, value: takeProfit, set: setTakeProfit, prefix: "$" },
              ].map(({ label, value, set, prefix }) => (
                <div key={label}>
                  <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>{label}</label>
                  <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                    <span style={{ color: "var(--accent)" }}>{prefix}</span>
                    <input type="number" value={value} onChange={e => set(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} step="any" />
                  </div>
                </div>
              ))}

              {/* Risk slider */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>
                  Risque par trade : <span className="font-bold" style={{ color: risk > 3 ? "var(--danger)" : risk > 2 ? "var(--accent)" : "var(--success)" }}>{risk}% {risk > 3 ? "⚠️ ÉLEVÉ" : risk > 2 ? "MODÉRÉ" : "✓ SÉCURISÉ"}</span>
                </label>
                <input type="range" min={0.1} max={10} step={0.1} value={riskPct} onChange={e => setRiskPct(e.target.value)} className="w-full mb-2" style={{ accentColor: risk > 3 ? "var(--danger)" : "var(--accent)" }} />
                <div className="flex gap-2">
                  {[0.5, 1, 2, 3, 5].map(r => (
                    <button key={r} onClick={() => setRiskPct(String(r))} className="text-xs px-2 py-0.5 rounded" style={{ background: parseFloat(riskPct) === r ? "var(--accent)" : "var(--card)", color: parseFloat(riskPct) === r ? "#000" : "var(--muted)", border: "1px solid var(--card-border)" }}>
                      {r}%
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {/* Position size */}
            <div className="rounded-xl p-5 text-center" style={{ background: "rgba(247,147,26,0.08)", border: "2px solid var(--accent)" }}>
              <div className="text-xs uppercase tracking-widest mb-1" style={{ color: "var(--muted)" }}>Taille de position recommandée</div>
              <div className="text-4xl font-bold font-mono" style={{ color: "var(--accent)" }}>₿{positionSize.toFixed(6)}</div>
              <div className="text-xl font-semibold" style={{ color: "var(--foreground)" }}>${positionUsd.toLocaleString("en-US", { maximumFractionDigits: 0 })}</div>
              <div className="text-sm mt-1" style={{ color: "var(--muted)" }}>Perte maximale: <span style={{ color: "var(--danger)" }}>${maxLossUsd.toFixed(2)}</span> ({risk}% du capital)</div>
            </div>

            {/* Key stats */}
            <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="space-y-2 text-sm">
                {[
                  { label: "Distance au Stop", value: `${stopDistPct.toFixed(2)}% ($${stopDistance.toLocaleString()})` },
                  { label: "Distance à l'Objectif", value: `${targetDistPct.toFixed(2)}% ($${targetDistance.toLocaleString()})` },
                  { label: "Gain potentiel", value: `+$${potentialProfit.toLocaleString("en-US", { maximumFractionDigits: 0 })}`, green: true },
                  { label: "Ratio Risque / Rendement", value: `1:${riskReward.toFixed(2)}`, good: isGoodRR },
                  { label: "Effet de levier implicite", value: `${leverage.toFixed(1)}x` },
                ].map(({ label, value, green, good }) => (
                  <div key={label} className="flex justify-between py-1.5 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-semibold" style={{ color: green ? "var(--success)" : good !== undefined ? (good ? "var(--success)" : "var(--danger)") : "var(--foreground)" }}>{value}</span>
                  </div>
                ))}
              </div>
              {!isGoodRR && riskReward > 0 && (
                <div className="mt-3 text-xs px-3 py-2 rounded-lg" style={{ background: "rgba(248,81,73,0.1)", color: "var(--danger)", border: "1px solid rgba(248,81,73,0.3)" }}>
                  ⚠️ Ratio Risque / Rendement inférieur à 1:2. La plupart des traders avisés n'entrent qu'avec un ratio minimal de 1:2.
                </div>
              )}
              {isGoodRR && (
                <div className="mt-3 text-xs px-3 py-2 rounded-lg" style={{ background: "rgba(63,185,80,0.1)", color: "var(--success)", border: "1px solid rgba(63,185,80,0.3)" }}>
                  ✓ Bon ratio Risque / Rendement. Vous risquez 1 $ pour un gain potentiel de ${riskReward.toFixed(2)} $.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Risk comparison table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Taille de position selon les niveaux de risque (Compte de ${account.toLocaleString()} $)</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Risque (%)</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Perte maximale</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Position (BTC)</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Position (USD)</th>
                </tr>
              </thead>
              <tbody>
                {riskLevels.map((r, i) => (
                  <tr key={r.riskPct} style={{ background: r.riskPct === parseFloat(riskPct) ? "rgba(247,147,26,0.08)" : i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                    <td className="px-4 py-2 font-bold" style={{ color: r.riskPct > 3 ? "var(--danger)" : r.riskPct === parseFloat(riskPct) ? "var(--accent)" : "var(--foreground)" }}>
                      {r.riskPct}% {r.riskPct === parseFloat(riskPct) ? "◄" : ""} {r.riskPct > 3 ? "⚠️" : r.riskPct <= 1 ? "✓" : ""}
                    </td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--danger)" }}>-${r.maxLoss.toFixed(0)}</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--accent)" }}>₿{r.btcSize.toFixed(6)}</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--foreground)" }}>${r.usdSize.toLocaleString("en-US", { maximumFractionDigits: 0 })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicité</div>
        </div>

        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Crypto Position Size Calculator — Risk-Based Position Sizing for Bitcoin Trading</h2>
</div>
</div>
</div>
  );
}
