"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";

const COINS = [
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin", emoji: "₿" },
  { id: "ethereum", symbol: "ETH", name: "Ethereum", emoji: "Ξ" },
  { id: "solana", symbol: "SOL", name: "Solana", emoji: "◎" },
  { id: "binancecoin", symbol: "BNB", name: "BNB", emoji: "🔶" },
  { id: "cardano", symbol: "ADA", name: "Cardano", emoji: "₳" },
];

export default function CalculadoraProfitsBitcoinClient() {
  const [coinId, setCoinId] = useState("bitcoin");
  const [buyPrice, setBuyPrice] = useState("30000");
  const [sellPrice, setSellPrice] = useState("65000");
  const [investment, setInvestment] = useState("1000");
  const [investFee, setInvestFee] = useState("0.1");
  const [exitFee, setExitFee] = useState("0.1");
  const [livePrice, setLivePrice] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedCoin = COINS.find(c => c.id === coinId) ?? COINS[0];

  const fetchLivePrice = useCallback(async (id: string) => {
    try {
      const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${id}&vs_currencies=usd`);
      const json = await res.json();
      setLivePrice(json[id]?.usd ?? null);
    } catch { /* ignore */ }
  }, []);

  useEffect(() => { fetchLivePrice(coinId); }, [fetchLivePrice, coinId]);

  const buy = parseFloat(buyPrice) || 1;
  const sell = parseFloat(sellPrice) || 0;
  const invest = parseFloat(investment) || 0;
  const entryFee = parseFloat(investFee) || 0;
  const exitFeeVal = parseFloat(exitFee) || 0;

  const entryFeeAmount = invest * (entryFee / 100);
  const netInvest = invest - entryFeeAmount;
  const cryptoBought = netInvest / buy;
  const grossSell = cryptoBought * sell;
  const exitFeeAmount = grossSell * (exitFeeVal / 100);
  const netSell = grossSell - exitFeeAmount;
  const profitLoss = netSell - invest;
  const roi = invest > 0 ? (profitLoss / invest) * 100 : 0;
  const multiple = invest > 0 ? netSell / invest : 0;
  const totalFees = entryFeeAmount + exitFeeAmount;
  const breakEvenPrice = (invest / ((netInvest / buy) * (1 - exitFeeVal / 100)));
  const isProfit = profitLoss >= 0;

  const fmt = (n: number) => n.toLocaleString("es-ES", { maximumFractionDigits: 2, minimumFractionDigits: 2 });

  const handleDistribuie = () => {
    const url = new URL(window.location.href);
    url.searchParams.set("coin", coinId);
    url.searchParams.set("buy", buyPrice);
    url.searchParams.set("sell", sellPrice);
    url.searchParams.set("inv", investment);
    navigator.clipboard.writeText(url.toString()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Ad superior */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicitate</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>💰 Calculadora de Profits Cripto</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Calcula tus beneficios o pérdidas netas tras comisiones en Bitcoin, Ethereum, Solana y más criptomonedas.</p>

        {/* Selector de Criptomoneda */}
        <div className="mb-4 flex flex-wrap gap-2">
          {COINS.map(coin => (
            <button key={coin.id} onClick={() => { setCoinId(coin.id); setLivePrice(null); }}
              className="text-sm px-3 py-1.5 rounded-lg font-medium transition-all hover:opacity-90"
              style={{ background: coinId === coin.id ? "var(--accent)" : "var(--card)", color: coinId === coin.id ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
              {coin.emoji} {coin.name} ({coin.symbol})
            </button>
          ))}
        </div>

        {/* Live Price Bar */}
        {livePrice && (
          <div className="mb-4 p-3 rounded-lg flex items-center justify-between text-sm" style={{ background: "rgba(247,147,26,0.08)", border: "1px solid rgba(247,147,26,0.2)" }}>
            <span style={{ color: "var(--muted)" }}>Precio actual de {selectedCoin.name}: <strong style={{ color: "var(--accent)" }}>${fmt(livePrice)} USD</strong></span>
            <div className="flex gap-2">
              <button onClick={() => setBuyPrice(String(livePrice))} className="text-xs px-2 py-1 rounded" style={{ background: "var(--card)", border: "1px solid var(--card-border)", color: "var(--foreground)" }}>Fijar compra</button>
              <button onClick={() => setSellPrice(String(livePrice))} className="text-xs px-2 py-1 rounded" style={{ background: "var(--card)", border: "1px solid var(--card-border)", color: "var(--foreground)" }}>Fijar venta</button>
            </div>
          </div>
        )}

        {/* Panel de Entradas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="rounded-xl p-5" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="text-base font-semibold mb-4" style={{ color: "var(--foreground)" }}>Datos de Entrada</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: "var(--muted)" }}>Inversión Inicial ($ USD)</label>
                <input type="number" value={investment} onChange={e => setInvestment(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-sm font-mono focus:outline-none"
                  style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--foreground)" }} />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: "var(--muted)" }}>Preț de Cumpărare ($ USD)</label>
                <input type="number" value={buyPrice} onChange={e => setBuyPrice(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-sm font-mono focus:outline-none"
                  style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--foreground)" }} />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: "var(--muted)" }}>Preț de Vânzare ($ USD)</label>
                <input type="number" value={sellPrice} onChange={e => setSellPrice(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-sm font-mono focus:outline-none"
                  style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--foreground)" }} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1" style={{ color: "var(--muted)" }}>Tarifa Compra (%)</label>
                  <input type="number" step="0.05" value={investFee} onChange={e => setInvestFee(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg text-sm font-mono focus:outline-none"
                    style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--foreground)" }} />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1" style={{ color: "var(--muted)" }}>Tarifa Venta (%)</label>
                  <input type="number" step="0.05" value={exitFee} onChange={e => setExitFee(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg text-sm font-mono focus:outline-none"
                    style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--foreground)" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Panel de Rezultate */}
          <div className="rounded-xl p-5 flex flex-col justify-between" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-semibold" style={{ color: "var(--foreground)" }}>Resultado Financiero</h2>
                <button onClick={handleDistribuie} className="text-xs px-2.5 py-1 rounded transition-colors" style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: copied ? "var(--success)" : "var(--muted)" }}>
                  {copied ? "✓ Link copiat!" : "Distribuie"}
                </button>
              </div>

              {/* Tarjeta de Beneficio */}
              <div className="p-4 rounded-xl mb-4 text-center" style={{ background: isProfit ? "rgba(63,185,80,0.1)" : "rgba(248,81,73,0.1)", border: `1px solid ${isProfit ? "var(--success)" : "var(--danger)"}` }}>
                <div className="text-xs font-medium mb-1" style={{ color: isProfit ? "var(--success)" : "var(--danger)" }}>
                  {isProfit ? "PROFIT NET TOTAL" : "PIERDERE NETĂ TOTALĂ"}
                </div>
                <div className="text-3xl font-bold font-mono" style={{ color: isProfit ? "var(--success)" : "var(--danger)" }}>
                  {isProfit ? "+" : ""}${fmt(profitLoss)} USD
                </div>
                <div className="text-sm font-mono mt-1" style={{ color: isProfit ? "var(--success)" : "var(--danger)" }}>
                  {isProfit ? "+" : ""}{fmt(roi)}% · {multiple.toFixed(2)}x retorno
                </div>
              </div>

              {/* Métricas detalladas */}
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between py-1 border-b" style={{ borderColor: "var(--card-border)" }}>
                  <span style={{ color: "var(--muted)" }}>Valor total al vender:</span>
                  <span className="font-mono font-semibold" style={{ color: "var(--foreground)" }}>${fmt(netSell)} USD</span>
                </div>
                <div className="flex justify-between py-1 border-b" style={{ borderColor: "var(--card-border)" }}>
                  <span style={{ color: "var(--muted)" }}>{selectedCoin.symbol} adquirido:</span>
                  <span className="font-mono font-semibold" style={{ color: "var(--foreground)" }}>{cryptoBought.toFixed(6)} {selectedCoin.symbol}</span>
                </div>
                <div className="flex justify-between py-1 border-b" style={{ borderColor: "var(--card-border)" }}>
                  <span style={{ color: "var(--muted)" }}>Comisioane de Schimb totales pagadas:</span>
                  <span className="font-mono" style={{ color: "var(--danger)" }}>-${fmt(totalFees)} USD</span>
                </div>
                <div className="flex justify-between py-1">
                  <span style={{ color: "var(--muted)" }}>Precio de equilibrio:</span>
                  <span className="font-mono font-semibold" style={{ color: "var(--accent)" }}>${fmt(breakEvenPrice)} USD</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ad inferior */}
        <div className="my-8 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Publicitate</div>
        </div>
      </div>
    </div>
  );
}
