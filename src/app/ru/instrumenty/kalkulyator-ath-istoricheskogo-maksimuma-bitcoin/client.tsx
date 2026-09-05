"use client";

import { useState, useCallback, useEffect } from "react";

const BITCOIN_ATHS = [
  { date: "Jun 8, 2011", price: 31.91, note: "First major ATH" },
  { date: "Apr 9, 2013", price: 265, note: "First mainstream attention" },
  { date: "Nov 29, 2013", price: 1242, note: "Silk Road era" },
  { date: "Dec 16, 2017", price: 19891, note: "First big retail ATH" },
  { date: "Oct 20, 2021", price: 66974, note: "Institutional adoption ATH" },
  { date: "Jan 20, 2025", price: 109026, note: "ETF + Trump era ATH" },
];

export default function BitcoinATHCalculatorPage() {
  const [investment, setInvestment] = useState("1000");
  const [buyPrice, setBuyPrice] = useState("30000");
  const [currentPrice, setCurrentPrice] = useState<number>(65000);
  const [loading, setLoading] = useState(false);

  const fetchPrice = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd");
      const json = await res.json();
      setCurrentPrice(json.bitcoin.usd);
    } catch { /* fallback */ }
    setLoading(false);
  }, []);

  useEffect(() => { fetchPrice(); }, [fetchPrice]);

  const invest = parseFloat(investment) || 0;
  const buy = parseFloat(buyPrice) || 1;
  const btcOwned = invest / buy;
  const currentAtValue = btcOwned * currentPrice;
  const currentRoi = ((currentAtValue - invest) / invest) * 100;

  const athScenarios = BITCOIN_ATHS.map((ath) => {
    const valueAtAth = btcOwned * ath.price;
    const roi = ((valueAtAth - invest) / invest) * 100;
    const isAboveCurrentPrice = ath.price > currentPrice;
    return { ...ath, valueAtAth, roi, isAboveCurrentPrice };
  });

  const newATHScenarios = [120000, 150000, 200000, 250000, 500000, 1000000].map((price) => {
    const val = btcOwned * price;
    const roi = ((val - invest) / invest) * 100;
    return { price, val, roi };
  });

  const fmt = (n: number) => `$${Math.abs(n).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Реклама</div>
        </div>
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🏔️ Калькулятор Исторического Максимума (ATH) Bitcoin</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Рассчитайте процент падения от исторического максимума (ATH) и необходимый рост для достижения нового рекорда.</p>

        {/* Current ATH banner */}
        <div className="rounded-xl p-4 mb-6 flex items-center gap-4" style={{ background: "rgba(247,147,26,0.08)", border: "1px solid rgba(247,147,26,0.3)" }}>
          <span className="text-3xl">🏆</span>
          <div>
            <div className="font-bold" style={{ color: "var(--accent)" }}>Máximo Histórico Actual: $109,026</div>
            <div className="text-sm" style={{ color: "var(--muted)" }}>Alcanzado en enero 2025 • En Vivo BTC: <strong style={{ color: "var(--foreground)" }}>{loading ? "..." : `$${currentPrice.toLocaleString()}`}</strong>
              <button onClick={fetchPrice} className="ml-2 text-xs underline" style={{ color: "var(--accent)" }}>Обновить</button>
            </div>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Tu Inversión</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Сумма Инвестиций (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={investment} onChange={(e) => setInvestment(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Цена Покупки (USD per BTC)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={buyPrice} onChange={(e) => setBuyPrice(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
                {/* Quick buy price presets */}
                <div className="flex flex-wrap gap-1 mt-2">
                  {[10000, 20000, 30000, 50000, 65000].map((p) => (
                    <button key={p} onClick={() => setBuyPrice(String(p))} className="text-xs px-2 py-0.5 rounded" style={{ background: "var(--card)", color: "var(--muted)", border: "1px solid var(--card-border)" }}>
                      ${p.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>
              <div className="pt-2 border-t" style={{ borderColor: "var(--card-border)" }}>
                <div className="flex justify-between text-sm">
                  <span style={{ color: "var(--muted)" }}>BTC Owned:</span>
                  <span className="font-mono font-bold" style={{ color: "var(--accent)" }}>₿ {btcOwned.toFixed(8)}</span>
                </div>
                <div className="flex justify-between text-sm mt-1">
                  <span style={{ color: "var(--muted)" }}>Valor Actual:</span>
                  <span className="font-mono font-bold" style={{ color: currentRoi >= 0 ? "var(--success)" : "var(--danger)" }}>
                    {fmt(currentAtValue)} ({currentRoi >= 0 ? "+" : ""}{currentRoi.toFixed(1)}%)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Future ATH scenarios */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Future ATH Projections</h2>
            <div className="space-y-2">
              {newATHScenarios.map(({ price, val, roi }) => (
                <div key={price} className="flex items-center justify-between rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span className="font-mono text-sm font-semibold" style={{ color: "var(--accent)" }}>{fmt(price)}</span>
                  <span className="font-mono text-sm" style={{ color: "var(--foreground)" }}>{fmt(val)}</span>
                  <span className="text-xs font-bold" style={{ color: "var(--success)" }}>+{roi.toFixed(0)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Historical ATH table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Value at Each Historical Bitcoin ATH</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>ATH Date</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Precio ATH</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Your Value</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>ROI</th>
                </tr>
              </thead>
              <tbody>
                {athScenarios.map((ath, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                    <td className="px-4 py-2">
                      <div style={{ color: "var(--foreground)" }}>{ath.date}</div>
                      <div className="text-xs" style={{ color: "var(--muted)" }}>{ath.note}</div>
                    </td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--accent)" }}>${ath.price.toLocaleString()}</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: ath.valueAtAth > invest ? "var(--success)" : "var(--danger)" }}>
                      {fmt(ath.valueAtAth)}
                    </td>
                    <td className="px-4 py-2 text-right font-mono font-bold" style={{ color: ath.roi >= 0 ? "var(--success)" : "var(--danger)" }}>
                      {ath.roi >= 0 ? "+" : ""}{ath.roi.toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Реклама
</div>
</div>
</div>
</div>
  );
}
