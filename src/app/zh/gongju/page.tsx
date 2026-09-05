import type { Metadata } from "next";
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
      ar: "https://btcco.online/ar/adawat",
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
