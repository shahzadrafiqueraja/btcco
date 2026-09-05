import type { Metadata } from "next";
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
      ar: "https://btcco.online/ar/siyasat-al-khususiyah",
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
