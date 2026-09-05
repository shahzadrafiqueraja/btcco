"use client";

import { useState, useEffect, useCallback } from "react";
import AdBanner from "@/components/AdBanner";




// ─── Types ───────────────────────────────────────────────────────────────────
interface FNGEntry {
  value: string;
  value_classification: string;
  timestamp: string;
}

interface FNGResponse {
  data: FNGEntry[];
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
function getZone(value: number): {
  label: string;
  color: string;
  bg: string;
  emoji: string;
  description: string;
} {
  if (value <= 24)
    return {
      label: "Extreme Fear",
      color: "#f85149",
      bg: "rgba(248,81,73,0.15)",
      emoji: "😱",
      description:
        "Investors are extremely fearful. Historically a buying opportunity.",
    };
  if (value <= 49)
    return {
      label: "Fear",
      color: "#f0883e",
      bg: "rgba(240,136,62,0.15)",
      emoji: "😰",
      description: "Market sentiment is bearish. Caution is warranted.",
    };
  if (value <= 74)
    return {
      label: "Greed",
      color: "#3fb950",
      bg: "rgba(63,185,80,0.15)",
      emoji: "🤑",
      description:
        "Investors are becoming greedy. Consider taking some profits.",
    };
  return {
    label: "Extreme Greed",
    color: "#39d353",
    bg: "rgba(57,211,83,0.15)",
    emoji: "🚀",
    description: "Market is extremely greedy. High risk of correction.",
  };
}

function formatDate(timestamp: string): string {
  const d = new Date(parseInt(timestamp) * 1000);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

// ─── SVG Gauge ───────────────────────────────────────────────────────────────
function GaugeMeter({ value }: { value: number }) {
  const pct = value / 100;
  const angle = -180 + pct * 180;
  const rad = (angle * Math.PI) / 180;
  const cx = 110;
  const cy = 110;
  const r = 85;
  const needleX = cx + r * 0.75 * Math.cos(rad);
  const needleY = cy + r * 0.75 * Math.sin(rad);
  const zone = getZone(value);

  const segments = [
    { start: -180, end: -135, color: "#f85149" },
    { start: -135, end: -90, color: "#f0883e" },
    { start: -90, end: -45, color: "#d4a017" },
    { start: -45, end: 0, color: "#3fb950" },
  ];

  return (
    <div className="flex flex-col items-center">
      <svg width="220" height="130" viewBox="0 0 220 130">
        {/* Background arc segments */}
        {segments.map((seg, i) => {
          const s = (seg.start * Math.PI) / 180;
          const e = (seg.end * Math.PI) / 180;
          const x1 = cx + r * Math.cos(s);
          const y1 = cy + r * Math.sin(s);
          const x2 = cx + r * Math.cos(e);
          const y2 = cy + r * Math.sin(e);
          return (
            <path
              key={i}
              d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`}
              fill="none"
              stroke={seg.color}
              strokeWidth="14"
              opacity="0.3"
            />
          );
        })}

        {/* Active filled arc */}
        {value > 0 && (() => {
          const s = (-180 * Math.PI) / 180;
          const e = (angle * Math.PI) / 180;
          const x1 = cx + r * Math.cos(s);
          const y1 = cy + r * Math.sin(s);
          const x2 = cx + r * Math.cos(e);
          const y2 = cy + r * Math.sin(e);
          const largeArc = pct > 0.5 ? 1 : 0;
          return (
            <path
              d={`M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2}`}
              fill="none"
              stroke={zone.color}
              strokeWidth="14"
              strokeLinecap="round"
            />
          );
        })()}

        {/* Needle */}
        <line
          x1={cx}
          y1={cy}
          x2={needleX}
          y2={needleY}
          stroke={zone.color}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx={cx} cy={cy} r="6" fill={zone.color} />

        {/* Labels */}
        <text x="16" y="118" fontSize="9" fill="#8b949e">0</text>
        <text x="102" y="22" fontSize="9" fill="#8b949e" textAnchor="middle">50</text>
        <text x="196" y="118" fontSize="9" fill="#8b949e">100</text>
      </svg>

      <div className="text-center -mt-2">
        <div
          className="text-6xl font-black font-mono leading-none"
          style={{ color: zone.color }}
        >
          {value}
        </div>
        <div
          className="inline-flex items-center gap-2 mt-2 px-4 py-1.5 rounded-full text-sm font-semibold"
          style={{ background: zone.bg, color: zone.color }}
        >
          <span>{zone.emoji}</span>
          <span>{zone.label}</span>
        </div>
      </div>
    </div>
  );
}

// ─── Component ───────────────────────────────────────────────────────────────
export default function FearGreedIndexPage() {
  const [data, setData] = useState<FNGEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("");

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("https://api.alternative.me/fng/?limit=30");
      const json: FNGResponse = await res.json();
      setData(json.data);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const current = data[0];
  const currentValue = current ? parseInt(current.value) : 0;
  const currentZone = getZone(currentValue);
  const last7 = data.slice(0, 7);

  const zones = [
    {
      range: "0 – 24",
      label: "Extreme Fear",
      color: "#f85149",
      bg: "rgba(248,81,73,0.12)",
      emoji: "😱",
      desc: "Panic selling. Market in capitulation. Historically good entry zones.",
    },
    {
      range: "25 – 49",
      label: "Fear",
      color: "#f0883e",
      bg: "rgba(240,136,62,0.12)",
      emoji: "😰",
      desc: "Bearish sentiment. Investors uncertain. Potential accumulation zone.",
    },
    {
      range: "50 – 74",
      label: "Greed",
      color: "#3fb950",
      bg: "rgba(63,185,80,0.12)",
      emoji: "🤑",
      desc: "Bullish mood. FOMO starting to set in. Consider taking partial profits.",
    },
    {
      range: "75 – 100",
      label: "Extreme Greed",
      color: "#39d353",
      bg: "rgba(57,211,83,0.12)",
      emoji: "🚀",
      desc: "Euphoria. Everyone is buying. High probability of near-term correction.",
    },
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Top Ad */}
        <div className="mb-8 flex justify-center">
          <AdBanner slot="top" />
        </div>

        <h1
          className="text-3xl font-bold mb-2"
          style={{ color: "var(--foreground)" }}
        >
          🧭 Bitcoin Fear &amp; Greed Index
        </h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>
          Real-time market sentiment tracker powered by Alternative.me.
          Understand whether the market is driven by fear or greed right now.
        </p>

        {loading ? (
          <div
            className="rounded-xl p-12 flex flex-col items-center gap-4 mb-6"
            style={{
              background: "var(--card)",
              border: "1px solid var(--card-border)",
            }}
          >
            <div
              className="w-16 h-16 rounded-full border-4 animate-spin"
              style={{
                borderColor: "var(--card-border)",
                borderTopColor: "var(--accent)",
              }}
            />
            <p style={{ color: "var(--muted)" }}>Cargando sentimiento del mercado…</p>
          </div>
        ) : error ? (
          <div
            className="rounded-xl p-8 mb-6 text-center"
            style={{
              background: "var(--card)",
              border: "1px solid var(--danger)",
            }}
          >
            <p className="text-lg mb-3" style={{ color: "var(--danger)" }}>
              ⚠️ Failed to load Fear &amp; Greed data
            </p>
            <button
              onClick={fetchData}
              className="px-4 py-2 rounded-lg text-sm font-medium"
              style={{ background: "var(--accent)", color: "#000" }}
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            {/* Main Gauge Card */}
            <div
              className="rounded-xl p-6 mb-6 animate-fade-in"
              style={{
                background: "var(--card)",
                border: "1px solid var(--card-border)",
              }}
            >
              <div className="flex flex-col lg:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                  <GaugeMeter value={currentValue} />
                </div>
                <div className="flex-1 text-center lg:text-left">
                  <div
                    className="text-sm mb-1"
                    style={{ color: "var(--muted)" }}
                  >
                    Current Market Sentiment
                  </div>
                  <h2
                    className="text-4xl font-bold mb-2"
                    style={{ color: currentZone.color }}
                  >
                    {currentZone.emoji} {currentZone.label}
                  </h2>
                  <p className="text-sm mb-4" style={{ color: "var(--muted)" }}>
                    {currentZone.description}
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                    <span
                      className="text-xs px-3 py-1.5 rounded-full font-medium"
                      style={{
                        background: "var(--background)",
                        color: "var(--muted)",
                      }}
                    >
                      Score:{" "}
                      <strong style={{ color: "var(--foreground)" }}>
                        {currentValue}/100
                      </strong>
                    </span>
                    {lastUpdated && (
                      <span
                        className="text-xs px-3 py-1.5 rounded-full"
                        style={{
                          background: "var(--background)",
                          color: "var(--muted)",
                        }}
                      >
                        Updated: {lastUpdated}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={fetchData}
                    className="mt-4 px-4 py-2 rounded-lg text-sm font-medium transition-all hover:opacity-90"
                    style={{ background: "var(--accent)", color: "#000" }}
                  >
                    🔄 Refresh
                  </button>
                </div>
              </div>
            </div>

            {/* 7-Day History */}
            <div
              className="rounded-xl overflow-hidden mb-6"
              style={{ border: "1px solid var(--card-border)" }}
            >
              <div
                className="px-4 py-3"
                style={{ background: "var(--card)" }}
              >
                <h2
                  className="font-semibold"
                  style={{ color: "var(--foreground)" }}
                >
                  Last 7 Days
                </h2>
              </div>
              <div className="grid grid-cols-7">
                {last7.map((entry, i) => {
                  const v = parseInt(entry.value);
                  const z = getZone(v);
                  return (
                    <div
                      key={i}
                      className="flex flex-col items-center py-4 gap-1"
                      style={{
                        background:
                          i === 0 ? z.bg : "var(--background)",
                        borderRight:
                          i < 6
                            ? "1px solid var(--card-border)"
                            : undefined,
                      }}
                    >
                      <span
                        className="text-xs"
                        style={{ color: "var(--muted)" }}
                      >
                        {formatDate(entry.timestamp)}
                      </span>
                      <span className="text-xl">{z.emoji}</span>
                      <span
                        className="text-lg font-bold font-mono"
                        style={{ color: z.color }}
                      >
                        {v}
                      </span>
                      <span
                        className="text-xs text-center px-1 leading-tight"
                        style={{ color: z.color }}
                      >
                        {z.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 30-Day Table */}
            <div
              className="rounded-xl overflow-hidden mb-6"
              style={{ border: "1px solid var(--card-border)" }}
            >
              <div
                className="px-4 py-3"
                style={{ background: "var(--card)" }}
              >
                <h2
                  className="font-semibold"
                  style={{ color: "var(--foreground)" }}
                >
                  30-Day History
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ background: "var(--background)" }}>
                      {["Date", "Value", "Classification", "Zone"].map(
                        (h) => (
                          <th
                            key={h}
                            className="px-4 py-2 text-left text-xs uppercase tracking-wider font-medium"
                            style={{ color: "var(--muted)" }}
                          >
                            {h}
                          </th>
                        )
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((entry, i) => {
                      const v = parseInt(entry.value);
                      const z = getZone(v);
                      return (
                        <tr
                          key={i}
                          style={{
                            background:
                              i % 2 === 0
                                ? "var(--background)"
                                : "var(--card)",
                            borderTop: "1px solid var(--card-border)",
                          }}
                        >
                          <td
                            className="px-4 py-2.5 text-xs font-mono"
                            style={{ color: "var(--muted)" }}
                          >
                            {formatDate(entry.timestamp)}
                          </td>
                          <td
                            className="px-4 py-2.5 font-mono font-bold"
                            style={{ color: z.color }}
                          >
                            {v}
                          </td>
                          <td
                            className="px-4 py-2.5 text-sm"
                            style={{ color: "var(--foreground)" }}
                          >
                            {entry.value_classification}
                          </td>
                          <td className="px-4 py-2.5">
                            <span
                              className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full"
                              style={{
                                background: z.bg,
                                color: z.color,
                              }}
                            >
                              {z.emoji} {z.label}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Zone Explanations */}
</div>
</div>
  );
}
