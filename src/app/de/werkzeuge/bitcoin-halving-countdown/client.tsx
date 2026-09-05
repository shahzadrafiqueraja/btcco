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
  { block: 0, date: "3. Jan. 2009", reward: "50", priceAt: "$0,0008", priceYear: "$31", notes: "Genesis-Block" },
  { block: 210_000, date: "28. Nov. 2012", reward: "25", priceAt: "$13", priceYear: "$1.080", notes: "1. Halving" },
  { block: 420_000, date: "9. Jul. 2016", reward: "12,5", priceAt: "$650", priceYear: "$2.550", notes: "2. Halving" },
  { block: 630_000, date: "11. Mai 2020", reward: "6,25", priceAt: "$8.800", priceYear: "$56.000", notes: "3. Halving" },
  { block: 840_000, date: "19. Apr. 2024", reward: "3,125", priceAt: "$64.000", priceYear: "In Bearbeitung", notes: "4. Halving (aktuell)" },
  { block: 1_050_000, date: "~Apr. 2028", reward: "1,5625", priceAt: "?", priceYear: "?", notes: "Nächstes Halving" },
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
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Werbung</div>
        </div>

        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>⏰ Bitcoin Halving Countdown</h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>Echtzeit-Countdown zum nächsten Bitcoin-Halving — Block 1.050.000 (~April 2028).</p>

        {/* Countdown Timer */}
        <div className="rounded-xl p-8 mb-6 text-center" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <div className="text-sm font-medium mb-4 uppercase tracking-widest" style={{ color: "var(--accent)" }}>Nächstes Halving: Block 1.050.000</div>
          <div className="grid grid-cols-4 gap-4 max-w-lg mx-auto mb-6">
            {[
              { label: "Tage", value: countdown.days },
              { label: "Stunden", value: countdown.hours },
              { label: "Minuten", value: countdown.minutes },
              { label: "Sekunden", value: countdown.seconds },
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
              <div style={{ color: "var(--muted)" }}>Aktuelle Block-Belohnung</div>
              <div className="font-bold font-mono text-lg" style={{ color: "var(--foreground)" }}>3,125 BTC</div>
            </div>
            <div className="text-2xl" style={{ color: "var(--muted)" }}>→</div>
            <div>
              <div style={{ color: "var(--muted)" }}>Nach dem Halving</div>
              <div className="font-bold font-mono text-lg" style={{ color: "var(--success)" }}>1,5625 BTC</div>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <div className="flex justify-between text-sm mb-2">
            <span style={{ color: "var(--muted)" }}>4. Halving (Apr 2024)</span>
            <span className="font-mono font-semibold" style={{ color: "var(--accent)" }}>{progress.toFixed(1)}% abgeschlossen</span>
            <span style={{ color: "var(--muted)" }}>5. Halving (~Apr 2028)</span>
          </div>
          <div className="h-3 rounded-full overflow-hidden" style={{ background: "var(--background)" }}>
            <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${progress}%`, background: "linear-gradient(90deg, var(--accent), #fbbf24)" }} />
          </div>
          <p className="text-xs mt-2 text-center" style={{ color: "var(--muted)" }}>
            Ungefähr {Math.floor((countdown.days * 24 * 60) / APPROX_BLOCK_TIME_MINS).toLocaleString("de-DE")} Blöcke verbleibend
          </p>
        </div>

        {/* Halving History Table */}
        <div className="rounded-xl overflow-hidden mb-6" style={{ border: "1px solid var(--card-border)" }}>
          <div className="px-4 py-3" style={{ background: "var(--card)" }}>
            <h2 className="font-semibold" style={{ color: "var(--foreground)" }}>Bitcoin Halving Historie</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--background)", borderBottom: "1px solid var(--card-border)" }}>
                  {["Block", "Datum", "Belohnung", "Kurs beim Halving", "Kurs 1 Jahr später", "Hinweise"].map((h) => (
                    <th key={h} className="px-4 py-2 text-left whitespace-nowrap" style={{ color: "var(--muted)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {halvingHistory.map((row, i) => (
                  <tr key={i} className="border-b last:border-0" style={{ borderColor: "var(--card-border)", background: i % 2 === 0 ? "var(--background)" : "var(--card)" }}>
                    <td className="px-4 py-3 font-mono" style={{ color: "var(--accent)" }}>{row.block.toLocaleString("de-DE")}</td>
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
          <div className="w-full h-16 rounded flex items-center justify-center text-xs" style={{ background: "var(--card)", border: "1px dashed var(--card-border)", color: "var(--muted)" }}>Werbung</div>
        </div>
      </div>
    </div>
  );
}
