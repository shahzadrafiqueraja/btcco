"use client";

import { useState } from "react";

const EXCHANGES = [
  { name: "Binance", spot: 0.10, instant: 0.10, icon: "🟡", note: "0.075% with BNB", url: "binance.com" },
  { name: "Binance US", spot: 0.00, instant: 0.00, icon: "🟡", note: "0% on BTC/USDT", url: "binance.us" },
  { name: "Kraken", spot: 0.25, instant: 0.40, icon: "🐙", note: "Pro: 0.02%/0.05%", url: "kraken.com" },
  { name: "Coinbase Adv.", spot: 0.40, instant: 0.60, icon: "🔵", note: "Maker/taker", url: "coinbase.com" },
  { name: "Strike", spot: 0.00, instant: 0.30, icon: "⚡", note: "Lightning native", url: "strike.me" },
  { name: "Swan Bitcoin", spot: 0.99, instant: 0.99, icon: "🦢", note: "BTC-only, auto DCA", url: "swanbitcoin.com" },
  { name: "Cash App", spot: 1.76, instant: 1.76, icon: "💚", note: "Includes spread", url: "cash.app" },
  { name: "Coinbase", spot: 1.49, instant: 1.49, icon: "🔵", note: "Bank transfer", url: "coinbase.com" },
  { name: "PayPal", spot: 2.30, instant: 2.30, icon: "🔷", note: "Includes spread", url: "paypal.com" },
  { name: "Bitcoin ATM", spot: 14.00, instant: 14.00, icon: "🏧", note: "Avg US fee", url: "—" },
];

export default function ExchangeFeeComparePage() {
  const [amount, setAmount] = useState("1000");
  const [mode, setMode] = useState<"spot" | "instant">("spot");
  const [btcPrice, setBtcPrice] = useState(94000);

  const usd = parseFloat(amount) || 0;

  const results = EXCHANGES.map(ex => {
    const feeRate = mode === "spot" ? ex.spot : ex.instant;
    const feePaid = usd * (feeRate / 100);
    const effectiveUSD = usd - feePaid;
    const btcReceived = effectiveUSD / btcPrice;
    return { ...ex, feeRate, feePaid, btcReceived };
  }).sort((a, b) => b.btcReceived - a.btcReceived);

  const bestBTC = results[0]?.btcReceived || 0;
  const worstBTC = results[results.length - 1]?.btcReceived || 0;

  const fmt = (n: number, d = 2) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicitate</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🏦 Comparador de Comisioane de Schimb de Exchanges Cripto</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Compara comisiones en Binance, Coinbase, Kraken y más plataformas. Descubre qué exchange te entrega más satoshis por tu dinero.</p>

        <div className="rounded-xl p-5 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Purchase Amount (USD)</label>
              <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                <span style={{ color: "var(--accent)" }}>$</span>
                <input type="number" value={amount} onChange={e => setAmount(e.target.value)} className="flex-1 bg-transparent outline-none font-mono text-lg" style={{ color: "var(--foreground)" }} />
              </div>
              <div className="flex gap-2 mt-2">
                {[100, 500, 1000, 5000, 10000].map(v => (
                  <button key={v} onClick={() => setAmount(String(v))} className="text-xs px-2 py-1 rounded" style={{ background: usd === v ? "var(--accent)" : "var(--card)", color: usd === v ? "#000" : "var(--muted)", border: "1px solid var(--card-border)" }}>
                    ${v >= 1000 ? `${v / 1000}K` : v}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>BTC Price (USD)</label>
              <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                <span style={{ color: "var(--accent)" }}>$</span>
                <input type="number" value={btcPrice} onChange={e => setBtcPrice(parseFloat(e.target.value) || 94000)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
              </div>
            </div>
            <div>
              <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Tipo de Comision</label>
              <div className="flex gap-2">
                <button onClick={() => setMode("spot")} className="flex-1 py-2 rounded-lg text-sm font-medium" style={{ background: mode === "spot" ? "var(--accent)" : "var(--card)", color: mode === "spot" ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>Spot / Limit</button>
                <button onClick={() => setMode("instant")} className="flex-1 py-2 rounded-lg text-sm font-medium" style={{ background: mode === "instant" ? "var(--accent)" : "var(--card)", color: mode === "instant" ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>Instant Buy</button>
              </div>
            </div>
          </div>
        </div>

        {/* Savings banner */}
        <div className="rounded-xl p-4 mb-6 flex items-center justify-between" style={{ background: "rgba(63,185,80,0.1)", border: "1px solid var(--success)" }}>
          <div>
            <div className="font-semibold" style={{ color: "var(--success)" }}>💡 Best vs worst difference</div>
            <div className="text-sm" style={{ color: "var(--muted)" }}>Using the best exchange saves you ₿{(bestBTC - worstBTC).toFixed(8)} on a ${usd.toLocaleString()} purchase</div>
          </div>
          <div className="text-right">
            <div className="font-mono font-bold" style={{ color: "var(--success)" }}>+${fmt((bestBTC - worstBTC) * btcPrice)}</div>
            <div className="text-xs" style={{ color: "var(--muted)" }}>vs most expensive</div>
          </div>
        </div>

        {/* Comparison table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>
              Exchange Comparison — ${usd.toLocaleString()} purchase ({mode === "spot" ? "Spot/Limit Order" : "Instant Buy"})
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Exchange</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Comision %</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Comision Pagada</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>BTC Received</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>vs Best</th>
                </tr>
              </thead>
              <tbody>
                {results.map((ex, i) => {
                  const isBest = i === 0;
                  const isWorst = i === results.length - 1;
                  const diff = ex.btcReceived - bestBTC;
                  const diffUsd = diff * btcPrice;
                  return (
                    <tr key={ex.name} style={{ background: isBest ? "rgba(63,185,80,0.08)" : isWorst ? "rgba(248,81,73,0.08)" : i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span>{ex.icon}</span>
                          <div>
                            <div className="font-medium" style={{ color: isBest ? "var(--success)" : isWorst ? "var(--danger)" : "var(--foreground)" }}>
                              {ex.name} {isBest ? "✅ Best" : isWorst ? "❌ Worst" : ""}
                            </div>
                            <div className="text-xs" style={{ color: "var(--muted)" }}>{ex.note}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right font-mono" style={{ color: ex.feeRate === 0 ? "var(--success)" : ex.feeRate > 1 ? "var(--danger)" : "var(--muted)" }}>{ex.feeRate === 0 ? "FREE" : `${ex.feeRate}%`}</td>
                      <td className="px-4 py-3 text-right font-mono" style={{ color: "var(--danger)" }}>{ex.feePaid === 0 ? "$0.00" : `-$${fmt(ex.feePaid)}`}</td>
                      <td className="px-4 py-3 text-right font-mono font-bold" style={{ color: isBest ? "var(--success)" : "var(--foreground)" }}>₿{ex.btcReceived.toFixed(8)}</td>
                      <td className="px-4 py-3 text-right font-mono text-xs" style={{ color: isBest ? "var(--success)" : "var(--danger)" }}>
                        {isBest ? "Baseline" : `${fmt(diffUsd)} less`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicitate
</div>
</div>
</div>
</div>
  );
}
