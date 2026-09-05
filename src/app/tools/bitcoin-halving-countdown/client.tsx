"use client";

import { useState, useEffect } from "react";

interface CountdownState {
  days: number; hours: number; minutes: number; seconds: number;
}

const NEXT_HALVING = new Date("2028-04-20T00:00:00Z");
const LAST_HALVING = new Date("2024-04-20T00:00:00Z");
const BLOCKS_PER_HALVING = 210_000;
const APPROX_BLOCK_TIME_MINS = 10;

function getCountdown(): CountdownState {
  const diff = NEXT_HALVING.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}

function getProgress(): number {
  const total = NEXT_HALVING.getTime() - LAST_HALVING.getTime();
  const elapsed = Date.now() - LAST_HALVING.getTime();
  return Math.min(100, Math.max(0, (elapsed / total) * 100));
}

const halvingHistory = [
  { block: 0, date: "Jan 3, 2009", reward: "50", priceAt: "$0.0008", priceYear: "$31", notes: "Genesis block" },
  { block: 210_000, date: "Nov 28, 2012", reward: "25", priceAt: "$13", priceYear: "$1,080", notes: "1st halving" },
  { block: 420_000, date: "Jul 9, 2016", reward: "12.5", priceAt: "$650", priceYear: "$2,550", notes: "2nd halving" },
  { block: 630_000, date: "May 11, 2020", reward: "6.25", priceAt: "$8,800", priceYear: "$56,000", notes: "3rd halving" },
  { block: 840_000, date: "Apr 19, 2024", reward: "3.125", priceAt: "$64,000", priceYear: "TBD", notes: "4th halving (current)" },
  { block: 1_050_000, date: "~Apr 2028", reward: "1.5625", priceAt: "?", priceYear: "?", notes: "Next halving" },
];

export default function HalvingCountdownPage() {
  const [countdown, setCountdown] = useState<CountdownState>(getCountdown());
  const [progress, setProgress] = useState(getProgress());

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getCountdown());
      setProgress(getProgress());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Ad Top */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>⏰ Bitcoin Halving Countdown</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Live countdown to the next Bitcoin halving event — block 1,050,000 (~April 2028).</p>

        {/* Countdown Timer */}
        <div className="rounded-xl p-8 mb-6 text-center" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <div className="text-sm font-medium mb-4 uppercase tracking-widest" style={{ color: "var(--accent)" }}>Next Halving: Block 1,050,000</div>
          <div className="grid grid-cols-4 gap-4 max-w-lg mx-auto mb-6">
            {[
              { label: "Days", value: countdown.days },
              { label: "Hours", value: countdown.hours },
              { label: "Minutes", value: countdown.minutes },
              { label: "Seconds", value: countdown.seconds },
            ].map(({ label, value }) => (
              <div key={label} className="rounded-xl p-4" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                <div className="text-4xl font-bold font-mono" style={{ color: "var(--accent)" }}>{pad(value)}</div>
                <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>{label}</div>
              </div>
            ))}
          </div>

          {/* Block Reward info */}
          <div className="flex justify-center gap-8 text-sm">
            <div>
              <div style={{ color: "var(--muted)" }}>Current Reward</div>
              <div className="font-bold font-mono text-lg" style={{ color: "var(--foreground)" }}>3.125 BTC</div>
            </div>
            <div className="text-2xl" style={{ color: "var(--muted)" }}>→</div>
            <div>
              <div style={{ color: "var(--muted)" }}>After Halving</div>
              <div className="font-bold font-mono text-lg" style={{ color: "var(--success)" }}>1.5625 BTC</div>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <div className="flex justify-between text-sm mb-2">
            <span style={{ color: "var(--muted)" }}>4th Halving (Apr 2024)</span>
            <span className="font-mono font-semibold" style={{ color: "var(--accent)" }}>{progress.toFixed(1)}% complete</span>
            <span style={{ color: "var(--muted)" }}>5th Halving (~Apr 2028)</span>
          </div>
          <div className="h-3 rounded-full overflow-hidden" style={{ background: "var(--background)" }}>
            <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${progress}%`, background: "linear-gradient(90deg, var(--accent), #fbbf24)" }} />
          </div>
          <p className="text-xs mt-2 text-center" style={{ color: "var(--muted)" }}>
            Approximately {Math.floor((countdown.days * 24 * 60) / APPROX_BLOCK_TIME_MINS).toLocaleString()} blocks remaining
          </p>
        </div>

        {/* Halving History Table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Bitcoin Halving History</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  {["Block", "Date", "Reward", "Price at Halving", "Price 1 Year Later", "Notes"].map((h) => (
                    <th key={h} className="px-4 py-2 text-left whitespace-nowrap" style={{ color: "var(--muted)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {halvingHistory.map((row, i) => (
                  <tr key={i} className="border-b last:border-0" style={{ borderColor: "var(--card-border)", background: i % 2 === 0 ? "var(--background)" : "var(--card)" }}>
                    <td className="px-4 py-3 font-mono" style={{ color: "var(--accent)" }}>{row.block.toLocaleString()}</td>
                    <td className="px-4 py-3 whitespace-nowrap" style={{ color: "var(--foreground)" }}>{row.date}</td>
                    <td className="px-4 py-3 font-mono font-semibold" style={{ color: "var(--success)" }}>{row.reward} BTC</td>
                    <td className="px-4 py-3 font-mono" style={{ color: "var(--foreground)" }}>{row.priceAt}</td>
                    <td className="px-4 py-3 font-mono" style={{ color: row.priceYear === "TBD" || row.priceYear === "?" ? "var(--muted)" : "var(--success)" }}>{row.priceYear}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--muted)" }}>{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Ad Bottom */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        {/* Educational */}
        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Bitcoin Halving Explained: Why Every 4 Years Changes Everything</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>Bitcoin&apos;s halving is one of the most consequential scheduled events in all of finance — a hard-coded supply reduction that occurs every <strong style={{ color: "var(--foreground)" }}>210,000 blocks</strong> (roughly every 4 years). At each halving, the amount of new Bitcoin awarded to miners for successfully adding a block to the blockchain is cut in half. This mechanism is the core of Bitcoin&apos;s deflationary monetary policy, ensuring the total supply never exceeds <strong style={{ color: "var(--foreground)" }}>21 million BTC</strong> — a cap that will be reached around the year 2140.</p>
            <p>When Satoshi Nakamoto launched Bitcoin in January 2009, miners received <strong style={{ color: "var(--foreground)" }}>50 BTC per block</strong>. Each halving progressively reduces this subsidy, creating a predictable supply schedule that stands in stark contrast to central banks that can print unlimited money.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>The 4 Bitcoin Halvings — Complete History</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono" style={{ borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--card-border)", color: "var(--foreground)" }}>
                    <th className="text-left py-2 pr-4">Halving</th>
                    <th className="text-left py-2 pr-4">Date</th>
                    <th className="text-right py-2 pr-4">Old → New Reward</th>
                    <th className="text-right py-2 pr-4">Price at Halving</th>
                    <th className="text-right py-2">Price 1yr Later</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: "1px solid var(--card-border)" }}>
                    <td className="py-2 pr-4">1st</td><td className="py-2 pr-4">Nov 2012</td><td className="py-2 pr-4 text-right">50 → 25 BTC</td><td className="py-2 pr-4 text-right">$12</td><td className="py-2 text-right" style={{ color: "var(--success)" }}>$1,242 (+10,250%)</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--card-border)" }}>
                    <td className="py-2 pr-4">2nd</td><td className="py-2 pr-4">Jul 2016</td><td className="py-2 pr-4 text-right">25 → 12.5 BTC</td><td className="py-2 pr-4 text-right">$650</td><td className="py-2 text-right" style={{ color: "var(--success)" }}>$2,526 (+288%)</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--card-border)" }}>
                    <td className="py-2 pr-4">3rd</td><td className="py-2 pr-4">May 2020</td><td className="py-2 pr-4 text-right">12.5 → 6.25 BTC</td><td className="py-2 pr-4 text-right">$8,500</td><td className="py-2 text-right" style={{ color: "var(--success)" }}>$67,000 (+688%)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">4th</td><td className="py-2 pr-4">Apr 2024</td><td className="py-2 pr-4 text-right">6.25 → 3.125 BTC</td><td className="py-2 pr-4 text-right">$64,000</td><td className="py-2 text-right" style={{ color: "var(--muted)" }}>Still developing</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>Why Halving Matters for Price</h3>
            <p>The economic logic is straightforward: <strong style={{ color: "var(--foreground)" }}>supply shock</strong>. Before the April 2024 halving, approximately <strong style={{ color: "var(--foreground)" }}>900 new BTC entered circulation every day</strong>. After the halving, that dropped to <strong style={{ color: "var(--foreground)" }}>450 BTC/day</strong>. If demand stays constant — or grows — basic economics says price must rise to clear the market. Bitcoin&apos;s fixed supply of 21 million coins makes it fundamentally different from fiat currencies that can be inflated at will. Miners selling newly minted coins are one of the largest sources of sell pressure in the market. When that sell pressure is cut in half overnight, the effect on price is significant.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>When Is the Next Bitcoin Halving?</h3>
            <p>The <strong style={{ color: "var(--foreground)" }}>5th Bitcoin halving</strong> is estimated to occur in <strong style={{ color: "var(--foreground)" }}>April 2028</strong>, at block height 1,050,000. At that point, the block reward will drop from 3.125 BTC to <strong style={{ color: "var(--foreground)" }}>1.5625 BTC</strong>. The countdown above shows the live estimate based on current block production speed — Bitcoin targets one block every 10 minutes, or approximately <strong style={{ color: "var(--foreground)" }}>144 blocks per day</strong>, but this varies slightly due to the network&apos;s automatic difficulty adjustment.</p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>What Happens After All Bitcoin Is Mined?</h3>
            <p>Bitcoin has a hard cap of <strong style={{ color: "var(--foreground)" }}>21 million BTC</strong>. The last satoshi will be mined around <strong style={{ color: "var(--foreground)" }}>2140</strong>, after 33 total halvings have reduced the block reward to an infinitesimally small fraction. At that point, miners will earn <em>only</em> transaction fees — no block subsidy. This is a critical long-term question for Bitcoin&apos;s security model. The assumption is that by 2140, Bitcoin&apos;s adoption and transaction volume will be large enough that fees alone incentivize miners to continue securing the network. The fee market is already growing as block space demand increases, suggesting this transition is viable.</p>
          </div>
        </div>

        {/* FAQ */}
        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "When is the next Bitcoin halving?", a: "The next (5th) Bitcoin halving is expected in April 2028, when the block reward will drop from 3.125 to 1.5625 BTC per block. The exact date depends on block production speed — Bitcoin produces approximately 144 blocks/day (one every 10 minutes). Use our live countdown for the current estimate." },
              { q: "What happens to Bitcoin price during halving?", a: "Historically, Bitcoin's price has increased dramatically within 12-18 months after each halving due to reduced new supply: After 2012 halving: +9,300% in 12 months. After 2016 halving: +2,800% in 18 months. After 2020 halving: +700% in 18 months. The 2024 halving effect is still playing out at time of writing." },
              { q: "How many Bitcoin halvings are left?", a: "There will be a total of 33 halvings in Bitcoin's history. We've had 4 halvings so far (2012, 2016, 2020, 2024). The remaining ~29 halvings will occur roughly every 4 years through approximately 2140, when the final fraction of a Bitcoin will be mined." },
              { q: "What is the current Bitcoin block reward?", a: "After the 4th halving in April 2024, the current Bitcoin block reward is 3.125 BTC per block. With ~144 blocks mined daily, approximately 450 new BTC enter circulation every day (164,250 per year). After the 5th halving in 2028, this will drop to 1.5625 BTC/block (~225 BTC/day)." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ Halving date is estimated based on average block time. Not financial advice.</p>
      </div>
    </div>
  );
}
