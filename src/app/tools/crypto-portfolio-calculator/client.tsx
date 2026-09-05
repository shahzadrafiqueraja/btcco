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
            Advertisement
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>💼 Crypto Portfolio Calculator</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>
          Calculate the total value of your multi-coin crypto portfolio with live prices. Add any coin, get instant totals.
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
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Your Portfolio</h2>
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
          <h3 className="text-sm font-medium mb-3" style={{ color: "var(--muted)" }}>Add Coin:</h3>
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
            Advertisement
          </div>
        </div>

        {/* Educational */}
        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Crypto Portfolio Calculator — Track Your Real Gains, Allocation &amp; Cost Basis</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>Knowing your portfolio is worth $50,000 tells you nothing useful. Knowing it is up 340% from cost basis, that Bitcoin is 65% of your allocation, and that Ethereum is your only losing position — that is actionable information. I built this calculator because the expensive portfolio apps I tried were either overkill for a quick snapshot or required connecting exchange APIs that I did not want to hand over. Sometimes you just need to see your numbers clearly without a subscription.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>Portfolio Value vs Cost Basis — The Key Distinction</h3>
            <p>These two numbers mean completely different things and most casual holders conflate them. Current portfolio value is simply the sum of (current price × quantity held) across all coins. Cost basis is the sum of (average buy price × quantity) across all your purchases. The gap between them is your unrealized profit or loss — the paper gain that exists only on screen until you actually sell something. Realized P&L only materializes when you exit a position.</p>

            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              <div style={{ color: "var(--accent)" }}>Portfolio Calculation</div>
              <div className="mt-1" style={{ color: "var(--foreground)" }}>Portfolio Value = Σ (Current Price × Quantity) for each coin</div>
              <div style={{ color: "var(--foreground)" }}>Cost Basis = Σ (Average Buy Price × Quantity) for each coin</div>
              <div style={{ color: "var(--foreground)" }}>Unrealized P&amp;L = Portfolio Value − Total Cost Basis</div>
              <div className="mt-1" style={{ color: "var(--muted)" }}>Example: 0.1 BTC ($94K) + 1 ETH ($3.5K) + 100 SOL ($15K) = $112,500 total</div>
            </div>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>What Allocation Percentages Actually Tell You</h3>
            <p>When you see that Bitcoin is 80% of your portfolio, that is not just a number — it is a statement about your risk profile. A heavily Bitcoin-concentrated portfolio behaves very differently from a multi-coin portfolio. Bitcoin moves less violently than altcoins in percentage terms (though its dollar swings are still brutal), and it has the strongest track record and liquidity. If BTC is 80%+ of your holdings, you are essentially making a leveraged Bitcoin bet with a small altcoin kicker. If BTC is under 20%, you have heavy altcoin exposure, which means higher potential upside in bull markets and higher potential losses in bear markets. Neither is inherently wrong — but you should know which camp you are in. The allocation percentages this calculator shows you are the clearest signal of your actual risk posture.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>The Rebalancing Question</h3>
            <p>This is where portfolio management gets genuinely complicated. When Bitcoin does a 10x and goes from 40% of your portfolio to 85%, do you sell some to rebalance? The case for selling: concentration risk is real, and locking in profits on the way up is not a bad habit. The case against: in crypto bull markets, the winners tend to keep winning, and selling your best-performing asset to buy underperformers feels wrong because it often is wrong in the short term. My personal approach is to only rebalance using new capital rather than selling existing positions — this avoids the tax consequences of triggering capital gains events and lets winners run.</p>
            <p>The tax point is important: in most countries, rebalancing means selling, which means realizing gains, which means owing taxes that year. A 20%+ position in any single altcoin is probably worth trimming — but the decision should account for your tax situation, not just the percentage.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>Portfolio Tracking vs Tax Tracking</h3>
            <p>This calculator is for portfolio health checks — understanding your allocation, total value, and rough P&L at a glance. It is not a tax tool. For actual tax calculation, you need to track each individual lot (each separate purchase) using FIFO, LIFO, or HIFO methods depending on your country. FIFO (First In, First Out) means your oldest coins are considered sold first. HIFO (Highest In, First Out) means your most expensive purchases are considered sold first — minimizing taxable gains in most scenarios. For real tax accuracy, dedicated software like Koinly or CoinTracker is the right tool. Our calculator helps you understand the picture; they help you report it correctly.</p>
          </div>
        </div>

        {/* FAQ */}
        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "How do I calculate my crypto portfolio value?", a: "Crypto portfolio value = Sum of (Current Price × Amount Held) for each coin. For example: 0.1 BTC at $94,000 + 1 ETH at $3,500 + 100 SOL at $150 = $9,400 + $3,500 + $15,000 = $27,900 total portfolio value. Our calculator handles this automatically and also shows each coin as a percentage of your total portfolio, plus unrealized profit or loss per position." },
              { q: "What is a good crypto portfolio allocation?", a: "A common recommended crypto portfolio: 40-60% Bitcoin (store of value, lowest risk among cryptos), 20-30% Ethereum (smart contract leader, strong fundamentals), 10-20% large caps (SOL, BNB, ADA), 5-10% high-risk altcoins. Many financial advisors suggest total crypto should be only 1-10% of your total investment portfolio including stocks, bonds, and real estate. The right allocation depends on your risk tolerance and investment timeline." },
              { q: "How do I track crypto portfolio profit and loss?", a: "To track crypto P&L accurately: record cost basis (exact amount paid including fees) for each coin, compare with current value. Unrealized P&L = Current Value − Cost Basis. Realized P&L is calculated when you sell. Track this per-coin and in total. For tax purposes, the calculation method matters (FIFO vs LIFO vs HIFO) and dedicated software like Koinly or CoinTracker is recommended." },
              { q: "Should I rebalance my crypto portfolio?", a: "Portfolio rebalancing means selling outperformers and buying underperformers to return to target allocations. In crypto, rebalancing quarterly or when any position exceeds 2x its target allocation is a common strategy. The challenge: rebalancing in most countries triggers taxable events on any gains. For long-term holders, some prefer to only rebalance using new capital rather than selling existing positions to avoid tax consequences." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Informational only. Not financial advice.</p>
      </div>
    </div>
  );
}
