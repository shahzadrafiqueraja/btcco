import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import ToolsGridZh from "@/components/ToolsGridZh";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BTCCO — 免费比特币计算器与加密货币行情量化分析工具",
  description:
    "全额扣除交易所手续费的净收益计算器、DCA定投复利模拟器、聪(Satoshi)-人民币/港币换算器、矿机挖矿收益及恐慌贪婪情绪指数。无需注册，100%永久免费。",
  alternates: {
    canonical: "https://btcco.online/zh",
    languages: {
      en: "https://btcco.online",
      es: "https://btcco.online/es",
      de: "https://btcco.online/de",
      fr: "https://btcco.online/fr",
      pt: "https://btcco.online/pt",
      it: "https://btcco.online/it",
      nl: "https://btcco.online/nl",
      pl: "https://btcco.online/pl",
      tr: "https://btcco.online/tr",
      sv: "https://btcco.online/sv",
      ro: "https://btcco.online/ro",
      id: "https://btcco.online/id",
      ru: "https://btcco.online/ru",
      uk: "https://btcco.online/uk",
      vi: "https://btcco.online/vi",
      ja: "https://btcco.online/ja",
      ko: "https://btcco.online/ko",
      zh: "https://btcco.online/zh",
      ar: "https://btcco.online/ar",
      "x-default": "https://btcco.online",
    },
  },
  openGraph: {
    title: "BTCCO — 免费比特币计算器与加密货币行情量化分析工具",
    description:
      "全套免费比特币量化工具：净收益率精准计算、DCA定投模拟对比、聪与法定货币实时互转、全网实时行情看板。",
    url: "https://btcco.online/zh",
    siteName: "BTCCO",
    type: "website",
    locale: "zh_CN",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — 免费比特币计算器与加密货币行情量化分析工具",
    description:
      "专业级比特币在线计算工具：净收益测算、DCA定投模拟、聪与法币实时互转。",
  },
};

export default async function HomePageZh() {
  const btcPrice = await getBTCPrice();

  return (
    <div className="flex flex-col">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden px-4 pt-16 pb-10 sm:pt-24 sm:pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
        >
          <div
            className="h-96 w-96 rounded-full opacity-10 blur-3xl"
            style={{ backgroundColor: "var(--accent)" }}
          />
        </div>

        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--card-border)] bg-[var(--card)] px-3.5 py-1 text-xs font-medium text-[var(--accent)]">
            <span>⚡</span>
            <span>35+ 款完全免费的专业比特币与加密货币量化工具</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[var(--foreground)]">
            为每位投资者打造的{" "}
            <span
              className="bg-gradient-to-r from-[#f7931a] to-[#ffc043] bg-clip-text text-transparent"
            >
              免费比特币
            </span>{" "}
            量化工具库
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg text-[var(--muted)]">
            严格扣除交易所挂单与吃单手续费的真实净收益核算、定期定额DCA复利模拟、聪(Satoshi)与全球法币实时兑换、矿机算力与挖矿电费收益测算，以严谨数学模型助您科学决策。无需注册，即开即用。
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/zh/gongju"
              className="rounded-xl px-6 py-3 text-sm font-bold text-[#0d1117] transition-all hover:opacity-90 shadow-lg"
              style={{ backgroundColor: "var(--accent)" }}
            >
              探索全部工具 →
            </Link>
            <Link
              href="/zh/gongju/bitcoin-shouyi-jisuanqi"
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              💰 收益计算器
            </Link>
          </div>
        </div>
      </section>

      {/* ── Price Ticker ────────────────────────────────────────── */}
      {/* ── Price Ticker ────────────────────────────────────────── */}
      <BTCPriceTicker price={btcPrice} label="比特币实时行情价格" lang="zh" />

      {/* ── Technical Analysis Dashboard ────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <BTCAnalysisDashboard lang="zh" />
      </div>

      {/* ── Top Ad ────────────────────────────────────────────── */}
      <div className="mx-auto w-full max-w-7xl px-4 py-2">
        <AdBanner slot="horizontal" />
      </div>

      {/* ── Tools Grid ────────────────────────────────────────── */}
      <section className="mx-auto w-full max-w-7xl px-4 py-10">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[var(--foreground)]">
            精选加密货币工具
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            涵盖投资收益计算、市场情绪指标、区块链单位换算以及高级量化交易工具
          </p>
        </div>

        <ToolsGridZh />
      </section>

      {/* ── Educational Section ────────────────────────────────── */}
      <section className="border-t border-[var(--card-border)] bg-[var(--card)]/30 py-16 px-4">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[var(--foreground)] text-center mb-8">
            为什么理性投资者选择 BTCCO 进行量化分析？
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
              <div className="text-2xl mb-3">🛡️</div>
              <h3 className="text-base font-bold text-[var(--foreground)] mb-2">零隐私泄露风险</h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                无需连接 Web3 钱包，无需注册账号或提供邮箱。所有数学公式均在您的本地浏览器前端独立执行，绝不向任何第三方服务器上传您的资产数据。
              </p>
            </div>

            <div className="p-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
              <div className="text-2xl mb-3">⚡</div>
              <h3 className="text-base font-bold text-[var(--foreground)] mb-2">严谨的扣费算法</h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                与只显示名义毛利的简易工具不同，BTCCO 的计算器内置主流交易所挂单(Maker)、吃单(Taker)及网络矿工费滑点模型，呈现真实的到手净利润。
              </p>
            </div>

            <div className="p-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
              <div className="text-2xl mb-3">📊</div>
              <h3 className="text-base font-bold text-[var(--foreground)] mb-2">前沿量化模型支撑</h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                整合对数回归彩虹图、Stock-to-Flow稀缺性模型、减半供需冲击预测以及动态强平爆仓模型，为个人投资者提供机构级的决策参照。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Bottom Ad ─────────────────────────────────────────── */}
      <div className="mx-auto w-full max-w-7xl px-4 py-6">
        <AdBanner slot="horizontal" />
      </div>
    </div>
  );
}
