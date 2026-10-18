"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";

const COINS = [
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin", emoji: "₿" },
  { id: "ethereum", symbol: "ETH", name: "Ethereum", emoji: "Ξ" },
  { id: "solana", symbol: "SOL", name: "Solana", emoji: "◎" },
  { id: "binancecoin", symbol: "BNB", name: "BNB", emoji: "🔶" },
  { id: "cardano", symbol: "ADA", name: "Cardano", emoji: "₳" },
];

export default function CalculadoraПрибутокsBitcoinClient() {
  const [coinId, setCoinId] = useState("bitcoin");
  const [buyPrice, setBuyPrice] = useState("30000");
  const [sellPrice, setSellPrice] = useState("65000");
  const [investment, setInvestment] = useState("1000");
  const [investFee, setInvestFee] = useState("0.1");
  const [exitFee, setExitFee] = useState("0.1");
  const [livePrice, setLivePrice] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedCoin = COINS.find(c => c.id === coinId) ?? COINS[0];

  const fetchLivePrice = useCallback(async (id: string) => {
    try {
      const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${id}&vs_currencies=usd`);
      const json = await res.json();
      setLivePrice(json[id]?.usd ?? null);
    } catch { /* ignore */ }
  }, []);

  useEffect(() => { fetchLivePrice(coinId); }, [fetchLivePrice, coinId]);

  const buy = parseFloat(buyPrice) || 1;
  const sell = parseFloat(sellPrice) || 0;
  const invest = parseFloat(investment) || 0;
  const entryFee = parseFloat(investFee) || 0;
  const exitFeeVal = parseFloat(exitFee) || 0;

  const entryFeeAmount = invest * (entryFee / 100);
  const netInvest = invest - entryFeeAmount;
  const cryptoBought = netInvest / buy;
  const grossSell = cryptoBought * sell;
  const exitFeeAmount = grossSell * (exitFeeVal / 100);
  const netSell = grossSell - exitFeeAmount;
  const profitLoss = netSell - invest;
  const roi = invest > 0 ? (profitLoss / invest) * 100 : 0;
  const multiple = invest > 0 ? netSell / invest : 0;
  const totalFees = entryFeeAmount + exitFeeAmount;
  const breakEvenPrice = (invest / ((netInvest / buy) * (1 - exitFeeVal / 100)));
  const isProfit = profitLoss >= 0;

  const fmt = (n: number) => n.toLocaleString("es-ES", { maximumFractionDigits: 2, minimumFractionDigits: 2 });

  const handleПоділитися = () => {
    const url = new URL(window.location.href);
    url.searchParams.set("coin", coinId);
    url.searchParams.set("buy", buyPrice);
    url.searchParams.set("sell", sellPrice);
    url.searchParams.set("inv", investment);
    navigator.clipboard.writeText(url.toString()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
      </div>
    </div>
  );
}
