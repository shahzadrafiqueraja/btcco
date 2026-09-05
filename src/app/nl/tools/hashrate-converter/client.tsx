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
            Advertentie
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
            Advertentie
</div>
</div>
</div>
</div>
  );
}
