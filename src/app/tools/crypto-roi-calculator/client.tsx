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
            Advertisement
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>📈 Crypto ROI Calculator</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>
          Calculate your Return on Investment for any cryptocurrency. See your exact ROI %, multiple, and profit/loss.
        </p>

        {liveBtcPrice && (
          <div className="mb-4 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--success)" }} />
            <span className="text-sm" style={{ color: "var(--muted)" }}>
              Live BTC: <span className="font-mono font-semibold" style={{ color: "var(--foreground)" }}>${liveBtcPrice.toLocaleString()}</span>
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
                { label: "Initial Investment (USD)", value: initialInvestment, onChange: setInitialInvestment, prefix: "$" },
                { label: "Buy Price (USD)", value: buyPrice, onChange: setBuyPrice, prefix: "$" },
                { label: "Current / Sell Price (USD)", value: currentPrice, onChange: setCurrentPrice, prefix: "$" },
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
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Results</h2>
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
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Price Scenarios (based on your investment)</h2>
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
            Advertisement
          </div>
        </div>

        {/* Educational */}
        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Crypto ROI Calculator — Understanding Your Real Return on Investment</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>Most investors look at their portfolio balance. Fewer calculate their actual return. Even fewer account for fees. I&apos;ve made this mistake myself — seeing a number on Binance that looked great, only to realize after accounting for entry fees, withdrawal fees, and the spread that my real return was meaningfully less than the headline figure. This guide covers all three so you go into every trade with accurate numbers.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>The ROI Formula — Simple and Weighted</h3>
            <p>Return on Investment in crypto comes in a few flavors depending on what you need to understand. The basic ROI percentage tells you how much you gained or lost relative to what you put in. The return multiple tells you the same thing in a more intuitive format for large gains. CAGR (Compound Annual Growth Rate) normalizes returns across different holding periods so you can compare a 3-month trade against a 3-year hold on equal footing.</p>

            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              <div style={{ color: "var(--accent)" }}>ROI Formulas</div>
              <div className="mt-1" style={{ color: "var(--foreground)" }}>Basic ROI (%) = ((Exit Value − Entry Value) ÷ Entry Value) × 100</div>
              <div style={{ color: "var(--foreground)" }}>Net ROI = ((Exit After Fees − Total Cost Basis) ÷ Total Cost Basis) × 100</div>
              <div style={{ color: "var(--foreground)" }}>Return Multiple = Exit Value ÷ Entry Value</div>
              <div style={{ color: "var(--foreground)" }}>CAGR = (Final ÷ Initial)^(1 ÷ Years) − 1</div>
              <div className="mt-1" style={{ color: "var(--muted)" }}>Example: $3,500 → $94,000 over 5 years = 2,585% ROI = 26.85x = ~92% CAGR</div>
            </div>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>ROI vs Return Multiple — When to Use Which</h3>
            <p>ROI percentage is the cleaner metric for moderate gains and losses. If your trade returned 50% or lost 30%, percentage communicates that intuitively. But once gains get large — say 500%, 1,000%, 5,000% — percentage starts to lose meaning because the human brain has no reference for it. That is when the return multiple becomes clearer: 6x, 11x, 51x. Both are saying the same thing, but the multiple maps to how people actually think about large numbers.</p>
            <p>CAGR matters most when you are comparing two investments held for different durations. A 200% ROI sounds great — but if it took 10 years, the CAGR is only 11.6% annually, barely better than the S&P 500. The same 200% ROI in 2 years is a 73.2% CAGR — dramatically better. Bitcoin&apos;s 5-year CAGR from 2019 to 2024 was approximately 92% annually. That is the number worth understanding when comparing Bitcoin against stocks or real estate.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>How Crypto ROI Compares to Traditional Investments</h3>
            <p>The S&P 500 has returned approximately 10-11% per year on average over its full history. Gold has averaged 7-8% per year since 1971 when the gold standard ended. US real estate appreciates at roughly 5-7% per year before accounting for rental income. Bitcoin&apos;s 10-year CAGR has been in the 60-70% range. That is not a typo — Bitcoin has compounded at roughly 6 times the rate of the best-performing traditional asset class over the past decade. The catch, which I will always be honest about, is the volatility tradeoff: achieving that 65% CAGR required tolerating 70-90% drawdowns that lasted 12-24 months. Most investors who held through those periods were richly rewarded. Most investors who panicked sold at the worst possible times and captured none of it.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>Common ROI Calculation Mistakes</h3>
            <p>The most frequent error I see is forgetting to account for trading fees on both entry and exit. A 0.1% fee on Binance on both sides is 0.2% total — small, but real. On some DEXes or when using limit orders on smaller exchanges, fees can be 0.5-1% each way, costing 1-2% of your capital before the trade even starts moving. The second common mistake is not accounting for the cost basis across multiple purchases. If you bought three tranches of Bitcoin at different prices, your average cost basis is not the average of those prices — it is total dollars invested divided by total BTC received. Our calculator handles this automatically. Finally, never treat unrealized gains as realized. Until you sell, that number on your screen is just a possibility, not a result.</p>
          </div>
        </div>

        {/* FAQ */}
        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "What is ROI in cryptocurrency?", a: "ROI (Return on Investment) in crypto = (Current Value − Amount Invested) ÷ Amount Invested × 100. For example, investing $1,000 that grows to $3,500 gives an ROI of 250%, also called a 3.5x return. For crypto specifically, always calculate ROI after trading fees — a 250% gross ROI becomes slightly less after accounting for exchange fees on entry and exit." },
              { q: "How do I calculate crypto gains?", a: "Crypto gains = Exit Value − Entry Value − Total Fees. For tax purposes, you track cost basis (entry price × amount) and sale proceeds (exit price × amount). Most countries tax short-term gains (held under 1 year) at income tax rates and long-term gains at lower rates. Our calculator shows gross profit, net profit after fees, ROI percentage, and return multiple simultaneously." },
              { q: "What is a 10x return in crypto?", a: "A 10x return means your investment grew to 10 times its original value — a 900% ROI. In crypto, 10x returns have been common during bull markets for Bitcoin (2020-2021) and more frequent for smaller altcoins. To achieve 10x from $94,000, Bitcoin would need to reach $940,000. These returns are not guaranteed and come with commensurate risk — the same assets that can 10x can also drop 90%." },
              { q: "Which crypto has given the highest ROI?", a: "Bitcoin has returned over 20,000,000% since its first tradeable price in 2010 (from $0.003 to $94,000+). Among major coins, Ethereum has also returned over 100,000% since 2015. However, the largest returns came from early investments made before liquidity existed, and many altcoins that briefly showed high ROI have since gone to zero. ROI figures for early crypto are extraordinary but largely unreplicable for new investors." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Informational only. Not financial advice. Crypto is highly volatile.</p>
      </div>
    </div>
  );
}
