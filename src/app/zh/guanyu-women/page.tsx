import type { Metadata } from "next";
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
      ar: "https://btcco.online/ar/man-nahnu",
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
