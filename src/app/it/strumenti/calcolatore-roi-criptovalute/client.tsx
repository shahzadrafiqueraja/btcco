"use client";

import { useState, useCallback, useEffect } from "react";

export default function CryptoROICalculatorPage() {
  const [initialInvestment, setInitialInvestment] = useState("1000");
  const [buyPrice, setBuyPrice] = useState("30000");
  const [currentPrice, setCurrentPrice] = useState("65000");
  const [fees, setFees] = useState("0.5");
  const [liveBtcPrice, setLiveBtcPrice] = useState<number | null>(null);

  const fetchLivePrice = useCallback(async () => {
    try {
      const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd");
      const json = await res.json();
      setLiveBtcPrice(json.bitcoin.usd);
    } catch { /* use fallback */ }
  }, []);

  useEffect(() => { fetchLivePrice(); }, [fetchLivePrice]);

  const invest = parseFloat(initialInvestment) || 0;
  const buy = parseFloat(buyPrice) || 1;
  const current = parseFloat(currentPrice) || 0;
  const feesPct = parseFloat(fees) || 0;

  const feeAmount = invest * (feesPct / 100);
  const netInvest = invest - feeAmount;
  const coinsBought = netInvest / buy;
  const currentValue = coinsBought * current;
  const profitLoss = currentValue - invest;
  const roi = ((currentValue - invest) / invest) * 100;
  const multiple = currentValue / invest;
  const isProfit = profitLoss >= 0;

  const scenarios = [
    { price: buy * 0.5, label: "-50%" },
    { price: buy * 0.75, label: "-25%" },
    { price: buy * 1.5, label: "+50%" },
    { price: buy * 2, label: "+100%" },
    { price: buy * 5, label: "+400%" },
    { price: buy * 10, label: "+900%" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Ad Top */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px solid var(--card-border)", color: "var(--muted)" }}>
            Pubblicità
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>📈 Calculadora ROI Criptomonedas</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>
          Calcola your Return on Investment for any cryptocurrency. See your exact ROI %, multiple, and profit/loss.
        </p>

        {liveBtcPrice && (
          <div className="mb-4 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--success)" }} />
            <span className="text-sm" style={{ color: "var(--muted)" }}>
              Prezzo BTC in Tempo Reale: <span className="font-mono font-semibold" style={{ color: "var(--foreground)" }}>${liveBtcPrice.toLocaleString()}</span>
              <button onClick={() => setCurrentPrice(String(liveBtcPrice))} className="ml-2 text-xs underline" style={{ color: "var(--accent)" }}>Use this price</button>
            </span>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Investment Details</h2>
            <div className="space-y-4">
              {[
                { label: "Inversión Inicial ($ USD)", value: initialInvestment, onChange: setInitialInvestment, prefix: "$" },
                { label: "Prezzo di Acquisto (USD)", value: buyPrice, onChange: setBuyPrice, prefix: "$" },
                { label: "Current / Prezzo di Vendita (USD)", value: currentPrice, onChange: setCurrentPrice, prefix: "$" },
                { label: "Trading Fees (%)", value: fees, onChange: setFees, prefix: "%" },
              ].map(({ label, value, onChange, prefix }) => (
                <div key={label}>
                  <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>{label}</label>
                  <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                    <span className="text-sm" style={{ color: "var(--accent)" }}>{prefix}</span>
                    <input
                      type="number"
                      value={value}
                      onChange={(e) => onChange(e.target.value)}
                      className="flex-1 bg-transparent outline-none font-mono"
                      style={{ color: "var(--foreground)" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Results */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Risultati</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b" style={{ borderColor: "var(--card-border)" }}>
                <span className="text-sm" style={{ color: "var(--muted)" }}>Coins Purchased</span>
                <span className="font-mono font-semibold" style={{ color: "var(--foreground)" }}>
                  {coinsBought.toFixed(8)} BTC
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b" style={{ borderColor: "var(--card-border)" }}>
                <span className="text-sm" style={{ color: "var(--muted)" }}>Current Value</span>
                <span className="font-mono font-semibold" style={{ color: "var(--foreground)" }}>
                  ${currentValue.toLocaleString("en-US", { maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b" style={{ borderColor: "var(--card-border)" }}>
                <span className="text-sm" style={{ color: "var(--muted)" }}>Fees Paid</span>
                <span className="font-mono" style={{ color: "var(--danger)" }}>
                  -${feeAmount.toFixed(2)}
                </span>
              </div>

              {/* Big ROI Display */}
              <div
                className="rounded-xl p-4 mt-2 text-center"
                style={{
                  background: isProfit ? "rgba(63,185,80,0.1)" : "rgba(248,81,73,0.1)",
                  border: `1px solid ${isProfit ? "var(--success)" : "var(--danger)"}`,
                }}
              >
                <div className="text-4xl font-bold mb-1" style={{ color: isProfit ? "var(--success)" : "var(--danger)" }}>
                  {isProfit ? "+" : ""}{roi.toFixed(2)}%
                </div>
                <div className="text-sm mb-2" style={{ color: "var(--muted)" }}>ROI</div>
                <div className="flex justify-around">
                  <div>
                    <div className="text-xs" style={{ color: "var(--muted)" }}>P&L</div>
                    <div className="font-mono font-semibold" style={{ color: isProfit ? "var(--success)" : "var(--danger)" }}>
                      {isProfit ? "+" : ""}${profitLoss.toLocaleString("en-US", { maximumFractionDigits: 2 })}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs" style={{ color: "var(--muted)" }}>Multiple</div>
                    <div className="font-mono font-semibold" style={{ color: "var(--foreground)" }}>
                      {multiple.toFixed(2)}x
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scenario Table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Escenarios de Precio (según tu inversión)</h2>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Scenario</th>
                <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Price</th>
                <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Value</th>
                <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>ROI</th>
              </tr>
            </thead>
            <tbody>
              {scenarios.map((s, i) => {
                const val = coinsBought * s.price;
                const r = ((val - invest) / invest) * 100;
                const pos = r >= 0;
                return (
                  <tr key={i} className="border-b last:border-0" style={{ borderColor: "var(--card-border)", background: i % 2 === 0 ? "var(--background)" : "var(--card)" }}>
                    <td className="px-4 py-3" style={{ color: pos ? "var(--success)" : "var(--danger)" }}>{s.label}</td>
                    <td className="px-4 py-3 text-right font-mono" style={{ color: "var(--foreground)" }}>${s.price.toLocaleString("en-US", { maximumFractionDigits: 0 })}</td>
                    <td className="px-4 py-3 text-right font-mono" style={{ color: "var(--foreground)" }}>${val.toLocaleString("en-US", { maximumFractionDigits: 2 })}</td>
                    <td className="px-4 py-3 text-right font-mono font-bold" style={{ color: pos ? "var(--success)" : "var(--danger)" }}>{pos ? "+" : ""}{r.toFixed(1)}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Ad Bottom */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px solid var(--card-border)", color: "var(--muted)" }}>
            Pubblicità
</div>
</div>
</div>
</div>
  );
}
