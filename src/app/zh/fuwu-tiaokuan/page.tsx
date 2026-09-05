import type { Metadata } from "next";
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
      ar: "https://btcco.online/ar/shurut-al-khidmah",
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
