"use client";

import { useState, useCallback, useEffect } from "react";

// Steuersätze nach Ländern
const TAX_PROFILES = [
  { country: "Deutschland", shortRate: 25, longRate: 0 },
  { country: "Österreich", shortRate: 27.5, longRate: 27.5 },
  { country: "Schweiz", shortRate: 0, longRate: 0 },
  { country: "Vereinigte Staaten", shortRate: 37, longRate: 20 },
  { country: "Vereinigtes Königreich", shortRate: 20, longRate: 20 },
  { country: "Australien", shortRate: 45, longRate: 22.5 },
  { country: "Kanada", shortRate: 33, longRate: 16.5 },
  { country: "VAE (Dubai)", shortRate: 0, longRate: 0 },
  { country: "Benutzerdefiniert", shortRate: 25, longRate: 0 },
];

export default function CryptoTaxEstimatorPage() {
  const [buyPrice, setBuyPrice] = useState("30000");
  const [sellPrice, setSellPrice] = useState("65000");
  const [amount, setAmount] = useState("0.5");
  const [holdingPeriod, setHoldingPeriod] = useState<"short" | "long">("long");
  const [selectedProfile, setSelectedProfile] = useState(0);
  const [customShort, setCustomShort] = useState("25");
  const [customLong, setCustomLong] = useState("0");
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

  const fmt = (n: number) => `$${Math.abs(n).toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Werbung</div>
        </div>
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🧾 Krypto Steuerrechner</h1>
        <p className="mb-2" style={{ color: "var(--muted)" }}>
          Berechnen Sie Ihre Krypto-Kapitalertragsteuer schnell und kostenlos. Beachten Sie die 1-Jahres-Haltefrist in Deutschland (nach 1 Jahr steuerfrei).
        </p>
        {btcPrice && (
          <div className="mb-4 flex items-center gap-2 text-sm">
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--success)" }} />
            <span style={{ color: "var(--muted)" }}>Aktueller BTC-Kurs: <strong style={{ color: "var(--foreground)" }}>${btcPrice.toLocaleString("de-DE")}</strong></span>
            <button onClick={() => setSellPrice(String(btcPrice))} className="text-xs underline ml-1" style={{ color: "var(--accent)" }}>Als Verkaufspreis nutzen</button>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Transaktionsdetails</h2>
            <div className="space-y-4">
              {[
                { label: "Kaufpreis (pro BTC in USD)", value: buyPrice, set: setBuyPrice },
                { label: "Verkaufspreis (pro BTC in USD)", value: sellPrice, set: setSellPrice },
                { label: "Menge (BTC)", value: amount, set: setAmount },
              ].map(({ label, value, set }) => (
                <div key={label}>
                  <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>{label}</label>
                  <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                    <input type="number" value={value} onChange={(e) => set(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} step="any" />
                  </div>
                </div>
              ))}

              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Haltedauer</label>
                <div className="flex gap-2">
                  {[
                    { key: "short", label: "Kurzfristig (< 1 Jahr)" },
                    { key: "long", label: "Langfristig (> 1 Jahr)" },
                  ].map((p) => (
                    <button key={p.key} onClick={() => setHoldingPeriod(p.key as "short" | "long")} className="flex-1 py-2 rounded-lg text-sm font-medium transition-all" style={{ background: holdingPeriod === p.key ? "var(--accent)" : "var(--card)", color: holdingPeriod === p.key ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Land / Steuersatz</label>
                <select
                  value={selectedProfile}
                  onChange={(e) => setSelectedProfile(parseInt(e.target.value))}
                  className="w-full rounded-lg px-3 py-2 text-sm outline-none"
                  style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--foreground)" }}
                >
                  {TAX_PROFILES.map((t, i) => (
                    <option key={i} value={i} style={{ background: "#161b22" }}>
                      {t.country} — {holdingPeriod === "short" ? t.shortRate : t.longRate}% ({holdingPeriod === "short" ? "kurzfristig" : "langfristig"})
                    </option>
                  ))}
                </select>
                {selectedProfile === TAX_PROFILES.length - 1 && (
                  <div className="flex gap-2 mt-2">
                    <div className="flex-1">
                      <label className="text-xs" style={{ color: "var(--muted)" }}>Steuersatz Kurzfristig (%)</label>
                      <input type="number" value={customShort} onChange={(e) => setCustomShort(e.target.value)} className="w-full rounded px-2 py-1 font-mono text-sm outline-none" style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--foreground)" }} />
                    </div>
                    <div className="flex-1">
                      <label className="text-xs" style={{ color: "var(--muted)" }}>Steuersatz Langfristig (%)</label>
                      <input type="number" value={customLong} onChange={(e) => setCustomLong(e.target.value)} className="w-full rounded px-2 py-1 font-mono text-sm outline-none" style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--foreground)" }} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Steuerschätzung</h2>
            <div className="space-y-3 mb-4">
              {[
                { label: "Anschaffungskosten (Kauf)", value: fmt(costBasis) },
                { label: "Verkaufserlös", value: fmt(proceeds) },
                { label: `Kapital${isGain ? "gewinn" : "verlust"}`, value: fmt(capitalGain), highlight: true, isGain },
                { label: `Angewendeter Steuersatz`, value: `${taxRate}%` },
                { label: "Geschätzte Steuerlast", value: fmt(taxLiability), isRed: true },
                { label: "Nettogewinn nach Steuern", value: fmt(netProfit) },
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
              <div className="text-xs mb-1" style={{ color: "var(--muted)" }}>Netto-Auszahlung (nach Steuern)</div>
              <div className="text-3xl font-bold font-mono" style={{ color: "var(--accent)" }}>{fmt(netProfit)}</div>
            </div>

            <p className="text-xs mt-3" style={{ color: "var(--muted)" }}>
              ⚠️ Nur eine unverbindliche Schätzung. Konsultieren Sie einen Steuerberater für Ihre individuelle Steuersituation.
            </p>
          </div>
        </div>

        {/* Country comparison table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Krypto-Steuersätze im Ländervergleich</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Land</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Kurzfristig (&lt; 1 J.)</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Langfristig (&gt; 1 J.)</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Ihre geschätzte Steuer</th>
                </tr>
              </thead>
              <tbody>
                {TAX_PROFILES.filter(t => t.country !== "Benutzerdefiniert").map((t, i) => {
                  const rate = holdingPeriod === "short" ? t.shortRate : t.longRate;
                  const taxAmt = capitalGain > 0 ? capitalGain * (rate / 100) : 0;
                  return (
                    <tr key={i} style={{ background: i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                      <td className="px-4 py-2" style={{ color: "var(--foreground)" }}>{t.country}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--muted)" }}>{t.shortRate}%</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--muted)" }}>{t.longRate}%</td>
                      <td className="px-4 py-2 text-right font-mono font-semibold" style={{ color: rate === 0 ? "var(--success)" : "var(--danger)" }}>
                        {rate === 0 ? "Steuerfrei!" : `-${fmt(taxAmt)}`}
                      </td>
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
