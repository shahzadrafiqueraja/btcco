"use client";

import { useState } from "react";

const UNITS = [
  { key: "hs", label: "Hash/sec", abbr: "H/s", exponent: 0 },
  { key: "khs", label: "Kilohash/sec", abbr: "KH/s", exponent: 3 },
  { key: "mhs", label: "Megahash/sec", abbr: "MH/s", exponent: 6 },
  { key: "ghs", label: "Gigahash/sec", abbr: "GH/s", exponent: 9 },
  { key: "ths", label: "Terahash/sec", abbr: "TH/s", exponent: 12 },
  { key: "phs", label: "Petahash/sec", abbr: "PH/s", exponent: 15 },
  { key: "ehs", label: "Exahash/sec", abbr: "EH/s", exponent: 18 },
] as const;

type UnitKey = typeof UNITS[number]["key"];

export default function HashRateConverterPage() {
  const [values, setValues] = useState<Record<UnitKey, string>>({
    hs: "1000000000000",
    khs: "1000000000",
    mhs: "1000000",
    ghs: "1000",
    ths: "1",
    phs: "0.001",
    ehs: "0.000001",
  });

  const handleChange = (key: UnitKey, inputVal: string) => {
    const unit = UNITS.find((u) => u.key === key)!;
    const numeric = parseFloat(inputVal);
    if (isNaN(numeric)) {
      const reset: Partial<Record<UnitKey, string>> = {};
      UNITS.forEach((u) => { reset[u.key] = ""; });
      setValues(reset as Record<UnitKey, string>);
      return;
    }
    // Convert to H/s first (base unit)
    const hps = numeric * Math.pow(10, unit.exponent);
    const newVals: Partial<Record<UnitKey, string>> = {};
    UNITS.forEach((u) => {
      const converted = hps / Math.pow(10, u.exponent);
      newVals[u.key] =
        converted === 0 ? "0" :
        converted < 0.000001 ? converted.toExponential(4) :
        converted >= 1e15 ? converted.toExponential(4) :
        parseFloat(converted.toPrecision(10)).toString();
    });
    setValues(newVals as Record<UnitKey, string>);
  };

  const popularMiners = [
    { name: "Antminer S21", ths: 200 },
    { name: "Antminer S19 XP", ths: 140 },
    { name: "Whatsminer M60", ths: 170 },
    { name: "Antminer S21 Pro", ths: 234 },
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Ad Top */}
        <div className="mb-6 flex justify-center">
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px solid var(--card-border)", color: "var(--muted)" }}>
            Advertisement
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
          💻 Hash Rate Converter
        </h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>
          Convert between mining hash rate units: H/s, KH/s, MH/s, GH/s, TH/s, PH/s, EH/s.
        </p>

        {/* Converter */}
        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <div className="space-y-4">
            {UNITS.map((unit) => (
              <div key={unit.key}>
                <label className="block text-sm font-medium mb-1" style={{ color: "var(--muted)" }}>
                  {unit.label} <span className="font-mono text-xs px-1 py-0.5 rounded" style={{ background: "var(--background)", color: "var(--accent)" }}>({unit.abbr})</span>
                </label>
                <div className="flex items-center gap-3 rounded-lg px-4 py-3" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
                  <input
                    type="number"
                    value={values[unit.key]}
                    onChange={(e) => handleChange(unit.key, e.target.value)}
                    className="flex-1 bg-transparent outline-none font-mono text-lg"
                    style={{ color: "var(--foreground)" }}
                    placeholder="0"
                    step="any"
                  />
                  <span className="font-bold text-sm" style={{ color: "var(--accent)" }}>{unit.abbr}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Miners Presets */}
        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="font-semibold mb-3" style={{ color: "var(--foreground)" }}>Popular Miner Presets</h2>
          <div className="grid grid-cols-2 gap-2">
            {popularMiners.map((miner) => (
              <button
                key={miner.name}
                onClick={() => handleChange("ths", String(miner.ths))}
                className="flex flex-col items-start px-4 py-3 rounded-lg text-sm transition-all hover:opacity-90"
                style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}
              >
                <span className="font-medium" style={{ color: "var(--foreground)" }}>{miner.name}</span>
                <span className="font-mono" style={{ color: "var(--accent)" }}>{miner.ths} TH/s</span>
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

        {/* Educational Content */}
        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Hash Rate Converter — Bitcoin Mining Units Explained (H/s to TH/s to EH/s)</h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <p>If you have ever tried to compare ASIC miner specs or calculate your share of network hashrate, you know the unit conversion problem. TH/s, PH/s, EH/s — it gets confusing fast. A manufacturer quotes 234 TH/s. A mining pool displays its combined power in PH/s. The Bitcoin network is measured in EH/s. You need to convert between all three just to figure out what percentage of the network you actually control. That is exactly what this tool does — instantly, without needing to think about exponents.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>The Complete Hash Rate Unit Scale</h3>
            <p>Hash rate units scale in factors of 1,000, following the standard SI prefix system. Here is the full ladder:</p>
            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              1 KH/s = 1,000 H/s (Kilohash — early GPU era){"\n"}
              1 MH/s = 1,000 KH/s (Megahash — GPU mining territory){"\n"}
              1 GH/s = 1,000 MH/s (Gigahash — old USB miners){"\n"}
              1 TH/s = 1,000 GH/s (Terahash — modern ASIC miners){"\n"}
              1 PH/s = 1,000 TH/s (Petahash — mining pool scale){"\n"}
              1 EH/s = 1,000 PH/s (Exahash — Bitcoin network scale)
            </div>
            <p>GPU miners doing Ethereum (when it was PoW) operated in the MH/s range — a high-end card might hit 120 MH/s. Bitcoin ASICs today operate in the TH/s range. Mining pools aggregate their members and report in PH/s. The entire Bitcoin network is measured in EH/s. Each level is 1,000x the previous — and the difference matters enormously when you are comparing specs or calculating pool shares.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Bitcoin Network Hashrate in Context (2026)</h3>
            <p>The total Bitcoin network hashrate as of 2026 is approximately 700–800 EH/s. To put that number in human terms: that is 700,000,000,000,000,000,000 SHA-256 hash computations every single second, continuously, across hundreds of thousands of machines worldwide. It is the largest coordinated computing effort in history.</p>
            <p>Now consider a single Antminer S21 Pro running at 234 TH/s. Converting that to EH/s: 234 TH/s ÷ 1,000,000 = 0.000000234 EH/s. As a percentage of a 750 EH/s network, that is 0.0000000312% — about one thirty-billionth of the total. That is why solo mining is essentially a lottery ticket and pool mining is the rational choice for everyone except the largest industrial operations.</p>
            <p>The network difficulty adjusts automatically every 2,016 blocks (approximately every two weeks) to maintain the 10-minute average block time. When hashrate surges — as it has every post-halving cycle — difficulty rises proportionally. This self-regulation is one of Bitcoin most elegant engineering features.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Practical Uses for Hash Rate Conversion</h3>
            <p>The most common reason to convert hash rate units is calculating your pool contribution. If your miner runs at 200 TH/s and your pool shows 50 PH/s of total hashrate, your share is 200 TH/s ÷ 50,000 TH/s (50 PH/s converted) = 0.4%. That 0.4% of block rewards is approximately what you should earn before pool fees. If your actual payout is meaningfully lower, something is off.</p>
            <p>Hash rate conversion also matters when comparing miners across different spec sheets. One manufacturer might advertise in GH/s (usually older, less efficient hardware trying to look impressive with a big number). Another quotes TH/s. Converting both to the same unit reveals the real comparison. An advertised 5,000 GH/s miner is just 5 TH/s — far behind any modern ASIC.</p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Why Hashrate = Network Security</h3>
            <p>Bitcoin security is directly proportional to network hashrate. A 51% attack — the only practical way to compromise Bitcoin — requires an attacker to control more than half the network hashrate simultaneously. At 750 EH/s total, that means acquiring and operating 375 EH/s of hardware. At current ASIC prices, that is approximately $20–50 billion in hardware alone, plus over $15 million per day in electricity costs. The attacker would also destroy the value of any Bitcoin they stole by crashing confidence in the network. This is why Bitcoin is considered the most economically secure blockchain in existence — the attack cost exceeds any realistic reward. Every additional EH/s added by honest miners makes this attack more expensive and less viable.</p>
          </div>
        </div>

        {/* FAQ */}
        <div className="rounded-xl p-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "What is Bitcoin network hashrate?", a: "Bitcoin network hashrate is the total computational power of all miners worldwide combined, measured in exahashes per second (EH/s). As of 2026, Bitcoin total hashrate is approximately 700–800 EH/s. A higher hashrate means the Bitcoin network is more secure — an attacker would need to control more than 50% of this power to attempt a network attack, which would cost tens of billions of dollars in hardware alone, making it economically irrational." },
              { q: "What hashrate do I need to mine Bitcoin profitably?", a: "Profitable Bitcoin mining in 2026 requires modern ASICs operating in the TH/s range. Top models: Antminer S21 Pro (234 TH/s, 3,531W), Whatsminer M60S (186 TH/s, 3,441W). With ~750 EH/s total network hashrate, a single 200 TH/s ASIC represents about 0.000000027% of network hashrate — earning roughly $18–22/day at $94,000/BTC and $0.05/kWh electricity. Profitability depends heavily on electricity cost and current BTC price." },
              { q: "What is the difference between TH/s and EH/s?", a: "Hash rate units scale by factors of 1,000: 1 KH/s = 1,000 H/s. 1 MH/s = 1,000 KH/s. 1 GH/s = 1,000 MH/s. 1 TH/s = 1,000 GH/s (terahash — modern ASIC territory). 1 PH/s = 1,000 TH/s (mining pool territory). 1 EH/s = 1,000 PH/s (entire network territory). The Bitcoin network collectively operates at hundreds of EH/s. Individual miners operate in the TH/s range, and mining pools operate in the PH/s range." },
              { q: "How does Bitcoin mining difficulty relate to hashrate?", a: "Bitcoin difficulty automatically adjusts every 2,016 blocks (approximately 2 weeks) to maintain an average block time of exactly 10 minutes. When total network hashrate increases (more miners join), difficulty increases proportionally so blocks do not speed up. When miners leave (falling BTC price, rising electricity costs), difficulty decreases to maintain the 10-minute target. This elegant self-regulation ensures consistent Bitcoin issuance regardless of how much computational power is applied." },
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
