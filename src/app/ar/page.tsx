import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import ToolsGridAr from "@/components/ToolsGridAr";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BTCCO — حاسبات بيتكوين كمية وأدوات تحليل مشاعر وسوق العملات المشفرة مجاناً",
  description:
    "مجموعة متكاملة من أدوات البيتكوين المجانية: حاسبة الأرباح الصافية بعد خصم الرسوم، محاكي الاستثمار الدوري DCA، محول الساتوشي إلى دولار وعملات، حاسبة ربحية التعدين ومؤشر الخوف والجشع. بدون تسجيل، مجانية 100%.",
  alternates: {
    canonical: "https://btcco.online/ar",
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
    title: "BTCCO — حاسبات بيتكوين كمية وأدوات تحليل مشاعر وسوق العملات المشفرة مجاناً",
    description:
      "أدوات مالية وكمية احترافية للبيتكوين: احتساب الأرباح الصافية بدقة، محاكاة الاستثمار التراكمي، تحويل الساتوشي، ولوحة إشارات فنية مباشرة.",
    url: "https://btcco.online/ar",
    siteName: "BTCCO",
    type: "website",
    locale: "ar_AE",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — حاسبات بيتكوين كمية وأدوات تحليل مشاعر وسوق العملات المشفرة مجاناً",
    description:
      "أدوات مالية احترافية للبيتكوين بدون تسجيل: حاسبة الأرباح، DCA، محول الساتوشي، وحاسبة التعدين.",
  },
};

export default async function HomePageAr() {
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
            <span>أكثر من 35 أداة وحاسبة مالية وكمية مجانية للبيتكوين بالكامل</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[var(--foreground)]">
            أدوات وحاسبات{" "}
            <span
              className="bg-gradient-to-r from-[#f7931a] to-[#ffc043] bg-clip-text text-transparent"
            >
              البيتكوين المجانية
            </span>{" "}
            لكل مستثمر ومتداول
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg text-[var(--muted)]">
            احسب أرباحك الصافية بعد خصم عمولات منصات التداول، حاكِ استراتيجيات الاستثمار التراكمي الدوري (DCA)، حوّل الساتوشي إلى دولارات وعملات خليجية وعالمية، وقس أرباح تعدين البيتكوين بدقة رياضية صارمة. بدون تسجيل ودون الحاجة لربط محفظتك.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/ar/adawat"
              className="rounded-xl px-6 py-3 text-sm font-bold text-[#0d1117] transition-all hover:opacity-90 shadow-lg"
              style={{ backgroundColor: "var(--accent)" }}
            >
              استكشف جميع الأدوات ←
            </Link>
            <Link
              href="/ar/adawat/hasibat-arbaha-bitcoin"
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              💰 حاسبة الأرباح
            </Link>
          </div>
        </div>
      </section>

      {/* ── Price Ticker ────────────────────────────────────────── */}
      <div className="border-y border-[var(--card-border)] bg-[var(--card)]/50 py-3">
        <div className="mx-auto max-w-7xl px-4">
          <BTCPriceTicker price={btcPrice} label="سعر البيتكوين المباشر" lang="ar" />
        </div>
      </div>

      {/* ── Market Analysis Dashboard ─────────────────────────── */}
      <section className="mx-auto w-full max-w-7xl px-4 py-8">
        <BTCAnalysisDashboard lang="ar" />
      </section>

      {/* ── Top Ad ────────────────────────────────────────────── */}
      <div className="mx-auto w-full max-w-7xl px-4 py-2">
        <AdBanner slot="top" />
      </div>

      {/* ── Tools Grid ────────────────────────────────────────── */}
      <section className="mx-auto w-full max-w-7xl px-4 py-10">
        <div className="mb-8 text-right">
          <h2 className="text-2xl font-bold text-[var(--foreground)]">
            أبرز أدوات وحاسبات البيتكوين
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            حاسبات أرباح واستثمار دوري، مؤشرات المعنويات وسيكولوجية السوق، ومحولات الوحدات المشفرة
          </p>
        </div>

        <ToolsGridAr />
      </section>

      {/* ── Educational Section ────────────────────────────────── */}
      <section className="border-t border-[var(--card-border)] bg-[var(--card)]/30 py-16 px-4">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[var(--foreground)] text-center mb-8">
            لماذا يعتمد المتداولون والمستثمرون على منصة BTCCO؟
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] text-right">
              <div className="text-2xl mb-3">🛡️</div>
              <h3 className="text-base font-bold text-[var(--foreground)] mb-2">أمان وخصوصية مطلقة</h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                لا نطلب تسجيل حساب، ولا نطلب بريدك الإلكتروني، ولا نطلب أبداً ربط محفظتك الرقمية. جميع العمليات الحسابية تتم مباشرة داخل متصفحك محلياً دون إرسال بياناتك لأي خادم خارجي.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] text-right">
              <div className="text-2xl mb-3">⚡</div>
              <h3 className="text-base font-bold text-[var(--foreground)] mb-2">حساب دقيق لرسوم المنصات</h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                على عكس الحاسبات البسيطة التي تعرض أرباحاً إجمالية مضللة، تأخذ أدواتنا بعين الاعتبار عمولات الشراء والبيع (Maker/Taker) ورسوم سحب الشبكة لتمنحك صافي العائد الحقيقي.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] text-right">
              <div className="text-2xl mb-3">📊</div>
              <h3 className="text-base font-bold text-[var(--foreground)] mb-2">نماذج كمية واقتصادية متطورة</h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                ندمج نماذج تسعير متقدمة تشمل نموذج مضاعف ماير، ومخطط قوس قزح اللوغاريتمي، ونموذج Stock-to-Flow، ومستويات التصفية الديناميكية لتمكينك من اتخاذ قرارات قائمة على البيانات.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Bottom Ad ─────────────────────────────────────────── */}
      <div className="mx-auto w-full max-w-7xl px-4 py-6">
        <AdBanner slot="bottom" />
      </div>
    </div>
  );
}
