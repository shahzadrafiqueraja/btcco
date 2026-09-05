"use client";

import { useState, useCallback, useEffect } from "react";

const MILESTONES = [
  { label: "100K Sats", sats: 100_000 },
  { label: "1M Sats (0.01 BTC)", sats: 1_000_000 },
  { label: "10M Sats (0.1 BTC)", sats: 10_000_000 },
  { label: "21M Sats (0.21 BTC)", sats: 21_000_000 },
  { label: "50M Sats (0.5 BTC)", sats: 50_000_000 },
  { label: "1 Full Bitcoin (100M Sats)", sats: 100_000_000 },
  { label: "2.1 BTC (1% of 21M supply)", sats: 210_000_000 },
];

const FREQ_DAYS: Record<string, number> = {
  daily: 1, weekly: 7, biweekly: 14, monthly: 30,
};

export default function SatsGoalPage() {
  const [btcPrice, setBtcPrice] = useState(94000);
  const [buyAmount, setBuyAmount] = useState("50");
  const [frequency, setFrequency] = useState("weekly");
  const [goalSats, setGoalSats] = useState(100_000_000);
  const [currentSats, setCurrentSats] = useState("0");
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

  const amount = parseFloat(buyAmount) || 0;
  const daysPerPeriod = FREQ_DAYS[frequency] || 7;
  const satsPerDollar = 100_000_000 / btcPrice;
  const satsPerPurchase = amount * satsPerDollar;
  const satsPerDay = satsPerPurchase / daysPerPeriod;

  const alreadyHave = parseInt(currentSats) || 0;
  const remaining = Math.max(0, goalSats - alreadyHave);
  const daysToGoal = satsPerDay > 0 ? remaining / satsPerDay : Infinity;
  const purchasesToGoal = satsPerPurchase > 0 ? remaining / satsPerPurchase : Infinity;
  const totalSpend = (purchasesToGoal * amount);
  const goalDate = new Date(Date.now() + daysToGoal * 86400000);

  const progressPct = goalSats > 0 ? Math.min(100, (alreadyHave / goalSats) * 100) : 0;

  const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>⚡ Bitcoin Sats Stack Goal Calculator</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>How long until you own 1 full Bitcoin? Calculate your sats stacking timeline based on your regular buying schedule. Free, no sign-up.</p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Your Stacking Plan</h2>
            <div className="space-y-4">
              {/* BTC price */}
              <div className="flex items-center justify-between p-3 rounded-lg" style={{ background: "rgba(247,147,26,0.08)", border: "1px solid rgba(247,147,26,0.3)" }}>
                <span className="text-sm" style={{ color: "var(--muted)" }}>Live BTC Price</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold" style={{ color: "var(--accent)" }}>${fmt(btcPrice)}</span>
                  <button onClick={fetchPrice} className="text-xs" style={{ color: "var(--accent)" }}>{loading ? "..." : "↻"}</button>
                </div>
              </div>

              {/* Buy amount */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>How much you buy each time (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={buyAmount} onChange={e => setBuyAmount(e.target.value)} className="flex-1 bg-transparent outline-none font-mono text-lg" style={{ color: "var(--foreground)" }} />
                </div>
                <div className="flex gap-2 mt-2">
                  {[10, 25, 50, 100, 250, 500].map(v => (
                    <button key={v} onClick={() => setBuyAmount(String(v))} className="text-xs px-2 py-1 rounded" style={{ background: amount === v ? "var(--accent)" : "var(--card)", color: amount === v ? "#000" : "var(--muted)", border: "1px solid var(--card-border)" }}>
                      ${v}
                    </button>
                  ))}
                </div>
              </div>

              {/* Frequency */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Frequency</label>
                <div className="grid grid-cols-2 gap-2">
                  {Object.keys(FREQ_DAYS).map(f => (
                    <button key={f} onClick={() => setFrequency(f)} className="py-2 rounded-lg text-sm capitalize" style={{ background: frequency === f ? "var(--accent)" : "var(--card)", color: frequency === f ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sats already have */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Sats you already have (optional)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>⚡</span>
                  <input type="number" value={currentSats} onChange={e => setCurrentSats(e.target.value)} placeholder="0" className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                </div>
              </div>

              {/* Goal selector */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Goal</label>
                <div className="space-y-1">
                  {MILESTONES.map(m => (
                    <button key={m.sats} onClick={() => setGoalSats(m.sats)} className="w-full text-left px-3 py-2 rounded-lg text-sm flex justify-between" style={{ background: goalSats === m.sats ? "rgba(247,147,26,0.15)" : "var(--background)", border: `1px solid ${goalSats === m.sats ? "var(--accent)" : "var(--card-border)"}`, color: "var(--foreground)" }}>
                      <span>⚡ {m.label}</span>
                      <span className="text-xs" style={{ color: "var(--muted)" }}>${(m.sats / 100_000_000 * btcPrice).toLocaleString("en-US", { maximumFractionDigits: 0 })}</span>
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
                <span style={{ color: "var(--muted)" }}>Progress to goal</span>
                <span className="font-bold" style={{ color: "var(--accent)" }}>{progressPct.toFixed(1)}%</span>
              </div>
              <div className="h-3 rounded-full overflow-hidden" style={{ background: "var(--background)" }}>
                <div className="h-full rounded-full" style={{ width: `${progressPct}%`, background: "linear-gradient(90deg, var(--accent), #ffcc44)" }} />
              </div>
              <div className="flex justify-between text-xs mt-1" style={{ color: "var(--muted)" }}>
                <span>⚡ {fmt(alreadyHave)} sats</span>
                <span>Goal: ⚡ {fmt(goalSats)} sats</span>
              </div>
            </div>

            {/* Goal date */}
            <div className="rounded-xl p-5 text-center" style={{ background: "rgba(247,147,26,0.08)", border: "2px solid var(--accent)" }}>
              <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--muted)" }}>You&apos;ll reach your goal by</div>
              <div className="text-3xl font-bold" style={{ color: "var(--accent)" }}>
                {daysToGoal === Infinity ? "∞" : daysToGoal <= 0 ? "🎉 Already there!" : goalDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
              </div>
              <div className="text-sm mt-1" style={{ color: "var(--muted)" }}>
                {daysToGoal === Infinity ? "Enter your buying amount" :
                 daysToGoal <= 0 ? "You've already hit your goal!" :
                 `in ~${daysToGoal < 365 ? `${Math.ceil(daysToGoal)} days` : `${(daysToGoal / 365).toFixed(1)} years`}`}
              </div>
            </div>

            {/* Stats */}
            <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="space-y-2 text-sm">
                {[
                  { label: "Sats per purchase", value: `⚡ ${fmt(satsPerPurchase)}` },
                  { label: "Sats per day", value: `⚡ ${fmt(satsPerDay)}` },
                  { label: "Sats needed", value: `⚡ ${fmt(remaining)}` },
                  { label: "Purchases needed", value: purchasesToGoal === Infinity ? "—" : `${Math.ceil(purchasesToGoal)}` },
                  { label: "Total USD spend", value: totalSpend === Infinity ? "—" : `$${fmt(totalSpend)}` },
                  { label: "Sats per $1", value: `⚡ ${satsPerDollar.toFixed(0)}` },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between py-1.5 border-b" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-semibold" style={{ color: "var(--accent)" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Milestones table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>All Milestones — buying ${amount} {frequency}</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Milestone</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>USD Value</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Time to Reach</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Total Spend</th>
                </tr>
              </thead>
              <tbody>
                {MILESTONES.map((m, i) => {
                  const rem = Math.max(0, m.sats - alreadyHave);
                  const days = satsPerDay > 0 ? rem / satsPerDay : Infinity;
                  const spend = satsPerPurchase > 0 ? Math.ceil(rem / satsPerPurchase) * amount : Infinity;
                  const reached = alreadyHave >= m.sats;
                  return (
                    <tr key={m.sats} style={{ background: i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                      <td className="px-4 py-2">
                        <span style={{ color: reached ? "var(--success)" : m.sats === goalSats ? "var(--accent)" : "var(--foreground)" }}>
                          {reached ? "✅ " : ""}⚡ {m.label}
                        </span>
                      </td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--muted)" }}>${fmt(m.sats / 100_000_000 * btcPrice)}</td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: reached ? "var(--success)" : "var(--foreground)" }}>
                        {reached ? "Done! 🎉" : days === Infinity ? "—" : days < 365 ? `${Math.ceil(days)} days` : `${(days / 365).toFixed(1)} yrs`}
                      </td>
                      <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--muted)" }}>
                        {reached ? "—" : spend === Infinity ? "—" : `$${fmt(spend)}`}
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
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Bitcoin Sats Goal Calculator — How Long to Stack Your Target Satoshis?</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>When Bitcoin hit $94,000, buying a whole coin became a goal for the very few. But accumulating satoshis? That is a goal for everyone — and it changes how you think about Bitcoin entirely. This calculator shows you the timeline based on your actual buying schedule. Once you start measuring wealth in sats instead of dollars, the accumulation mindset clicks differently.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>Satoshi Accumulation Milestones — What They Mean</h3>
            <p>Each satoshi milestone represents a meaningful achievement in the Bitcoin journey. At 100,000 sats (0.001 BTC), currently worth about $94, you have cleared the first hurdle — achievable for almost anyone with even minimal savings. One million sats (0.01 BTC) at $940 is the first major milestone the community celebrates: you are now a &quot;1M sats club&quot; member. Reach 10,000,000 sats (0.1 BTC) at $9,400 and you sit in the top 3% of all Bitcoin addresses globally — a statistic that puts the achievement in sobering context. And 100,000,000 sats equals 1 full Bitcoin at $94,000 — whole coiner status, something fewer than 1 in 380 people on Earth can ever mathematically achieve given the 21 million cap.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>How to Accumulate Satoshis Effectively</h3>
            <p>The most reliable method I&apos;ve found is automatic recurring buys — set it and forget it. Platforms like Strike in the US and CoinCorner in the UK enable automatic weekly or daily sat purchases as small as $5–$10. Bitcoin rewards credit cards like the Fold card earn sats on everyday purchases without any extra effort. On the Lightning Network, you can earn sats for content creation, routing fees, or providing services. Some people flip items for Bitcoin using peer-to-peer platforms. The common thread in every method that works long-term is consistency: buying sats through every market condition, especially bear markets when each dollar purchases the most sats.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>The Sats per Dollar Relationship</h3>
            <p>Understanding how many sats your dollar buys is critical for timing accumulation:</p>
            <div className="rounded-lg p-3 font-mono text-xs my-3" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              Sats per Dollar = 100,000,000 ÷ BTC Price<br /><br />
              At $94,000/BTC:  $1 = 1,064 sats  |  $100 = 106,382 sats<br />
              At $200,000/BTC: $1 = 500 sats   |  $100 = 50,000 sats<br />
              At $50,000/BTC:  $1 = 2,000 sats |  $100 = 200,000 sats
            </div>
            <p>The insight is direct: every dollar buys fewer sats as Bitcoin&apos;s price rises. This means bear markets — when most retail investors are scared away — are actually the optimal accumulation periods. Buying $100 worth of sats when BTC is at $30,000 gets you 333,333 sats. The same $100 at $94,000 gets only 106,382. The disciplined sat stacker understands this and leans in harder during red markets.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>Why Thinking in Sats Changes Your Perspective</h3>
            <p>Sats are infinitely divisible in a way no physical asset can match. You cannot own one millionth of a house. You can own 1 satoshi. The Lightning Network pushes this further — it operates in millisatoshis (1/1000 of a sat), enabling micropayments for streaming, gaming, and content worth fractions of a cent. The &quot;sats standard&quot; — measuring all wealth in satoshis rather than dollars — reframes Bitcoin&apos;s value proposition entirely. At $100,000 per BTC, $1 million equals exactly 1 billion sats, or 1 BTC. If you hold 1,000,000 sats today (worth $940), and Bitcoin reaches $1 million per coin, those same sats are worth $10,000 — a 10x in dollar terms with zero additional investment. The sat mindset rewards patience in a way that is genuinely unique to Bitcoin.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "How many satoshis are in a Bitcoin?", a: "There are exactly 100,000,000 (100 million) satoshis in 1 Bitcoin. The satoshi is the smallest unit of Bitcoin, named after the pseudonymous creator Satoshi Nakamoto. 1 satoshi = 0.00000001 BTC. At $94,000/BTC, 1 satoshi = approximately $0.00094 — less than one tenth of a cent. This extreme divisibility ensures Bitcoin can function as money even if its price rises to millions of dollars per coin." },
              { q: "Is accumulating 1 million satoshis a good goal?", a: "1 million sats (0.01 BTC) is one of the most popular accumulation goals in the Bitcoin community. At $94,000/BTC, reaching this milestone costs $940 — achievable through consistent saving. Historically, 0.01 BTC was worth under $1 in 2011 and under $50 in 2015. If Bitcoin reaches $1,000,000 per coin, your 1 million sats will be worth $10,000. It is a concrete, measurable goal that puts you firmly ahead of the vast majority of global Bitcoin holders." },
              { q: "What is 1 million satoshis worth?", a: "1,000,000 satoshis = 0.01 BTC. At $94,000/BTC, 1 million sats is worth $940. As Bitcoin price changes, so does the dollar value of 1 million sats: at $200,000/BTC it becomes $2,000, at $500,000/BTC it becomes $5,000, at $1,000,000/BTC it becomes $10,000. Our calculator shows the current USD value of any satoshi amount using live Bitcoin price data." },
              { q: "How do I accumulate Bitcoin satoshis?", a: "Best methods to stack sats consistently: (1) Set up automatic recurring buys on exchanges like Strike or Coinbase (even $10/week adds up). (2) Use Bitcoin rewards platforms: Fold card earns sats on every purchase. (3) Accept Bitcoin as payment for freelance work or selling items. (4) Use the Lightning Network to earn small amounts for content or routing. (5) Dollar-cost average specifically through bear markets when each dollar buys more sats. Consistency over years matters far more than the amount per purchase." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Not financial advice. Bitcoin prices are highly volatile.</p>
      </div>
    </div>
  );
}
