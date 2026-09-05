"use client";

import { useState, useCallback, useEffect } from "react";

export default function BitcoinFutureValuePage() {
  const [currentHolding, setCurrentHolding] = useState("0.1");
  const [targetPrice, setTargetPrice] = useState("200000");
  const [liveBtcPrice, setLiveBtcPrice] = useState<number>(65000);
  const [additionalBTC, setAdditionalBTC] = useState("0");

  const fetchLivePrice = useCallback(async () => {
    try {
      const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd");
      const json = await res.json();
      setLiveBtcPrice(json.bitcoin.usd);
    } catch { /* fallback */ }
  }, []);

  useEffect(() => { fetchLivePrice(); }, [fetchLivePrice]);

  const btc = parseFloat(currentHolding) || 0;
  const extra = parseFloat(additionalBTC) || 0;
  const totalBtc = btc + extra;
  const target = parseFloat(targetPrice) || 0;
  const currentValue = totalBtc * liveBtcPrice;
  const futureValue = totalBtc * target;
  const gain = futureValue - currentValue;
  const gainPct = currentValue > 0 ? ((futureValue - currentValue) / currentValue) * 100 : 0;

  const priceScenarios = [
    { label: "$100K", price: 100000 },
    { label: "$200K", price: 200000 },
    { label: "$500K", price: 500000 },
    { label: "$1M", price: 1000000 },
    { label: "$2M", price: 2000000 },
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Ad Top */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px solid var(--card-border)", color: "var(--muted)" }}>
            Реклама
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🚀 Калькулятор Будущей Стоимости Bitcoin</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Спрогнозируйте стоимость вашего портфеля, если цена Bitcoin достигнет $200 000, $500 000 или Proyeksikan nilai portofolio Anda jika harga Bitcoin mencapai $200.000, $500.000, atau Estimează valoarea viitoare a portofoliului tău dacă Bitcoin atinge 200.000 $, 500.000 $ sau 1 milion USD. juta per koin. 000 000.</p>

        <div className="flex items-center gap-2 mb-6 p-3 rounded-lg" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--success)" }} />
          <span className="text-sm" style={{ color: "var(--muted)" }}>
            Текущая цена BTC: <span className="font-mono font-bold" style={{ color: "var(--foreground)" }}>${liveBtcPrice.toLocaleString()}</span>
          </span>
          <button onClick={fetchLivePrice} className="ml-auto text-xs" style={{ color: "var(--accent)" }}>Обновить</button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Tus Tenencias</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Tenencias Actuales de BTC</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>₿</span>
                  <input type="number" value={currentHolding} onChange={(e) => setCurrentHolding(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} step="0.00000001" />
                </div>
              </div>
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Additional BTC to Buy</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>₿</span>
                  <input type="number" value={additionalBTC} onChange={(e) => setAdditionalBTC(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} step="0.00000001" />
                </div>
              </div>
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Target BTC Price (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={targetPrice} onChange={(e) => setTargetPrice(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {priceScenarios.map((s) => (
                  <button key={s.label} onClick={() => setTargetPrice(String(s.price))} className="px-3 py-1 rounded-full text-xs font-semibold transition-all" style={{ background: parseFloat(targetPrice) === s.price ? "var(--accent)" : "var(--background)", color: parseFloat(targetPrice) === s.price ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Valor Proyectado</h2>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b" style={{ borderColor: "var(--card-border)" }}>
                <span className="text-sm" style={{ color: "var(--muted)" }}>Total BTC</span>
                <span className="font-mono font-semibold" style={{ color: "var(--foreground)" }}>₿ {totalBtc.toFixed(8)}</span>
              </div>
              <div className="flex justify-between py-2 border-b" style={{ borderColor: "var(--card-border)" }}>
                <span className="text-sm" style={{ color: "var(--muted)" }}>Current Value</span>
                <span className="font-mono" style={{ color: "var(--foreground)" }}>${currentValue.toLocaleString("en-US", { maximumFractionDigits: 2 })}</span>
              </div>
              <div className="rounded-xl p-4 mt-2 text-center" style={{ background: "rgba(247,147,26,0.1)", border: "1px solid var(--accent)" }}>
                <div className="text-xs mb-1" style={{ color: "var(--muted)" }}>At ${Number(targetPrice).toLocaleString()} per BTC</div>
                <div className="text-4xl font-bold mb-1" style={{ color: "var(--accent)" }}>
                  ${futureValue.toLocaleString("en-US", { maximumFractionDigits: 0 })}
                </div>
                <div className="flex justify-around mt-2">
                  <div>
                    <div className="text-xs" style={{ color: "var(--muted)" }}>Gain</div>
                    <div className="font-mono font-semibold" style={{ color: "var(--success)" }}>+${gain.toLocaleString("en-US", { maximumFractionDigits: 0 })}</div>
                  </div>
                  <div>
                    <div className="text-xs" style={{ color: "var(--muted)" }}>ROI</div>
                    <div className="font-mono font-semibold" style={{ color: "var(--success)" }}>+{gainPct.toFixed(1)}%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scenario Table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Multi-Scenario Projection ({totalBtc.toFixed(4)} BTC)</h2>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>BTC Price</th>
                <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Valor del Portafolio</th>
                <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Gain</th>
                <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>ROI</th>
              </tr>
            </thead>
            <tbody>
              {[100000, 200000, 500000, 1000000, 2000000, 5000000].map((price, i) => {
                const val = totalBtc * price;
                const g = val - currentValue;
                const r = currentValue > 0 ? ((val - currentValue) / currentValue) * 100 : 0;
                return (
                  <tr key={i} className="border-b last:border-0" style={{ borderColor: "var(--card-border)", background: i % 2 === 0 ? "var(--background)" : "var(--card)" }}>
                    <td className="px-4 py-3 font-mono" style={{ color: "var(--accent)" }}>${price.toLocaleString()}</td>
                    <td className="px-4 py-3 text-right font-mono" style={{ color: "var(--foreground)" }}>${val.toLocaleString("en-US", { maximumFractionDigits: 0 })}</td>
                    <td className="px-4 py-3 text-right font-mono" style={{ color: "var(--success)" }}>+${g.toLocaleString("en-US", { maximumFractionDigits: 0 })}</td>
                    <td className="px-4 py-3 text-right font-mono font-bold" style={{ color: "var(--success)" }}>+{r.toFixed(0)}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Ad Bottom */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px solid var(--card-border)", color: "var(--muted)" }}>
            Реклама
</div>
</div>
</div>
</div>
  );
}
