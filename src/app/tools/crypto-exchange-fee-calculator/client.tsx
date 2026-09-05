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
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🏦 Crypto Exchange Fee Comparison</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Compare fees across Coinbase, Binance, Kraken, and more. Find out which exchange gives you the most Bitcoin for your money. Updated 2025.</p>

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
              <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Fee Type</label>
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
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Fee %</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Fee Paid</th>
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
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Crypto Exchange Fee Comparison 2026 — Which Exchange Costs You the Least?</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>I have used every major exchange and the fee differences are shocking. On a $50,000 Bitcoin purchase, the difference between Coinbase standard and Binance is $250 in fees — enough to buy a meaningful amount of additional BTC at current prices. Most people never calculate this. They pick an exchange because it looks nice and lose hundreds to thousands over time without realizing it.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Exchange Fee Structures Explained</h3>
            <p>Before comparing numbers, you need to understand how exchange fees actually work. There are two sides to every trade: the maker and the taker. Maker fees apply when you place a limit order that sits on the order book waiting to be matched — you are adding liquidity to the market and exchanges reward you with lower fees, sometimes even 0%. Taker fees apply when you place a market order that executes immediately by removing existing orders from the book. Taker fees are always higher because immediate execution is a premium service. Beyond explicit commissions, many exchanges profit through the spread — the gap between the displayed buy and sell price. Robinhood, PayPal, and Cash App all advertise &quot;0% commission&quot; but embed a 0.5-2% spread in every trade. This is a hidden fee. Always compare the offered price to the CoinGecko mid-market price to find your true cost. Some exchanges also offer fee discounts for paying in their native token: Binance charges 0.075% instead of 0.10% if you pay fees in BNB — a 25% saving that adds up significantly for active traders.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Current Exchange Fees — Real Numbers (2026)</h3>
            <p>Here are the actual rates for a standard Bitcoin spot purchase in 2026: Binance charges 0.10% maker/taker (0.075% with BNB payment). Binance US charges 0% on BTC/USDT spot pairs. Coinbase Advanced charges 0.40% taker, 0.00% maker on limit orders. Coinbase standard interface charges 1.49-3.99% depending on payment method — dramatically higher than the advanced interface on the same platform. Kraken Pro ranges from 0.02-0.25% maker to 0.05-0.40% taker. Kraken basic is 1.5%. Strike charges 0-0.3% depending on funding method. Cash App embeds approximately 1.76% in the spread. Bitcoin ATMs charge 10-20% on average.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Real Cost Comparison — $10,000 Bitcoin Purchase</h3>
            <p>Seeing the fee differences in dollar terms is more instructive than percentages:</p>
            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              <div className="mb-1">Binance (0.10%):           $10 fee   → ₿0.10989 received</div>
              <div className="mb-1">Coinbase Advanced (limit): $0 fee    → ₿0.10638 received</div>
              <div className="mb-1">Coinbase standard (1.49%): $149 fee  → ₿0.10479 received</div>
              <div className="mb-1">Kraken basic (1.5%):       $150 fee  → ₿0.10478 received</div>
              <div className="mb-1">Cash App (~1.76%):         $176 fee  → ₿0.10452 received</div>
              <div>Bitcoin ATM (~14%):        $1,400 fee → ₿0.09148 received</div>
            </div>
            <p>The most important insight here: the same exchange (Coinbase) charges 0% or 1.49-3.99% depending entirely on which interface you use. Advanced Trade is the same company, same security, same custody — just a different UI. Switching from Coinbase standard to Coinbase Advanced costs you nothing and saves you 1.49% on every purchase. On $500/month over 10 years, that difference exceeds $8,900 in extra fees — real BTC you gave away for no reason.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>How to Minimize Exchange Fees</h3>
            <p>The practical steps I follow for every Bitcoin purchase: Always use limit orders instead of market orders when you can wait even 5-10 minutes — this activates maker pricing which is always lower or equal to taker pricing. Always use the advanced or pro interface rather than the simplified beginner interface on any platform. Batch your purchases where practical — one $1,000 purchase at 0.1% fee costs $1; ten $100 purchases cost the same $1 total but with more friction. On Binance, keep a small BNB balance to pay fees and automatically save 25%. For very large purchases over $100,000, OTC desks at Coinbase Prime or Galaxy Digital offer even better pricing with zero market impact — they fill your order without moving the market against you.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "Which crypto exchange has the lowest fees?", a: "Lowest fee crypto exchanges in 2026 for spot Bitcoin: Binance: 0.1% (0.075% with BNB payment). Binance US: 0% on BTC/USDT pairs. Kraken Pro: 0.02-0.25% maker fee. Strike: 0-0.3%. Coinbase Advanced with limit orders: 0% maker. For comparison, standard Coinbase charges 1.49-3.99%, and Bitcoin ATMs charge 10-20%. On a $10,000 purchase, the difference between Binance ($10) and a Bitcoin ATM ($1,000-2,000) is staggering." },
              { q: "What is the difference between maker and taker fees?", a: "Maker fees apply when you place a limit order that sits on the order book waiting to be matched — you are adding liquidity to the market. Taker fees apply when you place a market order that executes immediately by taking existing orders from the book. Maker fees are always lower (sometimes 0%) because makers improve market quality. The practical implication: always use limit orders when buying Bitcoin on an exchange, even if it means waiting a few minutes for execution." },
              { q: "Is Coinbase safe for large Bitcoin purchases?", a: "Yes, Coinbase is one of the most regulated and transparent crypto exchanges globally (NASDAQ-listed company, FDIC-insured USD deposits up to $250K). For large purchases on Coinbase, always use Coinbase Advanced Trade — it charges dramatically lower fees than the standard Coinbase app. For very large purchases over $100,000, consider Coinbase Prime (their OTC/institutional service) for even better pricing and reduced market impact." },
              { q: "Are there hidden fees on crypto exchanges?", a: "Yes — the \"spread\" is the most common hidden fee. Exchanges like Robinhood, PayPal, and Cash App advertise \"0% commission\" but profit through the bid-ask spread (typically 0.5-2%). The spread means you buy at a price higher than market and would sell at a price lower than market. Always compare the price offered to the mid-market price on CoinGecko. If you are paying more than the CoinGecko price, the difference is your real fee regardless of what the exchange calls it." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Informational and educational purposes only. Not financial advice. Exchange fee tiers change frequently. Cryptocurrency trading involves risk of loss.</p>
      </div>
    </div>
  );
}
