"use client";

import { useState, useCallback, useEffect } from "react";

interface Coin {
  id: string;
  symbol: string;
  name: string;
  amount: string;
  price?: number;
}

const POPULAR_COINS = [
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin" },
  { id: "ethereum", symbol: "ETH", name: "Ethereum" },
  { id: "binancecoin", symbol: "BNB", name: "BNB" },
  { id: "solana", symbol: "SOL", name: "Solana" },
  { id: "ripple", symbol: "XRP", name: "XRP" },
  { id: "cardano", symbol: "ADA", name: "Cardano" },
  { id: "dogecoin", symbol: "DOGE", name: "Dogecoin" },
  { id: "tron", symbol: "TRX", name: "TRON" },
];

export default function CryptoPortfolioCalculatorPage() {
  const [coins, setCoins] = useState<Coin[]>([
    { id: "bitcoin", symbol: "BTC", name: "Bitcoin", amount: "0.1" },
    { id: "ethereum", symbol: "ETH", name: "Ethereum", amount: "1" },
  ]);
  const [prices, setPrices] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("");
  const [currency, setCurrency] = useState("usd");

  const fetchPrices = useCallback(async () => {
    setLoading(true);
    try {
      const ids = coins.map((c) => c.id).join(",");
      const res = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=${currency}`
      );
      const json = await res.json();
      const p: Record<string, number> = {};
      Object.keys(json).forEach((k) => { p[k] = json[k][currency]; });
      setPrices(p);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch {
      setPrices({ bitcoin: 65000, ethereum: 3200, binancecoin: 580, solana: 150 });
    } finally {
      setLoading(false);
    }
  }, [coins, currency]);

  useEffect(() => { fetchPrices(); }, []);

  const addCoin = (coinId: string) => {
    const coin = POPULAR_COINS.find((c) => c.id === coinId);
    if (!coin || coins.find((c) => c.id === coinId)) return;
    setCoins((prev) => [...prev, { ...coin, amount: "1" }]);
  };

  const updateAmount = (idx: number, val: string) => {
    setCoins((prev) => prev.map((c, i) => i === idx ? { ...c, amount: val } : c));
  };

  const removeCoin = (idx: number) => {
    setCoins((prev) => prev.filter((_, i) => i !== idx));
  };

  const portfolioItems = coins.map((c) => ({
    ...c,
    price: prices[c.id] || 0,
    value: (parseFloat(c.amount) || 0) * (prices[c.id] || 0),
  }));

  const totalValue = portfolioItems.reduce((sum, c) => sum + c.value, 0);

  const currencySymbols: Record<string, string> = { usd: "$", eur: "€", gbp: "£", pkr: "₨", inr: "₹" };
  const sym = currencySymbols[currency] || "$";

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Ad Top */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px solid var(--card-border)", color: "var(--muted)" }}>
            Publicidad
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>💼 Calculadora de Cartera Cripto</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>
          Calcular the total value of your multi-coin crypto portfolio with live prices. Add any coin, get instant totals.
        </p>

        {/* Controls */}
        <div className="flex flex-wrap gap-3 mb-6 items-center">
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="rounded-lg px-3 py-2 text-sm outline-none"
            style={{ background: "var(--card)", border: "1px solid var(--card-border)", color: "var(--foreground)" }}
          >
            {Object.keys(currencySymbols).map((c) => (
              <option key={c} value={c}>{c.toUpperCase()}</option>
            ))}
          </select>
          <button
            onClick={fetchPrices}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all hover:opacity-90"
            style={{ background: "var(--accent)", color: "#000" }}
          >
            {loading ? "Loading..." : "🔄 Update Prices"}
          </button>
          {lastUpdated && (
            <span className="text-xs" style={{ color: "var(--muted)" }}>Updated: {lastUpdated}</span>
          )}
        </div>

        {/* Portfolio Table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3 flex items-center justify-between" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Tu Portafolio</h2>
            <div className="text-lg font-bold font-mono" style={{ color: "var(--accent)" }}>
              {sym}{totalValue.toLocaleString("en-US", { maximumFractionDigits: 2 })}
            </div>
          </div>
          <div className="divide-y" style={{ borderColor: "var(--card-border)" }}>
            {portfolioItems.map((coin, i) => {
              const pct = totalValue > 0 ? (coin.value / totalValue) * 100 : 0;
              return (
                <div key={i} className="px-4 py-3" style={{ background: i % 2 === 0 ? "var(--background)" : "var(--card)" }}>
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold" style={{ color: "var(--foreground)" }}>{coin.name}</span>
                        <span className="text-xs font-mono px-1 rounded" style={{ background: "var(--background)", color: "var(--accent)" }}>{coin.symbol}</span>
                      </div>
                      <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                        {sym}{coin.price.toLocaleString("en-US", { maximumFractionDigits: 2 })} per coin
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        value={coin.amount}
                        onChange={(e) => updateAmount(i, e.target.value)}
                        className="w-24 rounded-lg px-2 py-1 text-right font-mono text-sm outline-none"
                        style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--foreground)" }}
                        step="any"
                        min="0"
                      />
                      <div className="text-right min-w-[100px]">
                        <div className="font-mono font-semibold" style={{ color: "var(--foreground)" }}>
                          {sym}{coin.value.toLocaleString("en-US", { maximumFractionDigits: 2 })}
                        </div>
                        <div className="text-xs" style={{ color: "var(--muted)" }}>{pct.toFixed(1)}%</div>
                      </div>
                      <button
                        onClick={() => removeCoin(i)}
                        className="text-lg hover:opacity-70 transition-opacity"
                        style={{ color: "var(--danger)" }}
                        title="Remove"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                  {/* Progress bar */}
                  <div className="mt-2 h-1 rounded-full overflow-hidden" style={{ background: "var(--card-border)" }}>
                    <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: "var(--accent)" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Add Coins */}
        <div className="rounded-xl p-4 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h3 className="text-sm font-medium mb-3" style={{ color: "var(--muted)" }}>Añadir Criptomoneda:</h3>
          <div className="flex flex-wrap gap-2">
            {POPULAR_COINS.filter((c) => !coins.find((pc) => pc.id === c.id)).map((coin) => (
              <button
                key={coin.id}
                onClick={() => addCoin(coin.id)}
                className="px-3 py-1 rounded-full text-sm transition-all hover:opacity-90"
                style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: "var(--foreground)" }}
              >
                + {coin.symbol}
              </button>
            ))}
          </div>
        </div>

        {/* Ad Bottom */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px solid var(--card-border)", color: "var(--muted)" }}>
            Publicidad
</div>
</div>
</div>
</div>
  );
}
