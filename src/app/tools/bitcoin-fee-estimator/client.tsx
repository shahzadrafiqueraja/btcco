"use client";

import { useState, useEffect, useCallback } from "react";
import AdBanner from "@/components/AdBanner";




// ─── Types ───────────────────────────────────────────────────────────────────
interface MempoolFees {
  fastestFee: number;
  halfHourFee: number;
  hourFee: number;
  economyFee: number;
  minimumFee: number;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
function estimateTime(satVb: number, fees: MempoolFees): string {
  if (satVb >= fees.fastestFee) return "~10 min (next block)";
  if (satVb >= fees.halfHourFee) return "~30 min (1-3 blocks)";
  if (satVb >= fees.hourFee) return "~1 hour (3-6 blocks)";
  if (satVb >= fees.economyFee) return "~2-4 hours";
  return "12+ hours (or stuck)";
}

function getTimeColor(satVb: number, fees: MempoolFees): string {
  if (satVb >= fees.fastestFee) return "var(--success)";
  if (satVb >= fees.halfHourFee) return "#3fb950";
  if (satVb >= fees.hourFee) return "#d4a017";
  if (satVb >= fees.economyFee) return "var(--accent)";
  return "var(--danger)";
}

/** Native SegWit (P2WPKH): input ~68 vB, output ~31 vB, overhead ~10.5 vB */
function estimateTxSize(inputs: number, outputs: number): number {
  return Math.ceil(10.5 + inputs * 68 + outputs * 31);
}

function satsToBtc(sats: number): number {
  return sats / 1e8;
}

function fmt(n: number, d = 2): string {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  });
}

// ─── Fee Tier Card ────────────────────────────────────────────────────────────
function FeeTierCard({
  icon,
  label,
  sublabel,
  satVb,
  btcPrice,
  txSizeVb,
  highlight,
}: {
  icon: string;
  label: string;
  sublabel: string;
  satVb: number;
  btcPrice: number;
  txSizeVb: number;
  highlight?: boolean;
}) {
  const totalSats = satVb * txSizeVb;
  const totalBtc = satsToBtc(totalSats);
  const totalUsd = totalBtc * btcPrice;

  return (
    <div
      className="rounded-xl p-5 flex flex-col gap-3 relative overflow-hidden transition-all"
      style={{
        background: highlight ? "rgba(247,147,26,0.08)" : "var(--background)",
        border: `1px solid ${highlight ? "var(--accent)" : "var(--card-border)"}`,
      }}
    >
      {highlight && (
        <div
          className="absolute top-3 right-3 text-xs px-2 py-0.5 rounded-full font-semibold"
          style={{ background: "var(--accent)", color: "#000" }}
        >
          Recommended
        </div>
      )}
      <div className="flex items-center gap-2">
        <span className="text-2xl">{icon}</span>
        <div>
          <div className="font-bold" style={{ color: "var(--foreground)" }}>
            {label}
          </div>
          <div className="text-xs" style={{ color: "var(--muted)" }}>
            {sublabel}
          </div>
        </div>
      </div>
      <div
        className="text-3xl font-black font-mono"
        style={{ color: "var(--accent)" }}
      >
        {satVb}{" "}
        <span
          className="text-base font-normal"
          style={{ color: "var(--muted)" }}
        >
          sat/vB
        </span>
      </div>
      <div className="space-y-1">
        <div className="flex justify-between text-sm">
          <span style={{ color: "var(--muted)" }}>
            Total fee ({txSizeVb} vB)
          </span>
          <span className="font-mono" style={{ color: "var(--foreground)" }}>
            {totalSats.toLocaleString()} sats
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span style={{ color: "var(--muted)" }}>In BTC</span>
          <span className="font-mono" style={{ color: "var(--foreground)" }}>
            ₿ {totalBtc.toFixed(6)}
          </span>
        </div>
        <div className="flex justify-between text-sm font-semibold">
          <span style={{ color: "var(--muted)" }}>In USD</span>
          <span className="font-mono" style={{ color: "var(--success)" }}>
            ≈ ${fmt(totalUsd, 4)}
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Component ───────────────────────────────────────────────────────────────
export default function BitcoinFeeEstimatorPage() {
  const [fees, setFees] = useState<MempoolFees | null>(null);
  const [btcPrice, setBtcPrice] = useState<number>(65000);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("");
  const [customFee, setCustomFee] = useState<number>(20);
  const [numInputs, setNumInputs] = useState<number>(1);
  const [numOutputs, setNumOutputs] = useState<number>(2);

  const txSizeVb = estimateTxSize(numInputs, numOutputs);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const [feeRes, priceRes] = await Promise.all([
        fetch("https://mempool.space/api/v1/fees/recommended"),
        fetch(
          "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd"
        ),
      ]);
      const feeJson: MempoolFees = await feeRes.json();
      const priceJson = await priceRes.json();
      setFees(feeJson);
      setBtcPrice(priceJson.bitcoin.usd);
      setCustomFee(feeJson.halfHourFee);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const customTotalSats = customFee * txSizeVb;
  const customTotalUsd = satsToBtc(customTotalSats) * btcPrice;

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
          ⛽ Bitcoin Fee Estimator
        </h1>
        <p className="mb-6" style={{ color: "var(--muted)" }}>
          Live Bitcoin transaction fees from{" "}
          <a
            href="https://mempool.space"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--accent)" }}
          >
            mempool.space
          </a>
          . Calculate total fees in sat/vB, BTC, and USD for any transaction.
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
            <p style={{ color: "var(--muted)" }}>
              Fetching live mempool fees…
            </p>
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
              ⚠️ Unable to reach mempool.space
            </p>
            <p className="text-sm mb-4" style={{ color: "var(--muted)" }}>
              Check your connection or try again shortly.
            </p>
            <button
              onClick={fetchAll}
              className="px-4 py-2 rounded-lg text-sm font-medium"
              style={{ background: "var(--accent)", color: "#000" }}
            >
              Retry
            </button>
          </div>
        ) : fees ? (
          <>
            {/* Status Bar */}
            <div
              className="flex items-center justify-between rounded-lg px-4 py-2.5 mb-4 text-sm"
              style={{
                background: "var(--card)",
                border: "1px solid var(--card-border)",
              }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ background: "var(--success)" }}
                />
                <span style={{ color: "var(--muted)" }}>
                  Live · Updated {lastUpdated}
                </span>
              </div>
              <button
                onClick={fetchAll}
                className="text-xs px-3 py-1 rounded-lg font-medium transition-all hover:opacity-80"
                style={{ background: "var(--accent)", color: "#000" }}
              >
                🔄 Refresh
              </button>
            </div>

            {/* 3 Fee Tier Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 animate-fade-in">
              <FeeTierCard
                icon="⚡"
                label="Fastest"
                sublabel="Next block (~10 min)"
                satVb={fees.fastestFee}
                btcPrice={btcPrice}
                txSizeVb={txSizeVb}
              />
              <FeeTierCard
                icon="🕐"
                label="Standard"
                sublabel="~30 minutes"
                satVb={fees.halfHourFee}
                btcPrice={btcPrice}
                txSizeVb={txSizeVb}
                highlight
              />
              <FeeTierCard
                icon="🐢"
                label="Economy"
                sublabel="1 hour or more"
                satVb={fees.hourFee}
                btcPrice={btcPrice}
                txSizeVb={txSizeVb}
              />
            </div>

            {/* Custom Fee Slider */}
            <div
              className="rounded-xl p-6 mb-6"
              style={{
                background: "var(--card)",
                border: "1px solid var(--card-border)",
              }}
            >
              <h2
                className="font-semibold mb-4"
                style={{ color: "var(--foreground)" }}
              >
                Custom Fee Rate
              </h2>

              <div className="mb-3">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm" style={{ color: "var(--muted)" }}>
                    Fee Rate
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={customFee}
                      onChange={(e) =>
                        setCustomFee(Math.max(1, parseInt(e.target.value) || 1))
                      }
                      className="w-20 rounded-lg px-2 py-1 text-sm font-mono text-center outline-none"
                      style={{
                        background: "var(--background)",
                        border: "1px solid var(--card-border)",
                        color: "var(--foreground)",
                      }}
                      min="1"
                      max="500"
                    />
                    <span className="text-sm" style={{ color: "var(--muted)" }}>
                      sat/vB
                    </span>
                  </div>
                </div>
                <input
                  type="range"
                  min="1"
                  max={Math.max(200, fees.fastestFee * 2)}
                  value={customFee}
                  onChange={(e) => setCustomFee(parseInt(e.target.value))}
                  className="w-full cursor-pointer"
                  style={{ accentColor: "var(--accent)" }}
                />
                <div
                  className="flex justify-between text-xs mt-1"
                  style={{ color: "var(--muted)" }}
                >
                  <span>1 sat/vB</span>
                  <span>{Math.max(200, fees.fastestFee * 2)} sat/vB</span>
                </div>
              </div>

              {/* Time Estimate */}
              <div
                className="rounded-lg px-4 py-3 flex items-center justify-between mb-3"
                style={{
                  background: "var(--background)",
                  border: "1px solid var(--card-border)",
                }}
              >
                <span className="text-sm" style={{ color: "var(--muted)" }}>
                  Estimated Confirmation Time
                </span>
                <span
                  className="font-semibold text-sm"
                  style={{ color: getTimeColor(customFee, fees) }}
                >
                  {estimateTime(customFee, fees)}
                </span>
              </div>

              {/* Custom Fee Breakdown */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  {
                    label: "Total Fee",
                    value: `${customTotalSats.toLocaleString()} sats`,
                  },
                  {
                    label: "In BTC",
                    value: `₿ ${satsToBtc(customTotalSats).toFixed(6)}`,
                  },
                  { label: "In USD", value: `≈ $${fmt(customTotalUsd, 4)}` },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg p-3 text-center"
                    style={{
                      background: "var(--background)",
                      border: "1px solid var(--card-border)",
                    }}
                  >
                    <div
                      className="text-xs mb-1"
                      style={{ color: "var(--muted)" }}
                    >
                      {item.label}
                    </div>
                    <div
                      className="font-mono font-semibold text-sm"
                      style={{ color: "var(--foreground)" }}
                    >
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Transaction Size Calculator */}
            <div
              className="rounded-xl p-6 mb-6"
              style={{
                background: "var(--card)",
                border: "1px solid var(--card-border)",
              }}
            >
              <h2
                className="font-semibold mb-1"
                style={{ color: "var(--foreground)" }}
              >
                Transaction Size Calculator
              </h2>
              <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>
                Estimate your Native SegWit (P2WPKH) transaction size. All fee
                cards update automatically.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                <div>
                  <label
                    className="block text-sm mb-1"
                    style={{ color: "var(--muted)" }}
                  >
                    Number of Inputs
                  </label>
                  <input
                    type="number"
                    value={numInputs}
                    onChange={(e) =>
                      setNumInputs(
                        Math.max(1, parseInt(e.target.value) || 1)
                      )
                    }
                    min="1"
                    max="50"
                    className="w-full rounded-lg px-3 py-2.5 text-sm outline-none font-mono"
                    style={{
                      background: "var(--background)",
                      border: "1px solid var(--card-border)",
                      color: "var(--foreground)",
                    }}
                  />
                  <p
                    className="text-xs mt-1"
                    style={{ color: "var(--muted)" }}
                  >
                    UTXOs you&apos;re spending (~68 vB each)
                  </p>
                </div>
                <div>
                  <label
                    className="block text-sm mb-1"
                    style={{ color: "var(--muted)" }}
                  >
                    Number of Outputs
                  </label>
                  <input
                    type="number"
                    value={numOutputs}
                    onChange={(e) =>
                      setNumOutputs(
                        Math.max(1, parseInt(e.target.value) || 1)
                      )
                    }
                    min="1"
                    max="50"
                    className="w-full rounded-lg px-3 py-2.5 text-sm outline-none font-mono"
                    style={{
                      background: "var(--background)",
                      border: "1px solid var(--card-border)",
                      color: "var(--foreground)",
                    }}
                  />
                  <p
                    className="text-xs mt-1"
                    style={{ color: "var(--muted)" }}
                  >
                    Recipients + change (~31 vB each)
                  </p>
                </div>
                <div
                  className="rounded-lg p-4 text-center"
                  style={{
                    background: "rgba(247,147,26,0.08)",
                    border: "1px solid var(--accent)",
                  }}
                >
                  <div
                    className="text-xs mb-1"
                    style={{ color: "var(--muted)" }}
                  >
                    Estimated TX Size
                  </div>
                  <div
                    className="text-3xl font-black font-mono"
                    style={{ color: "var(--accent)" }}
                  >
                    {txSizeVb}
                    <span
                      className="text-sm font-normal"
                      style={{ color: "var(--muted)" }}
                    >
                      {" "}
                      vB
                    </span>
                  </div>
                </div>
              </div>

              {/* All-tier summary table */}
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr
                      style={{ borderBottom: "1px solid var(--card-border)" }}
                    >
                      {["Tier", "Rate", "Total Sats", "Total USD"].map(
                        (h) => (
                          <th
                            key={h}
                            className="py-2 text-left text-xs font-medium uppercase tracking-wider"
                            style={{ color: "var(--muted)" }}
                          >
                            {h}
                          </th>
                        )
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { label: "⚡ Fastest", satVb: fees.fastestFee },
                      { label: "🕐 Standard", satVb: fees.halfHourFee },
                      { label: "🐢 Economy", satVb: fees.hourFee },
                      { label: "💰 Minimum", satVb: fees.minimumFee },
                    ].map((tier) => {
                      const sats = tier.satVb * txSizeVb;
                      const usd = satsToBtc(sats) * btcPrice;
                      return (
                        <tr
                          key={tier.label}
                          style={{
                            borderBottom: "1px solid var(--card-border)",
                          }}
                        >
                          <td
                            className="py-2.5 font-medium"
                            style={{ color: "var(--foreground)" }}
                          >
                            {tier.label}
                          </td>
                          <td
                            className="py-2.5 font-mono"
                            style={{ color: "var(--accent)" }}
                          >
                            {tier.satVb} sat/vB
                          </td>
                          <td
                            className="py-2.5 font-mono"
                            style={{ color: "var(--foreground)" }}
                          >
                            {sats.toLocaleString()} sats
                          </td>
                          <td
                            className="py-2.5 font-mono"
                            style={{ color: "var(--success)" }}
                          >
                            ≈ ${fmt(usd, 4)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : null}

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
            Bitcoin Transaction Fee Estimator — Live Mempool Fees &amp; Sat/vByte Guide
          </h2>
          <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>By <a href="/about" style={{ color: "var(--accent)" }}>Jawad JD</a> · Developer, SEO Specialist &amp; Crypto Trader</p>
          <div
            className="space-y-4 text-sm leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            <p>
              Bitcoin fees are not fixed. They fluctuate based on network congestion — from under $1 during quiet periods to $30–100+ during peak Ordinals activity. Overpaying is common. Underpaying causes stuck transactions. I have had transactions sit in the mempool for 48 hours because I set the fee rate too low during a bull run spike. This guide explains how to pay exactly right — not too much, not too little.
            </p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>How Bitcoin Fees Work — The Basics</h3>
            <p>
              Bitcoin fees are calculated by multiplying a fee rate (sat/vByte) by the transaction size in virtual bytes. Miners sort the mempool by fee rate and pick the highest-paying transactions first. When the mempool is empty, almost any fee clears. When it is full — hundreds of MB of pending transactions — you need to outbid others to get confirmed quickly.
            </p>
            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              Total Fee (sats) = Fee Rate (sat/vByte) × Transaction Size (vBytes){"\n"}
              Total Fee (USD) = Total Fee (sats) ÷ 100,000,000 × BTC Price (USD)
            </div>
            <p>
              Example: You want to send Bitcoin using a SegWit address (141 vBytes). The current standard rate is 20 sat/vByte. Total fee = 20 × 141 = 2,820 sats. At $94,000/BTC that is $2.65. The same transaction as legacy (226 vBytes) would cost 4,520 sats — $4.25. Address format alone saves you 38%.
            </p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Transaction Sizes by Address Type</h3>
            <p>
              The size of a Bitcoin transaction — and therefore its fee — depends heavily on the address type used. SegWit introduced a discount on witness data that makes modern address formats dramatically cheaper:
            </p>
            <div className="rounded-lg p-3 font-mono text-xs" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              Legacy P2PKH (starts with 1): ~226 vBytes — most expensive{"\n"}
              P2SH multisig (starts with 3): ~250 vBytes — most expensive{"\n"}
              Native SegWit P2WPKH (starts with bc1q): ~141 vBytes — 37% cheaper{"\n"}
              Taproot P2TR (starts with bc1p): ~111 vBytes — 51% cheaper{"\n"}
              {"\n"}
              At 20 sat/vByte with BTC at $94,000:{"\n"}
              Legacy: 4,520 sats ≈ $4.26{"\n"}
              SegWit: 2,820 sats ≈ $2.66{"\n"}
              Taproot: 2,220 sats ≈ $2.10
            </div>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Current Fee Benchmarks (Live from Mempool)</h3>
            <p>
              Fee rates are dynamic and pulled live from the mempool.space API. General benchmarks for context: during normal low-congestion periods, 1–10 sat/vByte clears within hours. During Ordinals inscription frenzies of 2023–2024 or bull market peaks, fees spiked to 100–500+ sat/vByte. Priority (next-block) means the top of the current mempool queue — whatever that happens to be right now. Standard (30-min wait) is the median mempool rate. Economy (1-6 hours) is the lower 25th percentile.
            </p>

            <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>Fee-Saving Strategies</h3>
            <p>
              The most impactful change you can make costs nothing: switch from legacy to SegWit or Taproot addresses. This saves 37–50% on every transaction, every time, automatically. Beyond that: send during off-peak hours (weekdays 2–8am UTC typically see lower mempool load). Batch transactions where possible — sending to 10 recipients in one transaction costs roughly 60% less than 10 separate sends. If you accidentally set too low a fee, use Replace-By-Fee (RBF) if your wallet supports it — you can bump the fee on an unconfirmed transaction. Enable RBF by default in your wallet settings. It is free insurance against getting stuck.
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
            className="text-xl font-bold mb-5"
            style={{ color: "var(--foreground)" }}
          >
            Frequently Asked Questions
          </h2>
          <div className="space-y-5">
            {[
              {
                q: "How are Bitcoin transaction fees calculated?",
                a: "Bitcoin fees = Fee Rate (sat/vByte) × Transaction Size (vBytes). A typical P2PKH (legacy) transaction is ~226 vBytes, SegWit (P2WPKH) is ~141 vBytes, and Taproot (P2TR) is ~111 vBytes. At 20 sat/vByte: Legacy = 4,520 sats (~$4.25), SegWit = 2,820 sats (~$2.65), Taproot = 2,220 sats (~$2.09). Always use SegWit or Taproot addresses to minimize fees — the address format alone can save 37–50% on every transaction.",
              },
              {
                q: "What is a good Bitcoin transaction fee right now?",
                a: "Fee recommendations depend on your urgency and current mempool congestion — check our live tool for current figures. Generally: Priority (next block): the highest sat/vByte in the current top of the mempool queue. Standard (1–3 hours): the median mempool fee rate. Economy (6+ hours): low-priority rate suitable for non-urgent transfers. During normal low-congestion periods, even 2–5 sat/vByte clears within hours. During Ordinals inscription activity or bull market peaks, fees can spike to 100–500 sat/vByte.",
              },
              {
                q: "Why are Bitcoin fees so high sometimes?",
                a: "Bitcoin fees spike when the mempool is congested — when more transactions are waiting than miners can include in immediate blocks. Common congestion causes: Bitcoin price surges creating high trading volume, Ordinals and Runes inscriptions competing for block space (major driver in 2023–2024), bull market peaks with high transfer activity, and large exchange movements. The 1MB block size limit means approximately 2,000–4,000 transactions per block. When demand exceeds this, a fee market emerges where users bid for priority inclusion.",
              },
              {
                q: "What is sat/vByte in Bitcoin?",
                a: "Sat/vByte (satoshis per virtual byte) is the unit for Bitcoin transaction fee rates. Virtual bytes (vBytes) apply a discount to SegWit witness data — witness data costs 1 weight unit vs 4 weight units for other data, effectively making SegWit transactions 40–60% cheaper. A higher sat/vByte means miners prioritize your transaction. Setting too low a fee results in transactions sitting in the mempool for hours, days, or in extreme cases indefinitely until the mempool clears — use RBF-enabled wallets to avoid getting stuck.",
              },
            ].map((faq, i) => (
              <div
                key={i}
                className="border-b pb-5 last:border-0 last:pb-0"
                style={{ borderColor: "var(--card-border)" }}
              >
                <h3
                  className="font-semibold mb-1.5"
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
          ⚠️ Fee data from mempool.space. This tool is for informational
          purposes only. Not financial advice.
        </p>
      </div>
    </div>
  );
}
