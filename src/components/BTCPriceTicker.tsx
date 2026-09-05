import type { BTCPrice } from "@/lib/crypto";
import type { Lang } from "@/lib/i18n";

interface BTCPriceTickerProps {
  price: BTCPrice;
  label: string;
  lang?: string;
}

const CURRENCY_CONFIG: {
  key: keyof BTCPrice;
  symbol: string;
  label: string;
}[] = [
  { key: "usd", symbol: "$", label: "USD" },
  { key: "eur", symbol: "€", label: "EUR" },
  { key: "gbp", symbol: "£", label: "GBP" },
  { key: "pkr", symbol: "₨", label: "PKR" },
  { key: "inr", symbol: "₹", label: "INR" },
  { key: "aed", symbol: "د.إ", label: "AED" },
];

function formatPrice(value: number, symbol: string): string {
  if (value >= 1_000_000) {
    return `${symbol}${(value / 1_000_000).toFixed(2)}M`;
  }
  if (value >= 1_000) {
    return `${symbol}${value.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
  }
  return `${symbol}${value.toFixed(2)}`;
}

export default function BTCPriceTicker({ price, label, lang }: BTCPriceTickerProps) {
  return (
    <div className="border-y border-[var(--card-border)] bg-[var(--card)]">
      <div className="mx-auto max-w-7xl px-4 py-3">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {/* Label */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--success)] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--success)]" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              {label}
            </span>
          </div>

          {/* Prices */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {CURRENCY_CONFIG.map(({ key, symbol, label: cLabel }) => (
              <div key={key} className="flex items-baseline gap-1.5">
                <span className="text-[11px] text-[var(--muted)]">{cLabel}</span>
                <span className="font-mono text-sm font-semibold text-[var(--foreground)]">
                  {formatPrice(price[key], symbol)}
                </span>
              </div>
            ))}
          </div>

          {/* Live badge */}
          <div className="ms-auto shrink-0">
            <span className="rounded-full border border-[var(--card-border)] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-[var(--muted)]">
              {lang === "ar" ? "مباشر · تحديث كل دقيقة" : lang === "zh" ? "实时 · 1分钟缓存" : lang === "ko" ? "실시간 · 1분 캐시" : lang === "ja" ? "リアルタイム · キャッシュ1分" : lang === "vi" ? "Trực tiếp · Cache 1 phút" : lang === "uk" ? "Онлайн · Кеш 1 хв" : lang === "ru" ? "Онлайн · Кэш 1 мин" : lang === "id" ? "Live · 1 min cache" : lang === "ro" ? "Live · 1 min cache" : lang === "sv" ? "Live · 1 min cache" : lang === "tr" ? "Canlı · 1 dk önbellek" : lang === "pl" ? "Na Żywo · Cache 1 min" : lang === "nl" ? "Live · 1 min cache" : lang === "it" ? "Dal Vivo · Cache 1 min" : lang === "pt" ? "Ao Vivo · Cache 1 min" : lang === "fr" ? "En direct · Cache 1 min" : lang === "es" ? "En Vivo · Caché 1 min" : lang === "de" ? "Live · 1 Min. Cache" : "Live · 1 min cache"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}