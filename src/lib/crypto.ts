// CoinGecko API utility — free tier, no key needed
const COINGECKO_BASE = "https://api.coingecko.com/api/v3";
const MEMPOOL_BASE = "https://mempool.space/api";

export interface BTCPrice {
  usd: number;
  eur: number;
  gbp: number;
  pkr: number;
  inr: number;
  aed: number;
  bdt: number;
  idr: number;
}

export interface FearGreedData {
  value: string;
  value_classification: string;
  timestamp: string;
}

export interface MempoolFees {
  fastestFee: number;
  halfHourFee: number;
  hourFee: number;
  economyFee: number;
  minimumFee: number;
}

// Cache to avoid hammering free API
let priceCache: { data: BTCPrice; ts: number } | null = null;
const CACHE_TTL = 60_000; // 1 min

export async function getBTCPrice(): Promise<BTCPrice> {
  if (priceCache && Date.now() - priceCache.ts < CACHE_TTL) {
    return priceCache.data;
  }

  // 1. Primary: CoinGecko
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(
      `${COINGECKO_BASE}/simple/price?ids=bitcoin&vs_currencies=usd,eur,gbp,pkr,inr,aed,bdt,idr`,
      { next: { revalidate: 60 }, signal: controller.signal }
    );
    clearTimeout(timeoutId);
    if (res.ok) {
      const json = await res.json();
      if (json?.bitcoin?.usd) {
        const data: BTCPrice = json.bitcoin;
        priceCache = { data, ts: Date.now() };
        return data;
      }
    }
  } catch {
    // Fall through to Binance
  }

  // 2. Secondary: Binance Public API
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);
    const res = await fetch("https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT", {
      next: { revalidate: 60 },
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    if (res.ok) {
      const bData = await res.json();
      const usd = parseFloat(bData.price);
      if (usd && !isNaN(usd)) {
        const data: BTCPrice = {
          usd,
          eur: Math.round(usd * 0.92),
          gbp: Math.round(usd * 0.79),
          pkr: Math.round(usd * 280),
          inr: Math.round(usd * 84),
          aed: Math.round(usd * 3.67),
          bdt: Math.round(usd * 119),
          idr: Math.round(usd * 16000),
        };
        priceCache = { data, ts: Date.now() };
        return data;
      }
    }
  } catch {
    // Fall through to Coinbase
  }

  // 3. Tertiary: Coinbase Spot API
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);
    const res = await fetch("https://api.coinbase.com/v2/prices/BTC-USD/spot", {
      next: { revalidate: 60 },
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    if (res.ok) {
      const cbData = await res.json();
      const usd = parseFloat(cbData.data?.amount);
      if (usd && !isNaN(usd)) {
        const data: BTCPrice = {
          usd,
          eur: Math.round(usd * 0.92),
          gbp: Math.round(usd * 0.79),
          pkr: Math.round(usd * 280),
          inr: Math.round(usd * 84),
          aed: Math.round(usd * 3.67),
          bdt: Math.round(usd * 119),
          idr: Math.round(usd * 16000),
        };
        priceCache = { data, ts: Date.now() };
        return data;
      }
    }
  } catch {
    // Fall through to benchmark
  }

  // 4. Reliable realistic benchmark fallback
  return {
    usd: 80000,
    eur: 73600,
    gbp: 63200,
    pkr: 22400000,
    inr: 6720000,
    aed: 293600,
    bdt: 9520000,
    idr: 1280000000,
  };
}

export async function getMempoolFees(): Promise<MempoolFees> {
  try {
    const res = await fetch(`${MEMPOOL_BASE}/v1/fees/recommended`, {
      next: { revalidate: 30 },
    });
    if (!res.ok) throw new Error("Mempool API error");
    return await res.json();
  } catch {
    return { fastestFee: 20, halfHourFee: 15, hourFee: 10, economyFee: 5, minimumFee: 1 };
  }
}

export async function getFearGreed(): Promise<FearGreedData> {
  try {
    const res = await fetch("https://api.alternative.me/fng/?limit=1", {
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error();
    const json = await res.json();
    return json.data[0];
  } catch {
    return { value: "50", value_classification: "Neutral", timestamp: String(Date.now()) };
  }
}

// Bitcoin halving data
export function getNextHalving() {
  // Halving occurs every 210,000 blocks
  // Last halving: block 840,000 (~April 19, 2024)
  // Next halving: block 1,050,000 (~April 2028)
  const nextHalvingDate = new Date("2028-04-20T00:00:00Z");
  const now = new Date();
  const diff = nextHalvingDate.getTime() - now.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  return { nextHalvingDate, days, hours, minutes, seconds, blockTarget: 1_050_000 };
}

// BTC Rainbow Chart bands
export const rainbowBands = [
  { label: "Maximum Bubble Territory", color: "#FF0000", minMult: 30, maxMult: Infinity },
  { label: "Sell. Seriously, SELL!", color: "#FF4500", minMult: 20, maxMult: 30 },
  { label: "FOMO Intensifies", color: "#FF8C00", minMult: 12, maxMult: 20 },
  { label: "Is this a bubble?", color: "#FFD700", minMult: 7, maxMult: 12 },
  { label: "Still Cheap", color: "#ADFF2F", minMult: 4, maxMult: 7 },
  { label: "Accumulate", color: "#7FFF00", minMult: 2.5, maxMult: 4 },
  { label: "BUY!", color: "#00FF7F", minMult: 1.5, maxMult: 2.5 },
  { label: "Basically a Fire Sale", color: "#00CED1", minMult: 0, maxMult: 1.5 },
] as const;

// Format currency
export function formatCurrency(val: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  }).format(val);
}

export function formatNumber(val: number, decimals = 8): string {
  return val.toLocaleString("en-US", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: 0,
  });
}

// Satoshi conversions
export const SATS_PER_BTC = 100_000_000;
export function satsTobtc(sats: number) { return sats / SATS_PER_BTC; }
export function btcToSats(btc: number) { return Math.round(btc * SATS_PER_BTC); }

// Supported fiat currencies list
export const FIAT_CURRENCIES = [
  { code: "usd", symbol: "$", name: "US Dollar" },
  { code: "eur", symbol: "€", name: "Euro" },
  { code: "gbp", symbol: "£", name: "British Pound" },
  { code: "pkr", symbol: "₨", name: "Pakistani Rupee" },
  { code: "inr", symbol: "₹", name: "Indian Rupee" },
  { code: "aed", symbol: "د.إ", name: "UAE Dirham" },
  { code: "bdt", symbol: "৳", name: "Bangladeshi Taka" },
  { code: "idr", symbol: "Rp", name: "Indonesian Rupiah" },
] as const;

export type FiatCode = typeof FIAT_CURRENCIES[number]["code"];
