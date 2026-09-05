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
            <p style={{ color: "var(--muted)" }}>Loading market sentiment…</p>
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
        <div
          className="rounded-xl p-6 mb-6"
          style={{
            background: "var(--card)",
            border: "1px solid var(--card-border)",
          }}
        >
          <h2
            className="text-lg font-bold mb-4"
            style={{ color: "var(--foreground)" }}
          >
            Understanding the Zones
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {zones.map((zone) => (
              <div
                key={zone.label}
                className="rounded-lg p-4"
                style={{
                  background: zone.bg,
                  border: `1px solid ${zone.color}30`,
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{zone.emoji}</span>
                  <div>
                    <div
                      className="font-semibold text-sm"
                      style={{ color: zone.color }}
                    >
                      {zone.label}
                    </div>
                    <div
                      className="text-xs font-mono"
                      style={{ color: "var(--muted)" }}
                    >
                      {zone.range}
                    </div>
                  </div>
                </div>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "var(--muted)" }}
                >
                  {zone.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Ad */}
        <div className="mb-8 flex justify-center">
          <AdBanner slot="bottom" />
        </div>

        {/* Educational Content */}
        <div
          className="rounded-xl p-6 mb-6"
          style={{
            background: "var(--card)",
            border: "1px solid var(--card-border)",
          }}
        >
          <h2
            className="text-xl font-bold mb-1"
            style={{ color: "var(--foreground)" }}
          >
            Bitcoin Fear &amp; Greed Index Explained — How to Use Sentiment to Trade Smarter
          </h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>
            By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader
          </p>
          <div
            className="space-y-4 text-sm leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            <p>
              If you&apos;ve traded Bitcoin for any length of time, you already know the gut-wrenching feeling: the market is crashing, Twitter is full of doom, and every signal screams &quot;sell.&quot; That&apos;s exactly when I open the Fear &amp; Greed Index — because that feeling of universal panic is precisely what historically marks the best buying opportunities in crypto. The <strong style={{ color: "var(--foreground)" }}>Bitcoin Fear &amp; Greed Index</strong> is a daily composite sentiment indicator published by Alternative.me, measuring the emotional state of the crypto market on a scale from <strong style={{ color: "var(--foreground)" }}>0 (Extreme Fear)</strong> to <strong style={{ color: "var(--foreground)" }}>100 (Extreme Greed)</strong>. It&apos;s not a price prediction tool. It&apos;s a crowd psychology barometer — and understanding the difference is critical.
            </p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>The 5 Components That Build the Index</h3>
            <p>
              The index is not a single number pulled from thin air. It&apos;s a weighted composite of five distinct data sources, each measuring a different dimension of market sentiment. <strong style={{ color: "var(--foreground)" }}>Price Momentum &amp; Volume (25%)</strong> compares Bitcoin&apos;s current price against its 30-day and 90-day moving averages, combined with current buy volume versus historical averages. When BTC is surging on high volume above both moving averages, this component pushes the index toward greed. <strong style={{ color: "var(--foreground)" }}>Volatility (25%)</strong> measures current Bitcoin volatility versus its 30 and 90-day average volatility — spikes in downward volatility signal fear. <strong style={{ color: "var(--foreground)" }}>Social Media (15%)</strong> scrapes Twitter/X and Reddit for Bitcoin-related engagement, hashtag counts, and sentiment shifts. A sudden explosion of negative sentiment or conversely euphoric posts both register as signals.
            </p>
            <p>
              <strong style={{ color: "var(--foreground)" }}>Bitcoin Dominance (10%)</strong> looks at BTC&apos;s share of total crypto market capitalization. When BTC dominance rises, it often signals that investors are fleeing speculative altcoins back to &quot;safety&quot; — a fear signal. When dominance falls, money is rotating into risky altcoins — a greed signal. Finally, <strong style={{ color: "var(--foreground)" }}>Google Trends (10%)</strong> tracks search query volume for terms like &quot;Bitcoin price manipulation,&quot; &quot;Bitcoin crash,&quot; and &quot;how to buy Bitcoin.&quot; Fearful searches dominate during panics; greedy searches dominate during manias.
            </p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>How to Read the Scale — What Each Zone Means</h3>
            <div className="rounded-lg p-4 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              <div>0–24   → 😱 Extreme Fear   (historic buy signals)</div>
              <div>25–44  → 😰 Fear            (accumulation zone)</div>
              <div>45–55  → 😐 Neutral          (wait and watch)</div>
              <div>56–75  → 🤑 Greed            (start taking partial profits)</div>
              <div>76–100 → 🚀 Extreme Greed   (historic sell signals)</div>
            </div>
            <p>
              Warren Buffett&apos;s famous maxim — &quot;be fearful when others are greedy, and greedy when others are fearful&quot; — is the philosophical backbone of this index. Applied to Bitcoin, this contrarian approach has an impressive historical track record, though it requires the psychological discipline to buy when everything feels awful and sell when everything feels amazing.
            </p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>Three Famous Fear &amp; Greed Moments in Bitcoin History</h3>
            <p>
              Let me give you three concrete examples where the index proved its value as a signal. In <strong style={{ color: "var(--foreground)" }}>March 2020</strong>, as COVID-19 panic sent Bitcoin from $9,000 to $3,800 in a single week, the Fear &amp; Greed Index hit <strong style={{ color: "var(--foreground)" }}>8 — Extreme Fear</strong>. Anyone who bought at that level and held through 2021 made over 17x their investment. In <strong style={{ color: "var(--foreground)" }}>November 2021</strong>, as Bitcoin hit its all-time high of $68,789, the index reached <strong style={{ color: "var(--foreground)" }}>84 — Extreme Greed</strong>. That proved to be one of the best selling opportunities in the cycle. And in <strong style={{ color: "var(--foreground)" }}>November 2022</strong>, following the FTX collapse that pushed BTC to $16,000, the index crashed to <strong style={{ color: "var(--foreground)" }}>6 — one of its lowest readings ever</strong>. Bitcoin has since recovered more than 5x from that level.
            </p>

            <h3 className="text-base font-semibold mt-2" style={{ color: "var(--foreground)" }}>How I Actually Trade Using This Index</h3>
            <p>
              I don&apos;t use the Fear &amp; Greed Index as a standalone buy/sell signal — nobody should. What I do is use it as a <em>context layer</em> on top of on-chain analysis, RSI readings, and macro conditions. When the F&amp;G is below 20 AND Bitcoin is at a historically significant support level AND RSI is oversold, I treat that as a strong accumulation signal. When the F&amp;G is above 80 AND we&apos;ve had a 300%+ run without a meaningful correction AND funding rates are extremely positive (meaning leveraged longs are paying heavily), I reduce exposure.
            </p>
            <p>
              The index is particularly useful for <strong style={{ color: "var(--foreground)" }}>dollar-cost averaging strategies</strong>. During extended Extreme Fear periods — when the index stays below 25 for multiple consecutive weeks — I increase my DCA contribution. The psychological discipline required to do this is harder than it sounds. It feels wrong to buy when everything is red. The index gives you objective data to override that emotional response with a systematic approach.
            </p>
          </div>
        </div>

        {/* FAQ */}
        <div
          className="rounded-xl p-6 mb-6"
          style={{
            background: "var(--card)",
            border: "1px solid var(--card-border)",
          }}
        >
          <h2
            className="text-xl font-bold mb-4"
            style={{ color: "var(--foreground)" }}
          >
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "What is the Bitcoin Fear and Greed Index?",
                a: "The Bitcoin Fear & Greed Index is a sentiment indicator ranging from 0 (Extreme Fear) to 100 (Extreme Greed). It measures market psychology using: price momentum (25%), market volatility (25%), social media sentiment (15%), Bitcoin dominance (10%), Google Trends data (10%), and market surveys (15%). Published daily by Alternative.me.",
              },
              {
                q: "What does extreme fear mean for Bitcoin?",
                a: "Extreme Fear (0-25) historically signals a buying opportunity — investors are overselling due to panic. Warren Buffett's principle \"be greedy when others are fearful\" applies well to Bitcoin. Extreme Fear readings below 15 have historically coincided with Bitcoin cycle bottoms or major buying opportunities.",
              },
              {
                q: "Is it better to buy Bitcoin when there is fear or greed?",
                a: "Historically, buying during Extreme Fear has produced the best returns. The deepest Extreme Fear readings came during Bitcoin's biggest crashes — which also proved to be the best long-term entry points. Conversely, sustained Extreme Greed (80+) has often preceded short-term corrections. However, sentiment alone should not be your only signal.",
              },
              {
                q: "How often does the Fear and Greed Index update?",
                a: "The Alternative.me Fear & Greed Index updates once per day (daily). Our tool displays today's reading with trend data. For real-time sentiment, the index components like price action and social media sentiment change continuously, but the composite index is published daily to reduce noise from short-term fluctuations.",
              },
            ].map((faq, i) => (
              <div
                key={i}
                className="border-b pb-4 last:border-0 last:pb-0"
                style={{ borderColor: "var(--card-border)" }}
              >
                <h3
                  className="font-medium mb-1"
                  style={{ color: "var(--foreground)" }}
                >
                  {faq.q}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--muted)" }}
                >
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p
          className="text-xs text-center"
          style={{ color: "var(--muted)" }}
        >
          ⚠️ Data sourced from Alternative.me. This tool is for informational
          purposes only. Not financial advice.
        </p>
      </div>
    </div>
  );
}
