import os

dirZh = "src/app/zh"
dirZhTools = "src/app/zh/gongju"
dirZhAbout = "src/app/zh/guanyu-women"
dirZhPrivacy = "src/app/zh/yinsi-zhengce"
dirZhTerms = "src/app/zh/fuwu-tiaokuan"

for d in [dirZh, dirZhTools, dirZhAbout, dirZhPrivacy, dirZhTerms]:
    os.makedirs(d, exist_ok=True)

# 1. Home Page: src/app/zh/page.tsx
homeZh = '''import type { Metadata } from "next";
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
      <div className="border-y border-[var(--card-border)] bg-[var(--card)]/50 py-3">
        <div className="mx-auto max-w-7xl px-4">
          <BTCPriceTicker initialPrice={btcPrice} lang="zh" />
        </div>
      </div>

      {/* ── Market Analysis Dashboard ─────────────────────────── */}
      <section className="mx-auto w-full max-w-7xl px-4 py-8">
        <BTCAnalysisDashboard initialPrice={btcPrice} lang="zh" />
      </section>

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
'''

# 2. Tools Catalog Page: src/app/zh/gongju/page.tsx
toolsZh = '''import type { Metadata } from "next";
import ToolsGridZh from "@/components/ToolsGridZh";
import AdBanner from "@/components/AdBanner";
import Link from "next/link";

export const metadata: Metadata = {
  title: "全部比特币与加密货币工具库 (35+款) — 免费计算器与行情模型 | BTCCO",
  description:
    "浏览全部35款专业级加密货币在线工具：收益率测算、DCA定投对比、爆仓强平价计算、聪与法币换算、挖矿收益及彩虹图估值。无需注册，100%免费。",
  alternates: {
    canonical: "https://btcco.online/zh/gongju",
    languages: {
      en: "https://btcco.online/tools",
      es: "https://btcco.online/es/herramientas",
      de: "https://btcco.online/de/werkzeuge",
      fr: "https://btcco.online/fr/outils",
      pt: "https://btcco.online/pt/ferramentas",
      it: "https://btcco.online/it/strumenti",
      nl: "https://btcco.online/nl/tools",
      pl: "https://btcco.online/pl/narzedzia",
      tr: "https://btcco.online/tr/araclar",
      sv: "https://btcco.online/sv/verktyg",
      ro: "https://btcco.online/ro/instrumente",
      id: "https://btcco.online/id/alat",
      ru: "https://btcco.online/ru/instrumenty",
      uk: "https://btcco.online/uk/instrumenty",
      vi: "https://btcco.online/vi/cong-cu",
      ja: "https://btcco.online/ja/tsuru",
      ko: "https://btcco.online/ko/dogu",
      zh: "https://btcco.online/zh/gongju",
      "x-default": "https://btcco.online/tools",
    },
  },
  openGraph: {
    title: "全部比特币与加密货币工具库 (35+款) — BTCCO",
    description:
      "35款免费专业级加密工具：收益计算、DCA定投模拟、强平爆仓测算、聪与法币换算、挖矿收益与链上费率分析。",
    url: "https://btcco.online/zh/gongju",
    siteName: "BTCCO",
    type: "website",
    locale: "zh_CN",
  },
  twitter: {
    card: "summary_large_image",
    title: "全部比特币与加密货币工具库 (35+款) — BTCCO",
    description:
      "35款免费专业级加密工具：收益计算、DCA定投模拟、强平爆仓测算、聪与法币换算、挖矿收益与链上费率分析。",
  },
};

export default function ToolsPageZh() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10">
      {/* ── Breadcrumb ────────────────────────────────────────── */}
      <nav className="mb-6 flex items-center gap-2 text-xs text-[var(--muted)]">
        <Link href="/zh" className="hover:text-[var(--accent)] transition-colors">
          首页
        </Link>
        <span>/</span>
        <span className="text-[var(--foreground)]">工具库</span>
      </nav>

      {/* ── Header ────────────────────────────────────────────── */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-[var(--foreground)]">
          全部比特币与加密货币工具
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
          我们开发了35款专为长期持币者(HODLer)、定投策略执行者及活跃交易员设计的免费工具。无需注册登录，零数据上传，即可享受极致流畅的量化分析体验。
        </p>
      </div>

      {/* ── Top Ad ────────────────────────────────────────────── */}
      <div className="mb-8">
        <AdBanner slot="horizontal" />
      </div>

      {/* ── Tools Grid ────────────────────────────────────────── */}
      <ToolsGridZh />

      {/* ── Bottom Ad ─────────────────────────────────────────── */}
      <div className="mt-12">
        <AdBanner slot="horizontal" />
      </div>
    </div>
  );
}
'''

# 3. About Us: src/app/zh/guanyu-women/page.tsx
aboutZh = '''import type { Metadata } from "next";
import Link from "next/link";
import AdBanner from "@/components/AdBanner";

export const metadata: Metadata = {
  title: "关于我们 — BTCCO 团队与免费加密工具愿景",
  description:
    "了解 BTCCO.online 背后的使命：由拥有14年Web工程与量化交易经验的专家 Jawad JD 发起，致力于为全球加密货币投资者提供客观、透明、永久免费且保护隐私的专业分析工具。",
  alternates: {
    canonical: "https://btcco.online/zh/guanyu-women",
    languages: {
      en: "https://btcco.online/about",
      es: "https://btcco.online/es/sobre-nosotros",
      de: "https://btcco.online/de/ueber-uns",
      fr: "https://btcco.online/fr/a-propos",
      pt: "https://btcco.online/pt/sobre-nos",
      it: "https://btcco.online/it/chi-siamo",
      nl: "https://btcco.online/nl/over-ons",
      pl: "https://btcco.online/pl/o-nas",
      tr: "https://btcco.online/tr/hakkimizda",
      sv: "https://btcco.online/sv/om-oss",
      ro: "https://btcco.online/ro/despre-noi",
      id: "https://btcco.online/id/tentang-kami",
      ru: "https://btcco.online/ru/o-nas",
      uk: "https://btcco.online/uk/pro-nas",
      vi: "https://btcco.online/vi/ve-chung-toi",
      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",
      ko: "https://btcco.online/ko/hoesa-sogae",
      zh: "https://btcco.online/zh/guanyu-women",
      "x-default": "https://btcco.online/about",
    },
  },
  openGraph: {
    title: "关于我们 — BTCCO 团队与免费加密工具愿景",
    description:
      "由资深工程师与交易员 Jawad JD 倾力打造的免费加密货币量化工具平台，恪守零追踪与本地计算原则。",
    url: "https://btcco.online/zh/guanyu-women",
    siteName: "BTCCO",
    type: "website",
    locale: "zh_CN",
  },
  twitter: {
    card: "summary_large_image",
    title: "关于我们 — BTCCO 团队与免费加密工具愿景",
    description:
      "由资深工程师与交易员 Jawad JD 倾力打造的免费加密货币量化工具平台，恪守零追踪与本地计算原则。",
  },
};

export default function AboutPageZh() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12">
      {/* ── Breadcrumb ────────────────────────────────────────── */}
      <nav className="mb-6 flex items-center gap-2 text-xs text-[var(--muted)]">
        <Link href="/zh" className="hover:text-[var(--accent)] transition-colors">
          首页
        </Link>
        <span>/</span>
        <span className="text-[var(--foreground)]">关于我们</span>
      </nav>

      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-[var(--foreground)] mb-6">
        关于 BTCCO
      </h1>

      <div className="prose prose-invert max-w-none text-sm leading-relaxed text-[var(--muted)] space-y-6">
        <p className="text-base leading-relaxed text-[var(--foreground)]">
          <strong>BTCCO.online</strong> 是一个独立的全球加密货币量化分析平台，旨在打破机构与普通散户之间的信息不对称，为每一位数字资产参与者提供完全免费、无广告干扰、无需绑卡的高精度计算工具。
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-4">
          我们的核心使命
        </h2>
        <p>
          在当今加密市场中，许多所谓“免费”工具不仅充斥着复杂的注册门槛，甚至强制要求用户授权 Web3 钱包签名，暗中搜集用户的持仓信息与财务隐私。BTCCO 坚决反对这一行业弊端。我们坚信：<strong>最纯粹的金融计算工具应当像物理计算器一样值得信赖——无需联网账户，所有运算均在用户本地前端执行，绝不窃取用户的一分一毫数据。</strong>
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-4">
          创始人背景
        </h2>
        <p>
          BTCCO 由资深软件工程师、拥有14年搜索引擎与网络架构经验的专业人士 <strong>Jawad JD</strong> 主导设计并独立开发。作为经历过多轮比特币牛熊周期的早期参与者，Jawad 深知加密资产剧烈波动中“情绪化决策”的巨大危害。因此，他将现代量化金融工程理论、订单簿微观结构以及精准的手续费算法整合为 35 款开箱即用的轻量级工具，帮助全球投资者克服人性贪婪与恐惧。
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-4">
          我们的三大原则
        </h2>
        <div className="space-y-3">
          <div className="p-4 rounded-lg border border-[var(--card-border)] bg-[var(--card)]">
            <strong className="text-[var(--foreground)] block mb-1">1. 极致保护隐私 (Privacy First)</strong>
            <span>我们不提供账号注册入口，也不设置任何用户数据库。无论您在收益计算器中输入的是 100 美元还是 10,000,000 美元，数据仅在您当前浏览器的内存中瞬时流转，页面关闭即彻底消失。</span>
          </div>
          <div className="p-4 rounded-lg border border-[var(--card-border)] bg-[var(--card)]">
            <strong className="text-[var(--foreground)] block mb-1">2. 严谨客观的数学模型 (Mathematical Rigor)</strong>
            <span>杜绝夸大其词的浮夸收益预测。所有工具均严格计入交易所阶梯费率、资金费率、点差滑点等摩擦损耗，呈现最真实的资本回报率。</span>
          </div>
          <div className="p-4 rounded-lg border border-[var(--card-border)] bg-[var(--card)]">
            <strong className="text-[var(--foreground)] block mb-1">3. 永久免费与公益初心 (100% Free Forever)</strong>
            <span>全站所有 35+ 款工具全部永久免费向公众开放，无付费解锁墙，无会员订阅套路。</span>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--card-border)]">
          <Link
            href="/zh/gongju"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            ← 前往探索 35+ 款免费工具
          </Link>
        </div>
      </div>

      <div className="mt-10">
        <AdBanner slot="horizontal" />
      </div>
    </div>
  );
}
'''

# 4. Privacy Policy: src/app/zh/yinsi-zhengce/page.tsx
privacyZh = '''import type { Metadata } from "next";
import Link from "next/link";
import AdBanner from "@/components/AdBanner";

export const metadata: Metadata = {
  title: "隐私政策 — BTCCO 本地计算与数据安全承诺",
  description:
    "详细了解 BTCCO.online 的数据保护与隐私标准：我们不收集、不存储、不传输您的财务输入数据与钱包信息。全站遵循GDPR和严苛的前端本地计算规范。",
  alternates: {
    canonical: "https://btcco.online/zh/yinsi-zhengce",
    languages: {
      en: "https://btcco.online/privacy",
      es: "https://btcco.online/es/privacidad",
      de: "https://btcco.online/de/datenschutz",
      fr: "https://btcco.online/fr/confidentialite",
      pt: "https://btcco.online/pt/privacidade",
      it: "https://btcco.online/it/privacy",
      nl: "https://btcco.online/nl/privacy",
      pl: "https://btcco.online/pl/prywatnosc",
      tr: "https://btcco.online/tr/gizlilik",
      sv: "https://btcco.online/sv/integritetspolicy",
      ro: "https://btcco.online/ro/politica-de-confidentialitate",
      id: "https://btcco.online/id/kebijakan-privasi",
      ru: "https://btcco.online/ru/politika-konfidencialnosti",
      uk: "https://btcco.online/uk/polityka-konfidentsiinosti",
      vi: "https://btcco.online/vi/chinh-sach-bao-mat",
      ja: "https://btcco.online/ja/puraibasi-porisi",
      ko: "https://btcco.online/ko/gaein-jeongbo-cheori-bangchim",
      zh: "https://btcco.online/zh/yinsi-zhengce",
      "x-default": "https://btcco.online/privacy",
    },
  },
  openGraph: {
    title: "隐私政策 — BTCCO 本地计算与数据安全承诺",
    description:
      "BTCCO 隐私政策：不收集财务输入、不存储钱包信息，百分之百前端本地运算。",
    url: "https://btcco.online/zh/yinsi-zhengce",
    siteName: "BTCCO",
    type: "website",
    locale: "zh_CN",
  },
  twitter: {
    card: "summary_large_image",
    title: "隐私政策 — BTCCO 本地计算与数据安全承诺",
    description:
      "BTCCO 隐私政策：不收集财务输入、不存储钱包信息，百分之百前端本地运算。",
  },
};

export default function PrivacyPageZh() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12">
      <nav className="mb-6 flex items-center gap-2 text-xs text-[var(--muted)]">
        <Link href="/zh" className="hover:text-[var(--accent)] transition-colors">
          首页
        </Link>
        <span>/</span>
        <span className="text-[var(--foreground)]">隐私政策</span>
      </nav>

      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-[var(--foreground)] mb-4">
        隐私保护政策
      </h1>
      <p className="text-xs text-[var(--muted)] mb-8">最后更新生效日期：2026年9月</p>

      <div className="prose prose-invert max-w-none text-sm leading-relaxed text-[var(--muted)] space-y-6">
        <p className="text-base text-[var(--foreground)]">
          欢迎访问 <strong>BTCCO.online</strong>（以下简称“本网站”或“我们”）。我们高度重视并严格保护每一位访问者的个人数字隐私。本隐私政策旨在向您说明本网站在您访问时处理相关信息的方式与准则。
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          1. 个人财务与输入数据：绝对本地化
        </h2>
        <p>
          本网站提供的全部计算工具、转换器及模拟器均采用纯前端技术架构（Client-side JavaScript）。这意味着：<strong>您在工具中输入的任何投资金额、买卖价格、杠杆倍数、持仓规模或收益目标，均仅存在于您本人的设备和浏览器内存中。</strong>我们的服务器不会记录、拦截、存储或转发您的任何财务数据。
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          2. 我们不收集的信息
        </h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>我们不要求也不提供任何形式的用户注册，因此不收集您的姓名、电话号码或电子邮件地址。</li>
          <li>我们绝不索取您的加密货币钱包助记词、私钥或要求进行任何形式的 Web3 钱包连接授权。</li>
          <li>我们不追踪您的个人身份或跨站财务行为。</li>
        </ul>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          3. 自动收集的匿名技术日志
        </h2>
        <p>
          与其他主流互联网服务相同，当您访问本网站时，我们的基础托管服务器（如 Cloudflare 或 Vercel）可能会自动记录标准网络请求信息，包括您的匿名 IP 地址、浏览器类型、语言偏好、引用页面以及请求时间戳。此类数据仅用于维护服务器安全、防止恶意 DDoS 攻击以及保障全网负载均衡，绝不与任何个人身份进行关联。
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          4. Cookie 与第三方广告展示
        </h2>
        <p>
          为了维持本网站的永久免费运营并支付高昂的服务器带宽费用，我们可能会与信誉良好的第三方广告合作伙伴（如 Google AdSense）合作投放合规广告。Google 等第三方可能会使用 Cookie（如 DoubleClick Cookie）根据用户之前的访问记录投放相关广告。您可以通过访问 Google 广告设置页面随时选择停用针对个人兴趣的广告 Cookie。
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          5. 外部链接说明
        </h2>
        <p>
          本网站可能包含指向第三方交易所或区块链浏览器的参考链接。我们对这些外部站点的隐私保护政策与运营规范不承担直接责任，建议您在访问外部站点时审阅其专属隐私声明。
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          6. 政策更新与联系我们
        </h2>
        <p>
          我们可能会根据法律法规的变化或系统功能的演进适时更新本政策。如有任何疑问或意见反馈，欢迎通过网站公开渠道与我们取得联系。
        </p>
      </div>

      <div className="mt-10">
        <AdBanner slot="horizontal" />
      </div>
    </div>
  );
}
'''

# 5. Terms of Service: src/app/zh/fuwu-tiaokuan/page.tsx
termsZh = '''import type { Metadata } from "next";
import Link from "next/link";
import AdBanner from "@/components/AdBanner";

export const metadata: Metadata = {
  title: "服务条款 — BTCCO 免责声明与使用条款",
  description:
    "阅读 BTCCO.online 的服务条款与法律免责声明：全站所有工具仅供个人研究与教育分析参考，严禁作为投资或财务建议。数字资产具有极高风险，请自主审慎决策。",
  alternates: {
    canonical: "https://btcco.online/zh/fuwu-tiaokuan",
    languages: {
      en: "https://btcco.online/terms",
      es: "https://btcco.online/es/terminos",
      de: "https://btcco.online/de/nutzungsbedingungen",
      fr: "https://btcco.online/fr/conditions",
      pt: "https://btcco.online/pt/termos",
      it: "https://btcco.online/it/termini",
      nl: "https://btcco.online/nl/voorwaarden",
      pl: "https://btcco.online/pl/regulamin",
      tr: "https://btcco.online/tr/kosullar",
      sv: "https://btcco.online/sv/anvandarvillkor",
      ro: "https://btcco.online/ro/termeni-si-conditii",
      id: "https://btcco.online/id/syarat-ketentuan",
      ru: "https://btcco.online/ru/usloviya-ispolzovaniya",
      uk: "https://btcco.online/uk/umovy-vykorystannya",
      vi: "https://btcco.online/vi/dieu-khoan-su-dung",
      ja: "https://btcco.online/ja/riyou-kiyaku",
      ko: "https://btcco.online/ko/iyong-yakgwan",
      zh: "https://btcco.online/zh/fuwu-tiaokuan",
      "x-default": "https://btcco.online/terms",
    },
  },
  openGraph: {
    title: "服务条款 — BTCCO 免责声明与使用条款",
    description:
      "BTCCO 官方服务条款与法律免责声明：非金融建议，仅供教育与策略模拟使用。",
    url: "https://btcco.online/zh/fuwu-tiaokuan",
    siteName: "BTCCO",
    type: "website",
    locale: "zh_CN",
  },
  twitter: {
    card: "summary_large_image",
    title: "服务条款 — BTCCO 免责声明与使用条款",
    description:
      "BTCCO 官方服务条款与法律免责声明：非金融建议，仅供教育与策略模拟使用。",
  },
};

export default function TermsPageZh() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12">
      <nav className="mb-6 flex items-center gap-2 text-xs text-[var(--muted)]">
        <Link href="/zh" className="hover:text-[var(--accent)] transition-colors">
          首页
        </Link>
        <span>/</span>
        <span className="text-[var(--foreground)]">服务条款</span>
      </nav>

      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-[var(--foreground)] mb-4">
        服务条款与免责声明
      </h1>
      <p className="text-xs text-[var(--muted)] mb-8">最后更新生效日期：2026年9月</p>

      <div className="prose prose-invert max-w-none text-sm leading-relaxed text-[var(--muted)] space-y-6">
        <p className="text-base text-[var(--foreground)]">
          访问或使用 <strong>BTCCO.online</strong>（以下简称“本网站”）即表示您已充分阅读、理解并同意受本服务条款与免责声明的约束。如果您不同意本条款的任何部分，请立即停止使用本网站。
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          1. 非金融与投资建议声明 (No Financial Advice)
        </h2>
        <div className="p-4 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/5 text-[var(--foreground)]">
          <strong>重要提示：</strong>本网站提供的所有内容、计算工具、换算器、行情图表、文章及数据分析结果，<strong>仅供一般性信息参考与数学学习研究之用，在任何情况下均不构成亦不得被视为任何形式的金融、投资、法律、税务或资产配置建议。</strong>
        </div>
        <p>
          加密货币属于极高波动性、高风险的数字资产。市场可能在极短时间内出现剧烈下跌乃至资本全损。您在进行任何买入、卖出、杠杆合约或质押操作之前，必须进行全面独立的尽职调查（DYOR），并视需要咨询持有法定牌照的独立财务顾问。
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          2. 计算准确性与数据延迟免责
        </h2>
        <p>
          本网站全力以赴确保所采用数学公式的逻辑严谨性，并通过主流权威公开 API 获取实时市场价格。然而，由于网络波动、API 缓存更新频次或不可抗力技术原因，计算结果可能与特定交易所的撮合成交价或最终链上结算手续费存在微小偏差。<strong>BTCCO 明确声明：不对任何计算结果的绝对精准度、时效性或完整性作任何明示或暗示的担保。</strong>
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          3. 责任限制 (Limitation of Liability)
        </h2>
        <p>
          在法律允许的最大范围内，BTCCO 及其开发者、贡献者对任何因使用或无法使用本网站工具而产生的直接、间接、附带、惩罚性或后果性损失（包括但不限于投资亏损、强平爆仓、滑点亏损或预期收益落空）概不承担任何民事赔偿责任。
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          4. 知识产权与合法使用守则
        </h2>
        <p>
          本网站的整体代码架构、UI 设计、品牌标识及原创教育指南均受国际知识产权法保护。用户被授予免费的个人非商业性访问权。严禁通过自动化抓取程序对本网站进行恶意爬取、高频攻击或反向工程。
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          5. 条款修改权利
        </h2>
        <p>
          BTCCO 保留随时根据实际运营需求修订本条款的权利。修改后的条款一旦公布在网站上即刻生效。继续使用本网站即视为您接受修改后的全部内容。
        </p>
      </div>

      <div className="mt-10">
        <AdBanner slot="horizontal" />
      </div>
    </div>
  );
}
'''

with open("src/app/zh/page.tsx", "w", encoding="utf-8") as f:
    f.write(homeZh)
print("Created src/app/zh/page.tsx")

with open("src/app/zh/gongju/page.tsx", "w", encoding="utf-8") as f:
    f.write(toolsZh)
print("Created src/app/zh/gongju/page.tsx")

with open("src/app/zh/guanyu-women/page.tsx", "w", encoding="utf-8") as f:
    f.write(aboutZh)
print("Created src/app/zh/guanyu-women/page.tsx")

with open("src/app/zh/yinsi-zhengce/page.tsx", "w", encoding="utf-8") as f:
    f.write(privacyZh)
print("Created src/app/zh/yinsi-zhengce/page.tsx")

with open("src/app/zh/fuwu-tiaokuan/page.tsx", "w", encoding="utf-8") as f:
    f.write(termsZh)
print("Created src/app/zh/fuwu-tiaokuan/page.tsx")

print("All 5 Chinese core pages created successfully!")
