"use client";

import { useState, useCallback, useEffect } from "react";

// Tax rates by country
const TAX_PROFILES = [
  { country: "United States", shortRate: 37, longRate: 20 },
  { country: "United Kingdom", shortRate: 20, longRate: 20 },
  { country: "Germany", shortRate: 25, longRate: 0 },
  { country: "Australia", shortRate: 45, longRate: 22.5 },
  { country: "Canada", shortRate: 33, longRate: 16.5 },
  { country: "India", shortRate: 30, longRate: 30 },
  { country: "Pakistan", shortRate: 15, longRate: 15 },
  { country: "UAE", shortRate: 0, longRate: 0 },
  { country: "Custom", shortRate: 30, longRate: 15 },
];

export default function CryptoTaxEstimatorPage() {
  const [buyPrice, setBuyPrice] = useState("30000");
  const [sellPrice, setSellPrice] = useState("65000");
  const [amount, setAmount] = useState("0.5");
  const [holdingPeriod, setHoldingPeriod] = useState<"short" | "long">("long");
  const [selectedProfile, setSelectedProfile] = useState(0);
  const [customShort, setCustomShort] = useState("30");
  const [customLong, setCustomLong] = useState("15");
  const [btcPrice, setBtcPrice] = useState<number | null>(null);

  const fetchPrice = useCallback(async () => {
    try {
      const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd");
      const json = await res.json();
      setBtcPrice(json.bitcoin.usd);
    } catch { /* fallback */ }
  }, []);

  useEffect(() => { fetchPrice(); }, [fetchPrice]);

  const profile = TAX_PROFILES[selectedProfile];
  const taxRate = holdingPeriod === "short"
    ? (selectedProfile === TAX_PROFILES.length - 1 ? parseFloat(customShort) : profile.shortRate)
    : (selectedProfile === TAX_PROFILES.length - 1 ? parseFloat(customLong) : profile.longRate);

  const buy = parseFloat(buyPrice) || 0;
  const sell = parseFloat(sellPrice) || 0;
  const btc = parseFloat(amount) || 0;
  const costBasis = buy * btc;
  const proceeds = sell * btc;
  const capitalGain = proceeds - costBasis;
  const taxLiability = capitalGain > 0 ? capitalGain * (taxRate / 100) : 0;
  const netProfit = capitalGain - taxLiability;
  const isGain = capitalGain >= 0;

  const fmt = (n: number) => `$${Math.abs(n).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Pubblicità</div>
        </div>
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🧾 Calculadora de Impuestos Criptomonedas</h1>
        <p className="mb-2" style={{ color: "var(--muted)" }}>
          Estimate your cryptocurrency capital gains tax — completely free. Tools like Koinly charge $199/year for this. We don&apos;t.
        </p>
        {btcPrice && (
          <div className="mb-4 flex items-center gap-2 text-sm">
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--success)" }} />
            <span style={{ color: "var(--muted)" }}>Prezzo BTC in Tempo Reale: <strong style={{ color: "var(--foreground)" }}>${btcPrice.toLocaleString()}</strong></span>
            <button onClick={() => setSellPrice(String(btcPrice))} className="text-xs underline ml-1" style={{ color: "var(--accent)" }}>Usar como precio de venta</button>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Transaction Details</h2>
            <div className="space-y-4">
              {[
                { label: "Prezzo di Acquisto (per BTC)", value: buyPrice, set: setBuyPrice },
                { label: "Prezzo di Vendita (per BTC)", value: sellPrice, set: setSellPrice },
                { label: "Cantidad (BTC)", value: amount, set: setAmount },
              ].map(({ label, value, set }) => (
                <div key={label}>
                  <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>{label}</label>
                  <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                    <input type="number" value={value} onChange={(e) => set(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} step="any" />
                  </div>
                </div>
              ))}

              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Período de Tenencia</label>
                <div className="flex gap-2">
                  {(["short", "long"] as const).map((p) => (
                    <button key={p} onClick={() => setHoldingPeriod(p)} className="flex-1 py-2 rounded-lg text-sm font-medium transition-all capitalize" style={{ background: holdingPeriod === p ? "var(--accent)" : "var(--card)", color: holdingPeriod === p ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                      {p}-term {p === "short" ? "(<1yr)" : "(>1yr)"}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>País / Tasa de Impuesto</label>
                <select
                  value={selectedProfile}
                  onChange={(e) => setSelectedProfile(parseInt(e.target.value))}
                  className="w-full rounded-lg px-3 py-2 text-sm outline-none"
                  style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--foreground)" }}
                >
                  {TAX_PROFILES.map((t, i) => (
                    <option key={i} value={i} style={{ background: "#161b22" }}>
                      {t.country} — {holdingPeriod === "short" ? t.shortRate : t.longRate}% {holdingPeriod}-term
                    </option>
                  ))}
                </select>
                {selectedProfile === TAX_PROFILES.length - 1 && (
                  <div className="flex gap-2 mt-2">
                    <div className="flex-1">
                      <label className="text-xs" style={{ color: "var(--muted)" }}>Tasa Corto Plazo (%)</label>
                      <input type="number" value={customShort} onChange={(e) => setCustomShort(e.target.value)} className="w-full rounded px-2 py-1 font-mono text-sm outline-none" style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--foreground)" }} />
                    </div>
                    <div className="flex-1">
                      <label className="text-xs" style={{ color: "var(--muted)" }}>Tasa Largo Plazo (%)</label>
                      <input type="number" value={customLong} onChange={(e) => setCustomLong(e.target.value)} className="w-full rounded px-2 py-1 font-mono text-sm outline-none" style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--foreground)" }} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Estimación de Impuestos</h2>
            <div className="space-y-3 mb-4">
              {[
                { label: "Base de Costo (Compra)", value: fmt(costBasis) },
                { label: "Proceeds (Sell)", value: fmt(proceeds) },
                { label: `Capital ${isGain ? "Gain" : "Loss"}`, value: fmt(capitalGain), highlight: true, isGain },
                { label: `Tax Rate (${holdingPeriod}-term)`, value: `${taxRate}%` },
                { label: "Impuesto Estimado", value: fmt(taxLiability), isRed: true },
                { label: "Profitto Netto Después de Impuestos", value: fmt(netProfit) },
              ].map(({ label, value, highlight, isGain: g, isRed }) => (
                <div key={label} className="flex justify-between py-2 border-b" style={{ borderColor: "var(--card-border)" }}>
                  <span className="text-sm" style={{ color: "var(--muted)" }}>{label}</span>
                  <span className="font-mono font-medium" style={{ color: isRed ? "var(--danger)" : highlight ? (g ? "var(--success)" : "var(--danger)") : "var(--foreground)" }}>
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-xl p-4 text-center" style={{ background: "rgba(247,147,26,0.08)", border: "1px solid rgba(247,147,26,0.3)" }}>
              <div className="text-xs mb-1" style={{ color: "var(--muted)" }}>Capital Restante (Después de Impuestos)</div>
              <div className="text-3xl font-bold font-mono" style={{ color: "var(--accent)" }}>{fmt(netProfit)}</div>
            </div>

            <p className="text-xs mt-3" style={{ color: "var(--muted)" }}>
              ⚠️ This is an estimate only. Consult a certified tax professional for your actual tax obligations.
            </p>
          </div>
        </div>

        {/* Country comparison table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Tasas de Impuestos Cripto por País</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Country</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Short-term</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Long-term</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Your Tax</th>
                </tr>
              </thead>
              <tbody>
                {TAX_PROFILES.filter(t => t.country !== "Custom").map((t, i) => {
                  const rate = holdingPeriod === "short" ? t.shortRate : t.longRate;
                  const taxAmt = capitalGain > 0 ? capitalGain * (rate / 100) : 0;
                  return (
                    <tr key={i} style={{ background: i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                      <td className="px-4 py-2" style={{ color: "var(--foreground)" }}>{t.country}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--muted)" }}>{t.shortRate}%</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--muted)" }}>{t.longRate}%</td>
                      <td className="px-4 py-2 text-right font-mono font-semibold" style={{ color: rate === 0 ? "var(--success)" : "var(--danger)" }}>
                        {rate === 0 ? "Tax Free!" : `-${fmt(taxAmt)}`}
                      </td>
                    </tr>
                  );
                })}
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
