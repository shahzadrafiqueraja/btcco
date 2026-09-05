"use client";

import { useState, useCallback, useEffect } from "react";

const TARGET_PRICES = [100000, 150000, 200000, 500000, 1000000];

export default function MillionaireCalculatorPage() {
  const [btcPrice, setBtcPrice] = useState(94000);
  const [holdings, setHoldings] = useState("0.1");
  const [netWorthGoal, setNetWorthGoal] = useState(1000000);
  const [loading, setLoading] = useState(false);

  const fetchPrice = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd");
      const json = await res.json();
      setBtcPrice(json.bitcoin.usd);
    } catch { /* fallback */ }
    setLoading(false);
  }, []);

  useEffect(() => { fetchPrice(); }, [fetchPrice]);

  const btcOwned = parseFloat(holdings) || 0;
  const currentValue = btcOwned * btcPrice;
  const btcNeededNow = netWorthGoal / btcPrice;
  const btcStillNeeded = Math.max(0, btcNeededNow - btcOwned);
  const pctOfGoal = btcNeededNow > 0 ? Math.min(100, (btcOwned / btcNeededNow) * 100) : 0;

  const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });

  const scenarios = TARGET_PRICES.map(price => ({
    price,
    btcNeeded: netWorthGoal / price,
    valueOfHoldings: btcOwned * price,
    alreadyMillionaire: btcOwned * price >= netWorthGoal,
  }));

  const goalLabels: Record<number, string> = {
    100000: "$100K",
    250000: "$250K",
    500000: "$500K",
    1000000: "$1 Million",
    5000000: "$5 Million",
    10000000: "$10 Million",
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>💎 Bitcoin Millionaire Calculator</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>
          How much Bitcoin do you need to become a millionaire? Calculate exactly how many BTC you need at any target price. See how close you already are.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Your Situation</h2>
            <div className="space-y-4">
              {/* Live price */}
              <div className="flex items-center justify-between p-3 rounded-lg" style={{ background: "rgba(247,147,26,0.08)", border: "1px solid rgba(247,147,26,0.3)" }}>
                <span className="text-sm" style={{ color: "var(--muted)" }}>Live BTC Price</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold" style={{ color: "var(--accent)" }}>${fmt(btcPrice)}</span>
                  <button onClick={fetchPrice} style={{ color: "var(--accent)" }}>{loading ? "..." : "↻"}</button>
                </div>
              </div>

              {/* BTC owned */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>How much BTC do you own?</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>₿</span>
                  <input type="number" value={holdings} onChange={e => setHoldings(e.target.value)} step="0.00001" className="flex-1 bg-transparent outline-none font-mono text-lg" style={{ color: "var(--foreground)" }} />
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {[0.001, 0.01, 0.1, 0.5, 1, 2].map(v => (
                    <button key={v} onClick={() => setHoldings(String(v))} className="text-xs px-2 py-1 rounded" style={{ background: btcOwned === v ? "var(--accent)" : "var(--card)", color: btcOwned === v ? "#000" : "var(--muted)", border: "1px solid var(--card-border)" }}>
                      ₿{v}
                    </button>
                  ))}
                </div>
                {btcOwned > 0 && (
                  <div className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
                    Currently worth: <strong style={{ color: "var(--foreground)" }}>${currentValue.toLocaleString("en-US", { maximumFractionDigits: 0 })}</strong>
                  </div>
                )}
              </div>

              {/* Wealth goal */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Wealth goal</label>
                <div className="grid grid-cols-3 gap-2">
                  {Object.entries(goalLabels).map(([val, label]) => (
                    <button key={val} onClick={() => setNetWorthGoal(parseInt(val))} className="py-2 rounded-lg text-xs font-medium" style={{ background: netWorthGoal === parseInt(val) ? "var(--accent)" : "var(--card)", color: netWorthGoal === parseInt(val) ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {/* Progress */}
            <div className="rounded-xl p-5" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="flex justify-between text-sm mb-2">
                <span style={{ color: "var(--muted)" }}>Progress to {goalLabels[netWorthGoal]}</span>
                <span className="font-bold" style={{ color: pctOfGoal >= 100 ? "var(--success)" : "var(--accent)" }}>{pctOfGoal.toFixed(1)}%</span>
              </div>
              <div className="h-4 rounded-full overflow-hidden" style={{ background: "var(--background)" }}>
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pctOfGoal}%`, background: pctOfGoal >= 100 ? "var(--success)" : "linear-gradient(90deg, var(--accent), #ffcc44)" }} />
              </div>
              <div className="flex justify-between text-xs mt-2" style={{ color: "var(--muted)" }}>
                <span>₿{btcOwned} owned</span>
                <span>Need ₿{btcNeededNow.toFixed(4)} @ today&apos;s price</span>
              </div>
            </div>

            {/* BTC needed now */}
            <div className="rounded-xl p-5 text-center" style={{ background: pctOfGoal >= 100 ? "rgba(63,185,80,0.1)" : "rgba(247,147,26,0.08)", border: `2px solid ${pctOfGoal >= 100 ? "var(--success)" : "var(--accent)"}` }}>
              {pctOfGoal >= 100 ? (
                <>
                  <div className="text-4xl mb-2">🎉</div>
                  <div className="text-2xl font-bold" style={{ color: "var(--success)" }}>You&apos;re already there!</div>
                  <div className="text-sm mt-1" style={{ color: "var(--muted)" }}>Your ₿{btcOwned} is worth ${fmt(currentValue)} today</div>
                </>
              ) : (
                <>
                  <div className="text-xs uppercase tracking-widest mb-1" style={{ color: "var(--muted)" }}>BTC still needed (at today&apos;s price)</div>
                  <div className="text-4xl font-bold font-mono" style={{ color: "var(--accent)" }}>₿{btcStillNeeded.toFixed(4)}</div>
                  <div className="text-sm mt-1" style={{ color: "var(--muted)" }}>${(btcStillNeeded * btcPrice).toLocaleString("en-US", { maximumFractionDigits: 0 })} more to invest</div>
                </>
              )}
            </div>

            {/* Stats */}
            <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="space-y-2 text-sm">
                {[
                  { label: "BTC needed @ today", value: `₿${btcNeededNow.toFixed(6)}` },
                  { label: "BTC you own", value: `₿${btcOwned}` },
                  { label: "Gap", value: btcStillNeeded > 0 ? `₿${btcStillNeeded.toFixed(6)}` : "0 — Goal reached! 🎉", green: btcStillNeeded <= 0 },
                  { label: "Your current value", value: `$${fmt(currentValue)}` },
                  { label: "Goal", value: `$${fmt(netWorthGoal)}` },
                ].map(({ label, value, green }) => (
                  <div key={label} className="flex justify-between py-1.5 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-semibold" style={{ color: green ? "var(--success)" : "var(--accent)" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* BTC needed at future prices */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>
              How many BTC to reach {goalLabels[netWorthGoal]} at different Bitcoin prices?
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>BTC Price</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>BTC Needed</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Your ₿{btcOwned} Value</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {/* Current price row */}
                <tr style={{ background: "rgba(247,147,26,0.08)", borderBottom: "1px solid var(--card-border)" }}>
                  <td className="px-4 py-2 font-bold" style={{ color: "var(--accent)" }}>${fmt(btcPrice)} ◄ today</td>
                  <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--foreground)" }}>₿{btcNeededNow.toFixed(4)}</td>
                  <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--foreground)" }}>${fmt(currentValue)}</td>
                  <td className="px-4 py-2 text-right text-xs font-bold" style={{ color: pctOfGoal >= 100 ? "var(--success)" : "var(--danger)" }}>
                    {pctOfGoal >= 100 ? "✅ Done!" : `${pctOfGoal.toFixed(1)}% there`}
                  </td>
                </tr>
                {scenarios.map((s, i) => (
                  <tr key={s.price} style={{ background: i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                    <td className="px-4 py-2" style={{ color: "var(--foreground)" }}>${fmt(s.price)}</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--accent)" }}>₿{s.btcNeeded.toFixed(4)}</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: s.alreadyMillionaire ? "var(--success)" : "var(--foreground)" }}>
                      ${fmt(s.valueOfHoldings)}
                    </td>
                    <td className="px-4 py-2 text-right text-xs font-bold" style={{ color: s.alreadyMillionaire ? "var(--success)" : "var(--muted)" }}>
                      {s.alreadyMillionaire ? "✅ Done!" : `₿${Math.max(0, s.btcNeeded - btcOwned).toFixed(4)} more`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Bitcoin Millionaire Calculator — How Much BTC Do You Need at Different Price Targets?</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>The Bitcoin millionaire question gets asked every single cycle. The math changes with price, but the answer is always illuminating — and often more reachable than people expect. I built this calculator because I wanted to see clearly, at each price target, exactly how many BTC I still needed. Let me walk you through what the numbers actually mean.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>BTC Needed at Every Major Price Target</h3>
            <p>The core formula could not be simpler:</p>
            <div className="rounded-lg p-3 font-mono text-xs my-3" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              BTC Needed = Target Dollar Amount ÷ BTC Price<br />
              Example: $1,000,000 ÷ $94,000 = 10.638 BTC
            </div>
            <p>Work through the key price milestones and the picture becomes striking. At today&apos;s price of roughly $94,000, you need 10.64 BTC to have $1 million. At $200,000 per BTC — a price many analysts consider achievable in this cycle — you only need 5 BTC. At $500,000 you need 2 BTC. At $1,000,000 per coin, exactly 1 BTC makes you a millionaire. And at $10,000,000 — Michael Saylor territory — you only need 0.1 BTC, or 10 million satoshis, to cross the million-dollar threshold. The moving target is the key insight: every price increase makes the BTC goal easier in coin terms, but harder in dollar terms to acquire.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>The &apos;Whole Coiner&apos; Goal — Is 1 BTC Enough?</h3>
            <p>Only around 1 million Bitcoin addresses in the world hold 1 BTC or more. With 8 billion people on Earth and a maximum supply of 21 million BTC — minus an estimated 3–4 million permanently lost coins — there is roughly 1 usable Bitcoin for every 380 people alive. Put differently: statistically, only 1 in 380 humans could ever hold a whole coin even if perfectly distributed. That is why the whole-coiner community is so passionate. At $1 million per BTC — a scenario many analysts consider plausible by 2035–2040 — 1 BTC equals millionaire status, full stop. The whole coiner milestone is becoming progressively harder to reach with every price cycle, which is precisely what makes reaching it so significant.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>Bitcoin Millionaires — Who They Are</h3>
            <p>Approximately 100,000–150,000 Bitcoin wallet addresses currently hold $1 million or more in BTC at current prices. The actual individual count is lower — estimated at 50,000–80,000 people globally — because exchanges and custodians hold massive quantities of Bitcoin across single addresses on behalf of thousands of clients. Most Bitcoin millionaires did not make one large lump purchase. They accumulated steadily over years. The early adopter math is staggering: $1,000 invested in 2012 at $10 per BTC bought 100 BTC. At $94,000 per BTC today, that $1,000 investment is worth $9.4 million. The consistent accumulators who bought $100–$500 per month between 2015 and 2020 are now sitting on significant unrealized gains.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>Building Toward Bitcoin Millionaire Status Through DCA</h3>
            <p>The most realistic path for most people is dollar-cost averaging combined with conviction. Consider two scenarios side by side. Scenario A: $500 per month invested into Bitcoin via DCA, averaging a 40% annual return over 15 years — a figure Bitcoin has historically exceeded across most multi-year windows. Depending on the average acquisition price across that period, you would accumulate somewhere in the range of 5–10 BTC. At $500,000 per BTC, that position is worth $2.5 million to $5 million. Scenario B: the same $500 per month in a savings account at a generous 2% annual interest rate for 15 years yields approximately $103,000. The millionaire path through Bitcoin is mathematical: start early, stay consistent, hold through the volatility. The math is unambiguous — the only variable is conviction.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "How much Bitcoin do I need to become a millionaire?", a: "The amount of Bitcoin needed to reach $1 million depends entirely on Bitcoin price. At current $94,000/BTC, you need approximately 10.64 BTC to have $1 million. At $200,000/BTC: 5 BTC. At $500,000/BTC: 2 BTC. At $1,000,000/BTC: exactly 1 BTC. Enter your current BTC holdings into our calculator and it will show you the exact price Bitcoin needs to reach for you to hit any target dollar amount." },
              { q: "What Bitcoin price makes a 0.1 BTC holder a millionaire?", a: "To make 0.1 BTC worth $1 million, Bitcoin would need to reach $10,000,000 per coin — a 100x from current prices. This is within some ultra-bull long-term predictions: Michael Saylor has projected $13M/BTC by 2045, and some algorithmic models project $1M+ after multiple more halvings by 2040. These are speculative long-term projections. However, 0.1 BTC at $1M/BTC = $100,000 — a meaningful outcome that many analysts consider achievable in the current decade." },
              { q: "How many Bitcoin millionaires are there?", a: "Approximately 100,000-150,000 Bitcoin wallet addresses hold $1M+ worth of BTC at current prices of ~$94,000. However, the actual number of Bitcoin millionaire individuals is lower — estimated at 50,000-80,000 people globally — because exchanges and custodians hold BTC for thousands of clients under single addresses. Many early miners and 2011-2015 buyers who accumulated at under $100/BTC are now multimillionaires and even billionaires." },
              { q: "Is it too late to become a Bitcoin millionaire?", a: "Becoming a Bitcoin millionaire at today prices requires either already holding 10+ BTC (worth $940,000+) or betting on significant future price appreciation. At $500,000/BTC — a price many analysts consider achievable in the 2025-2028 range — you only need 2 BTC (currently $188,000). At $1M/BTC, 1 BTC does it. The path to Bitcoin millionaire status through accumulation and appreciation is still mathematically viable, though it requires earlier entry, larger capital, or both compared to those who bought in 2018-2020." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Not financial advice. Bitcoin price is highly volatile.</p>
      </div>
    </div>
  );
}
