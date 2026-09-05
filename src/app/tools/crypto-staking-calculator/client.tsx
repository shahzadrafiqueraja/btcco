"use client";

import { useState } from "react";

type Compound = "daily" | "weekly" | "monthly" | "yearly";

const COINS = [
  { name: "Ethereum (ETH)", apy: 3.8, icon: "⟠" },
  { name: "Solana (SOL)", apy: 6.5, icon: "◎" },
  { name: "Cardano (ADA)", apy: 3.5, icon: "₳" },
  { name: "Polkadot (DOT)", apy: 12, icon: "●" },
  { name: "Cosmos (ATOM)", apy: 18, icon: "⚛" },
  { name: "Avalanche (AVAX)", apy: 8.5, icon: "🔺" },
  { name: "Tron (TRX)", apy: 4.5, icon: "♦" },
  { name: "Custom APY", apy: 10, icon: "⚙️" },
];

const COMPOUND_PERIODS: Record<Compound, { label: string; n: number }> = {
  daily: { label: "Daily", n: 365 },
  weekly: { label: "Weekly", n: 52 },
  monthly: { label: "Monthly", n: 12 },
  yearly: { label: "Yearly", n: 1 },
};

export default function StakingCalculatorPage() {
  const [principal, setPrincipal] = useState("10000");
  const [selectedCoin, setSelectedCoin] = useState(0);
  const [customApy, setCustomApy] = useState("10");
  const [compound, setCompound] = useState<Compound>("monthly");
  const [years, setYears] = useState(3);

  const coin = COINS[selectedCoin];
  const apy = selectedCoin === COINS.length - 1 ? (parseFloat(customApy) || 0) : coin.apy;
  const p = parseFloat(principal) || 0;
  const n = COMPOUND_PERIODS[compound].n;
  const r = apy / 100;
  const t = years;

  // Compound interest: A = P(1 + r/n)^(nt)
  const finalAmount = p * Math.pow(1 + r / n, n * t);
  const totalEarned = finalAmount - p;
  const dailyEarned = totalEarned / (t * 365);
  const monthlyEarned = totalEarned / (t * 12);

  const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: 2 });

  // Year-by-year breakdown
  const yearlyData = Array.from({ length: Math.min(years, 10) }, (_, i) => {
    const y = i + 1;
    const amount = p * Math.pow(1 + r / n, n * y);
    return { year: y, balance: amount, earned: amount - p };
  });

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>🏦 Crypto Staking Calculator</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Calculate compound staking rewards for any cryptocurrency. See exactly how much passive income your crypto generates. No sign-up needed.</p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Inputs */}
          <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="font-semibold mb-4" style={{ color: "var(--foreground)" }}>Staking Setup</h2>
            <div className="space-y-4">
              {/* Principal */}
              <div>
                <label className="block text-sm mb-1" style={{ color: "var(--muted)" }}>Initial Stake (USD)</label>
                <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <span style={{ color: "var(--accent)" }}>$</span>
                  <input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} className="flex-1 bg-transparent outline-none font-mono text-lg" style={{ color: "var(--foreground)" }} />
                </div>
                <div className="flex gap-2 mt-2">
                  {[1000, 5000, 10000, 50000].map(v => (
                    <button key={v} onClick={() => setPrincipal(String(v))} className="text-xs px-2 py-1 rounded" style={{ background: p === v ? "var(--accent)" : "var(--card)", color: p === v ? "#000" : "var(--muted)", border: "1px solid var(--card-border)" }}>
                      ${v.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Coin selector */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Cryptocurrency</label>
                <div className="grid grid-cols-2 gap-2">
                  {COINS.map((c, i) => (
                    <button key={c.name} onClick={() => setSelectedCoin(i)} className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-left" style={{ background: selectedCoin === i ? "rgba(247,147,26,0.15)" : "var(--background)", border: `1px solid ${selectedCoin === i ? "var(--accent)" : "var(--card-border)"}`, color: "var(--foreground)" }}>
                      <span>{c.icon}</span>
                      <span className="flex-1 truncate">{c.name.split(" ")[0]}</span>
                      <span className="text-xs font-bold" style={{ color: selectedCoin === i ? "var(--accent)" : "var(--success)" }}>{c.apy}%</span>
                    </button>
                  ))}
                </div>
                {selectedCoin === COINS.length - 1 && (
                  <div className="mt-2">
                    <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                      <input type="number" value={customApy} onChange={e => setCustomApy(e.target.value)} placeholder="APY %" className="flex-1 bg-transparent outline-none font-mono" style={{ color: "var(--foreground)" }} />
                      <span className="text-sm" style={{ color: "var(--accent)" }}>% APY</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Compound frequency */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Compound Frequency</label>
                <div className="flex gap-2">
                  {(Object.keys(COMPOUND_PERIODS) as Compound[]).map(c => (
                    <button key={c} onClick={() => setCompound(c)} className="flex-1 py-1.5 rounded-lg text-xs font-medium capitalize" style={{ background: compound === c ? "var(--accent)" : "var(--card)", color: compound === c ? "#000" : "var(--foreground)", border: "1px solid var(--card-border)" }}>
                      {COMPOUND_PERIODS[c].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration */}
              <div>
                <label className="block text-sm mb-2" style={{ color: "var(--muted)" }}>Staking Duration: <span className="font-bold" style={{ color: "var(--foreground)" }}>{years} year{years > 1 ? "s" : ""}</span></label>
                <input type="range" min={1} max={20} value={years} onChange={e => setYears(parseInt(e.target.value))} className="w-full" style={{ accentColor: "var(--accent)" }} />
                <div className="flex justify-between text-xs mt-1" style={{ color: "var(--muted)" }}>
                  <span>1 year</span><span>10 years</span><span>20 years</span>
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {/* APY banner */}
            <div className="rounded-xl p-3 flex items-center gap-3" style={{ background: "rgba(63,185,80,0.1)", border: "1px solid var(--success)" }}>
              <span className="text-2xl">{coin.icon}</span>
              <div>
                <div className="font-bold" style={{ color: "var(--foreground)" }}>{selectedCoin === COINS.length - 1 ? "Custom APY" : coin.name}</div>
                <div className="text-sm" style={{ color: "var(--success)" }}>{apy}% APY • {COMPOUND_PERIODS[compound].label} compounding</div>
              </div>
            </div>

            {/* Final amount */}
            <div className="rounded-xl p-5 text-center" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="text-xs mb-1" style={{ color: "var(--muted)" }}>After {years} year{years > 1 ? "s" : ""}</div>
              <div className="text-4xl font-bold font-mono" style={{ color: "var(--accent)" }}>${fmt(finalAmount)}</div>
              <div className="text-sm mt-1" style={{ color: "var(--success)" }}>+${fmt(totalEarned)} earned</div>
              <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>+{(((finalAmount - p) / p) * 100).toFixed(1)}% total return</div>
            </div>

            {/* Breakdown */}
            <div className="rounded-xl p-4" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="space-y-2">
                {[
                  { label: "Initial Stake", value: `$${fmt(p)}` },
                  { label: "Total Rewards", value: `+$${fmt(totalEarned)}`, green: true },
                  { label: "Daily Earnings", value: `$${fmt(dailyEarned)}`, green: true },
                  { label: "Monthly Earnings", value: `$${fmt(monthlyEarned)}`, green: true },
                  { label: "APY", value: `${apy}%` },
                ].map(({ label, value, green }) => (
                  <div key={label} className="flex justify-between py-1.5 border-b text-sm" style={{ borderColor: "var(--card-border)" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span className="font-mono font-medium" style={{ color: green ? "var(--success)" : "var(--foreground)" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Year-by-year table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Year-by-Year Growth</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  <th className="px-4 py-2 text-left" style={{ color: "var(--muted)" }}>Year</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Balance</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Total Earned</th>
                  <th className="px-4 py-2 text-right" style={{ color: "var(--muted)" }}>Growth</th>
                </tr>
              </thead>
              <tbody>
                {yearlyData.map((d, i) => (
                  <tr key={d.year} style={{ background: i % 2 === 0 ? "var(--background)" : "var(--card)", borderBottom: "1px solid var(--card-border)" }}>
                    <td className="px-4 py-2 font-medium" style={{ color: "var(--foreground)" }}>Year {d.year}</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--accent)" }}>${fmt(d.balance)}</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--success)" }}>+${fmt(d.earned)}</td>
                    <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--success)" }}>+{((d.earned / p) * 100).toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Ad */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Advertisement</div>
        </div>

        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Crypto Staking Calculator — How Much Can You Earn Staking ETH, ADA, SOL &amp; More?</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>Staking is the crypto equivalent of a savings account — except the interest rates are 3–20% instead of 0.5%. But unlike a savings account, the principal can also drop 80% in a bear market. I have staked ETH since the Merge and watched my stack grow in coin terms while the dollar value swung wildly. Understanding the math clearly — returns, risks, and the compound effect — is essential before locking up your crypto.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>How Crypto Staking Works</h3>
            <p>Proof of Stake (PoS) replaces the energy-intensive mining of Bitcoin with a system where validators lock up cryptocurrency as collateral to secure the network, process transactions, and create new blocks. In exchange for this service, they earn newly minted coins plus transaction fees. Most retail users stake by delegating to a validator pool rather than running their own node — you contribute your tokens to a pool, share proportionally in rewards, and face none of the technical overhead of running a validator. The critical distinction to understand between the two yield metrics:</p>
            <div className="rounded-lg p-3 font-mono text-xs my-3" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              APR = Simple annual rate (no compounding)<br />
              APY = (1 + APR/n)^n − 1, where n = compounding periods per year<br /><br />
              Example: 5% APR compounded daily<br />
              APY = (1 + 0.05/365)^365 − 1 = 5.13%<br /><br />
              20% APR compounded daily = 22.13% APY
            </div>
            <p>APY always exceeds APR when compounding occurs more than once per year. Always compare staking opportunities using APY, not APR, to ensure you are comparing like with like.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>Staking Rewards by Major Coin (2026 Rates)</h3>
            <p>Current approximate staking yields vary significantly by network. Ethereum (ETH) offers 3.5–4.2% APY through liquid staking protocols like Lido and Rocket Pool, with solo validators earning around 4%. Solana (SOL) delivers 6–8% APY through liquid staking via Marinade and Jito. Cardano (ADA) provides 3–4% APY through stake pool delegation. Polkadot (DOT) offers 14–18% APY but requires a 28-day unbonding period before you can access your tokens — a critical liquidity risk in volatile markets. Cosmos (ATOM) yields 15–20% APY, though this return is substantially driven by token inflation rather than genuine network revenue, which dilutes the real purchasing power gain. Higher APY does not automatically mean better returns. It often reflects higher inflation of the underlying token.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>The Compound Staking Effect — 10-Year Projections</h3>
            <p>The compounding effect over long timeframes is where staking becomes genuinely powerful, especially when combined with price appreciation:</p>
            <div className="rounded-lg p-3 font-mono text-xs my-3" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              10 ETH staked at 4% APY, compounded annually for 10 years:<br />
              10 × (1.04)^10 = 14.80 ETH total<br />
              Rewards earned = 4.80 ETH<br /><br />
              If ETH appreciates from $3,500 to $10,000 over that period:<br />
              Initial investment = 10 ETH × $3,500 = $35,000<br />
              Final value = 14.80 ETH × $10,000 = $148,000<br />
              Total return = 323% (vs ~186% from price alone)
            </div>
            <p>The 4.80 extra ETH from staking — earned passively — adds over $48,000 in this scenario. That is the power of yield on an appreciating asset over a long timeframe. The compounding effect is most powerful when you reinvest rewards consistently and hold through full market cycles.</p>

            <h3 className="text-base font-semibold mt-4" style={{ color: "var(--foreground)" }}>Staking Risks You Need to Understand</h3>
            <p>Staking is not risk-free. Slashing is the most severe risk: validators who behave incorrectly (double-signing, going offline for extended periods) can lose a percentage of their staked funds. Most delegators are insulated from solo validator slashing, but protocol-level risks remain. Lock-up periods create genuine liquidity risk — Polkadot&apos;s 28-day unbonding means you cannot sell during a sharp crash for four weeks. Liquid staking protocols like Lido and Rocket Pool reduce this friction but introduce smart contract vulnerability as an additional risk layer. The most significant risk, however, is price risk: earning 5% APY on an asset that drops 60% still results in a substantial fiat-denominated loss. Staking works best as a long-term accumulation strategy for assets you intend to hold regardless of short-term price movement. Finally, staking rewards are taxable income in most jurisdictions at the time of receipt — consult a tax professional before building a significant staking position.</p>
          </div>
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "What is crypto staking?", a: "Crypto staking means locking up cryptocurrency to participate in a Proof of Stake blockchain network security mechanism, and earning rewards for doing so. Validators stake crypto as collateral, process transactions, and create new blocks. In return, they earn newly minted coins plus transaction fees. Most retail users stake by delegating to a validator pool rather than running their own node. Popular staking options include Ethereum (3.5-4.2% APY), Solana (6-8% APY), and Cardano (3-4% APY)." },
              { q: "Is crypto staking profitable?", a: "Staking profitability depends on three factors working together: the APY offered (3-20%), price appreciation or depreciation of the staked asset, and tax treatment of rewards. If you stake ETH at 4% APY and ETH's price rises 30% in a year, you effectively earned 34%+ on your fiat-denominated investment. If ETH drops 50%, your 4% APY rewards are worth much less in fiat terms despite earning more ETH. Staking works best as a long-term strategy for assets you plan to hold regardless of short-term price movement." },
              { q: "How is staking APY calculated?", a: "Staking APY (Annual Percentage Yield) accounts for the compounding effect of reinvesting rewards. APY = (1 + APR/n)^n - 1, where APR is the annual percentage rate and n is the compounding frequency. A 5% APR compounded daily gives APY = (1 + 0.05/365)^365 - 1 = 5.13%. Compounding monthly: 5.12%. The difference is small for single-digit rates but meaningful at higher rates — 20% APR compounded daily = 22.13% APY. Always compare using APY, not APR, when evaluating staking opportunities." },
              { q: "What are the risks of staking crypto?", a: "Staking risks to evaluate before committing: (1) Slashing risk — validators who behave incorrectly can lose a percentage of staked funds; most delegators are protected but protocol risk remains. (2) Lock-up periods — Polkadot has 28-day unbonding, meaning you cannot sell during a crash for 4 weeks. (3) Smart contract risk — liquid staking protocols (Lido, Rocket Pool) add a layer of smart contract vulnerability. (4) Inflation risk — some high-APY tokens (ATOM 15-20%) achieve high yields through high token inflation, diluting value. (5) Tax — staking rewards are taxable income in most countries when received." },
            ].map((faq, i) => (
              <div key={i} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "var(--card-border)" }}>
                <h3 className="font-medium mb-1" style={{ color: "var(--foreground)" }}>{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>⚠️ APY rates are approximate and change frequently. Not financial advice.</p>
      </div>
    </div>
  );
}
