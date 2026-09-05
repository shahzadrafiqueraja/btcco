"use client";

import { useState, useCallback, useEffect } from "react";

const COINS = [
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin", emoji: "₿" },
  { id: "ethereum", symbol: "ETH", name: "Ethereum", emoji: "Ξ" },
  { id: "solana", symbol: "SOL", name: "Solana", emoji: "◎" },
  { id: "binancecoin", symbol: "BNB", name: "BNB", emoji: "🔶" },
  { id: "cardano", symbol: "ADA", name: "Cardano", emoji: "₳" },
];

export default function BitcoinProfitCalculatorPage() {
  const [coinId, setCoinId] = useState("bitcoin");
  const [buyPrice, setBuyPrice] = useState("30000");
  const [sellPrice, setSellPrice] = useState("65000");
  const [investment, setInvestment] = useState("1000");
  const [investFee, setInvestFee] = useState("0.1");
  const [exitFee, setExitFee] = useState("0.1");
  const [liveBtcPrice, setLiveBtcPrice] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedCoin = COINS.find(c => c.id === coinId) ?? COINS[0];

  const fetchLivePrice = useCallback(async (id: string) => {
    try {
      const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${id}&vs_currencies=usd`);
      const json = await res.json();
      setLiveBtcPrice(json[id]?.usd ?? null);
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
  const btcBought = netInvest / buy;
  const grossSell = btcBought * sell;
  const exitFeeAmount = grossSell * (exitFeeVal / 100);
  const netSell = grossSell - exitFeeAmount;
  const profitLoss = netSell - invest;
  const roi = invest > 0 ? (profitLoss / invest) * 100 : 0;
  const multiple = invest > 0 ? netSell / invest : 0;
  const isProfit = profitLoss >= 0;

  const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: 2 });

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Ad Top */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>💰 Crypto Profit Calculator</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Calculate your exact profit or loss after fees. Works for Bitcoin, Ethereum, Solana, BNB, and more.</p>

        {/* Coin Selector */}
        <div className="mb-4 flex flex-wrap gap-2">
          {COINS.map(coin => (
            <button key={coin.id} onClick={() => { setCoinId(coin.id); setLiveBtcPrice(null); }}
              className="text-sm px-3 py-1.5 rounded-lg font-medium transition-all hover:opacity-90"
              style={{ background: coinId === coin.id ? "var(--accent)" : "var(--card)", color: coinId === coin.id ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
              {coin.emoji} {coin.symbol}
            </button>
          ))}
        </div>

        {liveBtcPrice && (
          <div className="mb-4 flex items-center gap-2 text-sm">
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--success)" }} />
            <span style={{ color: "var(--muted)" }}>Live {selectedCoin.symbol}: <strong style={{ color: "var(--foreground)" }}>${liveBtcPrice.toLocaleString()}</strong></span>
            <button onClick={() => setSellPrice(String(liveBtcPrice))} className="ml-1 text-xs underline" style={{ color: "var(--accent)" }}>Use as sell price</button>
            <button onClick={() => setBuyPrice(String(liveBtcPrice))} className="text-xs underline" style={{ color: "var(--accent)" }}>Use as buy price</button>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Trade Details</h2>
            <div className="space-y-4">
              {[
                { label: "Investment Amount (USD)", value: investment, set: setInvestment, pre: "$" },
                { label: "Buy Price (USD)", value: buyPrice, set: setBuyPrice, pre: "$" },
                { label: "Sell Price (USD)", value: sellPrice, set: setSellPrice, pre: "$" },
                { label: "Entry Fee (%)", value: investFee, set: setInvestFee, pre: "%" },
                { label: "Exit Fee (%)", value: exitFee, set: setExitFee, pre: "%" },
              ].map(({ label, value, set, pre }) => (
                <div key={label}>
                  <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>{label}</label>
                  <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                    <span className="text-sm" style={{ color: "var(--accent)" }}>{pre}</span>
                    <input type="number" value={value} onChange={(e) => set(e.target.value)} className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Results */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Results</h2>
            <div className="space-y-3 mb-4">
              {[
                { label: "BTC Purchased", value: `₿ ${btcBought.toFixed(8)}` },
                { label: "Entry Fees", value: `-$${fmt(entryFeeAmount)}`, negative: true },
                { label: "Gross Sale Value", value: `$${fmt(grossSell)}` },
                { label: "Exit Fees", value: `-$${fmt(exitFeeAmount)}`, negative: true },
                { label: "Net Sale Value", value: `$${fmt(netSell)}` },
              ].map(({ label, value, negative }) => (
                <div key={label} className="flex justify-between py-2 border-b" style={{ borderColor: "var(--card-border)" }}>
                  <span className="text-sm" style={{ color: "var(--muted)" }}>{label}</span>
                  <span className="font-mono text-sm font-medium" style={{ color: negative ? "var(--danger)" : "var(--foreground)" }}>{value}</span>
                </div>
              ))}
            </div>

            {/* Big P&L */}
            <div className="rounded-xl p-4 text-center" style={{ background: isProfit ? "rgba(63,185,80,0.1)" : "rgba(248,81,73,0.1)", border: `1px solid ${isProfit ? "var(--success)" : "var(--danger)"}` }}>
              <div className="text-xs mb-1" style={{ color: "var(--muted)" }}>{isProfit ? "Profit" : "Loss"}</div>
              <div className="text-4xl font-bold mb-1" style={{ color: isProfit ? "var(--success)" : "var(--danger)" }}>
                {isProfit ? "+" : ""}${fmt(profitLoss)}
              </div>
              <div className="flex justify-around text-sm mt-2">
                <div>
                  <div className="text-xs" style={{ color: "var(--muted)" }}>ROI</div>
                  <div className="font-bold font-mono" style={{ color: isProfit ? "var(--success)" : "var(--danger)" }}>{isProfit ? "+" : ""}{roi.toFixed(2)}%</div>
                </div>
                <div>
                  <div className="text-xs" style={{ color: "var(--muted)" }}>Multiple</div>
                  <div className="font-bold font-mono" style={{ color: "var(--foreground)" }}>{multiple.toFixed(2)}x</div>
                </div>
              </div>
              <button
                onClick={() => {
                  const params = new URLSearchParams({ buy: buyPrice, sell: sellPrice, inv: investment, ef: investFee, xf: exitFee, coin: coinId });
                  navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}?${params}`);
                  setCopied(true); setTimeout(() => setCopied(false), 2200);
                }}
                className="mt-3 text-xs px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
                style={{ background: "var(--background)", border: "1px solid var(--card-border)", color: copied ? "var(--success)" : "var(--muted)" }}>
                {copied ? "✓ Link copied!" : "🔗 Share these results"}
              </button>
            </div>
          </div>
        </div>

        {/* Break-even price */}
        <div className="rounded-xl p-4 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium" style={{ color: "var(--muted)" }}>Break-Even Sell Price:</span>
            <span className="font-mono font-bold text-lg" style={{ color: "var(--accent)" }}>
              ${(invest / btcBought / (1 - exitFeeVal / 100)).toFixed(2)}
            </span>
          </div>
        </div>

        {/* Ad Bottom */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        {/* Educational */}
        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>How to Calculate Bitcoin Profit — The Complete Guide</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>Bitcoin profit calculation sounds simple — subtract what you paid from what you received. But real-world crypto trading involves entry fees, exit fees, spread, and sometimes funding rates that eat into your gains silently. After years of trading Bitcoin myself, I built this calculator to show the <em>actual</em> profit you walk away with, not the gross figure that most tools show.</p>
            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>The Exact Bitcoin Profit Formula</h3>
            <p>Here is the full calculation this tool performs, step by step:</p>
            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              <div>BTC Purchased = (Investment − Entry Fee) ÷ Buy Price</div>
              <div className="mt-1">Gross Exit Value = BTC Purchased × Sell Price</div>
              <div className="mt-1">Net Exit Value = Gross Exit Value × (1 − Exit Fee%)</div>
              <div className="mt-1 font-bold" style={{ color: "var(--accent)" }}>Net Profit = Net Exit Value − Investment</div>
              <div className="mt-1">ROI % = (Net Profit ÷ Investment) × 100</div>
            </div>
            <p>The break-even price deserves special attention. Most traders focus on their entry price and forget that exit fees push the real break-even <em>above</em> the buy price. If you bought BTC at $90,000 with a 0.5% entry fee and plan to sell with a 0.5% exit fee, your actual break-even is approximately $90,904 — not $90,000. Our calculator shows this exactly.</p>
            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Why Trading Fees Matter More Than You Think</h3>
            <p>A 0.5% fee on a $10,000 trade sounds tiny — $50. But on a $100,000 trade, that is $500. Enter and exit a position, and you have paid $1,000 in fees before any price movement. At Coinbase&apos;s standard rate of 0.6%, a $50,000 round-trip costs $600. At Binance&apos;s 0.1% maker rate, the same trade costs $100. The $500 difference is exactly why our calculator includes both entry and exit fee fields — and why choosing your exchange wisely matters as much as timing the market.</p>
            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Understanding ROI vs Return Multiple</h3>
            <p>ROI (Return on Investment) is expressed as a percentage: a $1,000 investment that grows to $3,500 has a 250% ROI. The return multiple is the ratio: $3,500 ÷ $1,000 = 3.5x. Both are shown in our results. In crypto communities, multiples are more commonly cited for large gains — saying &quot;I made a 10x&quot; is clearer than &quot;I made a 900% ROI.&quot; Our calculator shows both so you can use whichever framing is most useful.</p>
            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Real Example: $5,000 into Bitcoin at $30,000</h3>
            <p>You invest $5,000 in Bitcoin when BTC is at $30,000. After a 0.1% Binance entry fee ($5), you get $4,995 worth of BTC = 0.1665 BTC. Later, BTC reaches $90,000. Your gross exit value = 0.1665 × $90,000 = $14,985. After a 0.1% exit fee ($14.99), you net $14,970. Profit = $14,970 − $5,000 = $9,970. ROI = 199.4%. Return multiple = 2.99x. Without the fee calculation, you might have estimated $10,000 profit — a $30 overestimate that scales dramatically with larger amounts.</p>
          </div>
        </div>

        {/* FAQ */}
        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "How do I calculate Bitcoin profit?", a: "Bitcoin profit = (Sell Price − Buy Price) × BTC Amount − Total Fees. For example, if you bought 0.1 BTC at $50,000 and sold at $94,000, your profit is (94,000 − 50,000) × 0.1 = $4,400 before fees. Our calculator handles entry and exit fees automatically for the exact net result." },
              { q: "What is a good Bitcoin ROI?", a: "Bitcoin's historical annualized return is around 100%+ since 2010, though recent years show 30–80% CAGR. For comparison, the S&P 500 averages 10%/year. A 50–100% ROI in a bull year is considered typical for Bitcoin. Any positive ROI after fees is a successful trade." },
              { q: "What is the break-even price for Bitcoin?", a: "Your Bitcoin break-even price is the price BTC must reach to recover your total investment including all fees. Formula: Break-even = Total Invested ÷ BTC Owned, adjusted for exit fee. Our calculator shows this automatically — it's always slightly above your buy price when fees are included." },
              { q: "How are crypto trading fees calculated?", a: "Most exchanges charge 0.1–1.5% per trade on both entry and exit. On a $10,000 investment with 0.5% fee each way, you pay $50 + $50 = $100 total. Binance: 0.1%. Coinbase: 0.4–0.6%. Kraken Pro: 0.02–0.26% maker. Always factor fees into your profit target before entering a position." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Informational only. Not financial advice. Crypto investing involves risk of loss.</p>
      </div>
    </div>
  );
}
