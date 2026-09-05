import os

dirAr = "src/app/ar"
dirArTools = "src/app/ar/adawat"
dirArAbout = "src/app/ar/man-nahnu"
dirArPrivacy = "src/app/ar/siyasat-al-khususiyah"
dirArTerms = "src/app/ar/shurut-al-khidmah"

for d in [dirAr, dirArTools, dirArAbout, dirArPrivacy, dirArTerms]:
    os.makedirs(d, exist_ok=True)

# 0. Arabic Layout: src/app/ar/layout.tsx
layoutAr = '''export default function ArabicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div dir="rtl" className="rtl text-right">
      {children}
    </div>
  );
}
'''

# 1. Home Page: src/app/ar/page.tsx
homeAr = '''import type { Metadata } from "next";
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
'''

# 2. Tools Catalog Page: src/app/ar/adawat/page.tsx
toolsAr = '''import type { Metadata } from "next";
import ToolsGridAr from "@/components/ToolsGridAr";
import AdBanner from "@/components/AdBanner";
import Link from "next/link";

export const metadata: Metadata = {
  title: "دليل أدوات وحاسبات البيتكوين (35+ أداة) — مجانية واحترافية | BTCCO",
  description:
    "تصفح جميع أدوات وحاسبات البيتكوين الـ 35 المجانية: حساب الأرباح، محاكي DCA، سعر التصفية، محول الساتوشي، ربحية التعدين ومخطط قوس قزح. بدون تسجيل ومجانية 100%.",
  alternates: {
    canonical: "https://btcco.online/ar/adawat",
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
    title: "دليل أدوات وحاسبات البيتكوين (35+ أداة) — BTCCO",
    description:
      "35 أداة وحاسبة مالية مجانية للبيتكوين والعملات الرقمية: حساب الأرباح، الاستثمار الدوري، سعر التصفية، محولات الوحدات وتقدير الرسوم.",
    url: "https://btcco.online/ar/adawat",
    siteName: "BTCCO",
    type: "website",
    locale: "ar_AE",
  },
  twitter: {
    card: "summary_large_image",
    title: "دليل أدوات وحاسبات البيتكوين (35+ أداة) — BTCCO",
    description:
      "35 أداة وحاسبة مالية مجانية للبيتكوين والعملات الرقمية: حساب الأرباح، الاستثمار الدوري، سعر التصفية، محولات الوحدات وتقدير الرسوم.",
  },
};

export default function ToolsPageAr() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10">
      {/* ── Breadcrumb ────────────────────────────────────────── */}
      <nav className="mb-6 flex items-center gap-2 text-xs text-[var(--muted)]">
        <Link href="/ar" className="hover:text-[var(--accent)] transition-colors">
          الرئيسية
        </Link>
        <span>/</span>
        <span className="text-[var(--foreground)]">دليل الأدوات</span>
      </nav>

      {/* ── Header ────────────────────────────────────────────── */}
      <div className="mb-8 text-right">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-[var(--foreground)]">
          جميع أدوات وحاسبات البيتكوين
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
          طورنا أكثر من 35 أداة متخصصة ومصممة للمستثمرين على المدى الطويل (HODLers)، ومتبعي استراتيجيات الاستثمار التراكمي، والمتداولين النشطين. بدون اشتراكات أو جمع بيانات.
        </p>
      </div>

      {/* ── Top Ad ────────────────────────────────────────────── */}
      <div className="mb-8">
        <AdBanner slot="top" />
      </div>

      {/* ── Tools Grid ────────────────────────────────────────── */}
      <ToolsGridAr />

      {/* ── Bottom Ad ─────────────────────────────────────────── */}
      <div className="mt-12">
        <AdBanner slot="bottom" />
      </div>
    </div>
  );
}
'''

# 3. About Us: src/app/ar/man-nahnu/page.tsx
aboutAr = '''import type { Metadata } from "next";
import Link from "next/link";
import AdBanner from "@/components/AdBanner";

export const metadata: Metadata = {
  title: "من نحن — فريق منصة BTCCO ورؤيتنا لأدوات الكريبتو الحرة والمجانية",
  description:
    "تعرف على رؤية ورسالة منصة BTCCO.online: أسسها جواد جي دي (Jawad JD)، خبير هندسة البرمجيات وتحسين محركات البحث ومتداول البيتكوين، لتوفير أدوات تحليل مالي مجانية تماماً وبأعلى معايير حماية الخصوصية.",
  alternates: {
    canonical: "https://btcco.online/ar/man-nahnu",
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
    title: "من نحن — فريق منصة BTCCO ورؤيتنا لأدوات الكريبتو الحرة والمجانية",
    description:
      "منصة أدوات كمية مجانية للبيتكوين أنشأها المهندس والمتداول جواد جي دي (Jawad JD)، مبنية على مبدأ الحوسبة المحلية والخصوصية التامة.",
    url: "https://btcco.online/ar/man-nahnu",
    siteName: "BTCCO",
    type: "website",
    locale: "ar_AE",
  },
  twitter: {
    card: "summary_large_image",
    title: "من نحن — فريق منصة BTCCO ورؤيتنا لأدوات الكريبتو الحرة والمجانية",
    description:
      "منصة أدوات كمية مجانية للبيتكوين أنشأها المهندس والمتداول جواد جي دي (Jawad JD)، مبنية على مبدأ الحوسبة المحلية والخصوصية التامة.",
  },
};

export default function AboutPageAr() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12 text-right">
      {/* ── Breadcrumb ────────────────────────────────────────── */}
      <nav className="mb-6 flex items-center gap-2 text-xs text-[var(--muted)]">
        <Link href="/ar" className="hover:text-[var(--accent)] transition-colors">
          الرئيسية
        </Link>
        <span>/</span>
        <span className="text-[var(--foreground)]">من نحن</span>
      </nav>

      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-[var(--foreground)] mb-6">
        عن منصة BTCCO
      </h1>

      <div className="prose prose-invert max-w-none text-sm leading-relaxed text-[var(--muted)] space-y-6">
        <p className="text-base leading-relaxed text-[var(--foreground)]">
          منصة <strong>BTCCO.online</strong> هي بوابة مستقلة للتحليل المالي والكمي للبيتكوين والعملات المشفرة، أُنشئت لكسر الاحتكار المعلوماتي وتوفير أدوات دقيقة ومجانية تماماً لكل متداول ومستثمر حول العالم دون اشتراكات أو جمع بيانات خاصة.
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-4">
          رسالتنا ومهمتنا
        </h2>
        <p>
          في سوق العملات المشفرة، تشترط العديد من الأدوات تسجيل حسابات وربط محافظ Web3 للحصول على بيانات أساسية، مما يعرض خصوصية المستخدم المالية للخطر. نحن نؤمن بأن <strong>الأداة المالية النزيهة يجب أن تعمل كالآلة الحاسبة البسيطة: حسابات فورية تتم داخل متصفح المستخدم محلياً، دون خوادم تتجسس على مدخلاته أو تجمع أرصدته.</strong>
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-4">
          المؤسس والخبرة
        </h2>
        <p>
          تم تطوير وتصميم المنصة بالكامل بواسطة <strong>جواد جي دي (Jawad JD)</strong>، وهو مهندس برمجيات وخبير في بنية محركات البحث بخبرة تزيد عن 14 عاماً، ومتداول نشط للبيتكوين منذ بدايات دوراته الأولى. انطلاقاً من إيمانه بأهمية الإدارة الصارمة للمخاطر وتجنب القرارات العاطفية، قام ببناء أكثر من 35 أداة تعتمد على معادلات كمية دقيقة لمساعدة المستثمرين على اتخاذ قرارات مبنية على الأرقام.
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-4">
          مبادئنا الأساسية الثلاثة
        </h2>
        <div className="space-y-3">
          <div className="p-4 rounded-lg border border-[var(--card-border)] bg-[var(--card)]">
            <strong className="text-[var(--foreground)] block mb-1">1. الخصوصية أولاً وبشكل مطلق</strong>
            <span>لا نطلب تسجيل حساب ولا نحتفظ بقواعد بيانات للمستخدمين. سواء أدخلت 100 دولار أو مليون دولار في حاسباتنا، فإن البيانات تبقى مؤقتة في ذاكرة متصفحك وتتلاشى بمجرد إغلاق الصفحة.</span>
          </div>
          <div className="p-4 rounded-lg border border-[var(--card-border)] bg-[var(--card)]">
            <strong className="text-[var(--foreground)] block mb-1">2. الدقة الرياضية واحتساب الرسوم الفعلية</strong>
            <span>لا نقدم وعوداً خيالية بأرباح غير واقعية. حاسباتنا تحسب رسوم التداول في المنصات، وفروق الأسعار، ورسوم الشبكة لتعطيك الأرقام الصافية الحقيقية التي تدخل جيبك.</span>
          </div>
          <div className="p-4 rounded-lg border border-[var(--card-border)] bg-[var(--card)]">
            <strong className="text-[var(--foreground)] block mb-1">3. مجانية حرة ومفتوحة دائماً</strong>
            <span>جميع الأدوات الحالية والمستقبلية متاحة بالكامل للجميع بالمجان دون حواجز دفع أو اشتراكات مدفوعة.</span>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--card-border)]">
          <Link
            href="/ar/adawat"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            ← استكشف جميع الأدوات الـ 35 المجانية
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

# 4. Privacy Policy: src/app/ar/siyasat-al-khususiyah/page.tsx
privacyAr = '''import type { Metadata } from "next";
import Link from "next/link";
import AdBanner from "@/components/AdBanner";

export const metadata: Metadata = {
  title: "سياسة الخصوصية — التزام BTCCO بالحوسبة المحلية وحماية البيانات",
  description:
    "تعرف على سياسة الخصوصية وحماية البيانات في BTCCO.online: نحن لا نجمع أو نخزن أو نشارك أياً من بياناتك المالية أو مدخلاتك الحسابية أو تفاصيل محفظتك الرقمية.",
  alternates: {
    canonical: "https://btcco.online/ar/siyasat-al-khususiyah",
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
    title: "سياسة الخصوصية — التزام BTCCO بالحوسبة المحلية وحماية البيانات",
    description:
      "سياسة الخصوصية لمنصة BTCCO: لا جمع للمدخلات المالية، لا تسجيل مستخدمين، وعمليات حسابية محلية بالكامل.",
    url: "https://btcco.online/ar/siyasat-al-khususiyah",
    siteName: "BTCCO",
    type: "website",
    locale: "ar_AE",
  },
  twitter: {
    card: "summary_large_image",
    title: "سياسة الخصوصية — التزام BTCCO بالحوسبة المحلية وحماية البيانات",
    description:
      "سياسة الخصوصية لمنصة BTCCO: لا جمع للمدخلات المالية، لا تسجيل مستخدمين، وعمليات حسابية محلية بالكامل.",
  },
};

export default function PrivacyPageAr() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12 text-right">
      <nav className="mb-6 flex items-center gap-2 text-xs text-[var(--muted)]">
        <Link href="/ar" className="hover:text-[var(--accent)] transition-colors">
          الرئيسية
        </Link>
        <span>/</span>
        <span className="text-[var(--foreground)]">سياسة الخصوصية</span>
      </nav>

      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-[var(--foreground)] mb-4">
        سياسة الخصوصية وحماية البيانات
      </h1>
      <p className="text-xs text-[var(--muted)] mb-8">تاريخ السريان وآخر تحديث: سبتمبر 2026</p>

      <div className="prose prose-invert max-w-none text-sm leading-relaxed text-[var(--muted)] space-y-6">
        <p className="text-base text-[var(--foreground)]">
          أهلاً بكم في <strong>BTCCO.online</strong> (المشار إليها بـ &quot;المنصة&quot; أو &quot;نحن&quot;). نحن نولي خصوصيتكم الرقمية أهمية قصوى. توضح هذه الوثيقة بوضوح وشفافية كيفية تعاملنا مع البيانات عند زيارتكم لموقعنا واستخدام أدواته.
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          1. معالجة البيانات والمدخلات المالية داخل المتصفح حصراً
        </h2>
        <p>
          تعتمد جميع حاسبات ومحولات المنصة على بنية تشغيل من جانب العميل بالكامل (Client-Side). وهذا يعني أن: <strong>أي مبالغ استثمارية، أسعار شراء أو بيع، نسب رافعة مالية، أو أهداف ربحية تدخلها في الموقع تتم معالجتها فقط في ذاكرة جهازك الخاص.</strong> لا تقوم خوادمنا بتسجيل أو تخزين أو نقل هذه المدخلات الحساسة على الإطلاق.
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          2. بيانات لا نقوم بجمعها إطلاقاً
        </h2>
        <ul className="list-disc pr-5 space-y-1">
          <li>لا نطلب إنشاء حساب أو تسجيل دخول، وبالتالي لا نجمع الأسماء أو أرقام الهواتف أو البريد الإلكتروني.</li>
          <li>لا نطلب ولا نستعلم عن مفاتيحك الخاصة (Private Keys) أو عبارات الاسترداد (Seed Phrases) أو أي توقيع لمحفظة Web3.</li>
          <li>لا نقوم بتتبع سلوكك المالي الشخصي أو تداولاتك عبر الإنترنت.</li>
        </ul>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          3. سجلات الخادم التقنية المجهولة
        </h2>
        <p>
          مثل أي موقع إنترنت حديث، قد تسجل خوادم الاستضافة وتوصيل المحتوى السحابية (مثل Cloudflare أو Vercel) بيانات تقنية اعتيادية مجهولة الهوية تشمل عنوان IP المجهول، نوع المتصفح، اللغة، ووقت الطلب. تُستخدم هذه المعلومات فقط لأغراض منع الهجمات السيبرانية (DDoS) وتأمين الاستقرار التشغيلي للشبكة.
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          4. ملفات تعريف الارتباط والإعلانات (Cookies)
        </h2>
        <p>
          لتغطية تكاليف الخوادم وتوفير الأدوات مجاناً بشكل دائم، قد نتعاون مع شبكات إعلانية رائدة مثل Google AdSense. قد تستخدم Google ملفات تعريف الارتباط (مثل كوكيز DoubleClick) لعرض إعلانات ملائمة بناءً على الزيارات السابقة. يمكن للمستخدمين تعطيل تخصيص الإعلانات في أي وقت عبر إعدادات إعلانات Google.
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          5. الروابط الخارجية
        </h2>
        <p>
          قد يحتوي الموقع على روابط مرجعية لمنصات تداول أو مستكشفات كتل البلوكشين. نحن لسنا مسؤولين عن سياسات الخصوصية الخاصة بتلك المواقع الخارجية وننصحك بالاطلاع على شروطها عند زيارتها.
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          6. التحديثات والتواصل
        </h2>
        <p>
          قد نقوم بتحديث هذه السياسة عند الحاجة لتتوافق مع التطورات التقنية والتنظيمية. إذا كانت لديك أي استفسارات، يمكنك التواصل معنا عبر قنوات المنصة الرسمية.
        </p>
      </div>

      <div className="mt-10">
        <AdBanner slot="horizontal" />
      </div>
    </div>
  );
}
'''

# 5. Terms of Service: src/app/ar/shurut-al-khidmah/page.tsx
termsAr = '''import type { Metadata } from "next";
import Link from "next/link";
import AdBanner from "@/components/AdBanner";

export const metadata: Metadata = {
  title: "شروط الخدمة وإخلاء المسؤولية القانونية والمالية — BTCCO",
  description:
    "شروط استخدام BTCCO.online وإخلاء المسؤولية: جميع الأدوات والحاسبات مقدمة لأغراض تعليمية وتحليلية بحتة ولا تشكل بأي حال من الأحوال نصيحة استثمارية أو مالية.",
  alternates: {
    canonical: "https://btcco.online/ar/shurut-al-khidmah",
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
    title: "شروط الخدمة وإخلاء المسؤولية القانونية والمالية — BTCCO",
    description:
      "شروط وأحكام BTCCO الرسمية: إخلاء مسؤولية مالية واستثمارية كامل، المنصة لأغراض الحساب والتعليم فقط.",
    url: "https://btcco.online/ar/shurut-al-khidmah",
    siteName: "BTCCO",
    type: "website",
    locale: "ar_AE",
  },
  twitter: {
    card: "summary_large_image",
    title: "شروط الخدمة وإخلاء المسؤولية القانونية والمالية — BTCCO",
    description:
      "شروط وأحكام BTCCO الرسمية: إخلاء مسؤولية مالية واستثمارية كامل، المنصة لأغراض الحساب والتعليم فقط.",
  },
};

export default function TermsPageAr() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12 text-right">
      <nav className="mb-6 flex items-center gap-2 text-xs text-[var(--muted)]">
        <Link href="/ar" className="hover:text-[var(--accent)] transition-colors">
          الرئيسية
        </Link>
        <span>/</span>
        <span className="text-[var(--foreground)]">شروط الخدمة</span>
      </nav>

      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-[var(--foreground)] mb-4">
        شروط الاستخدام وإخلاء المسؤولية
      </h1>
      <p className="text-xs text-[var(--muted)] mb-8">تاريخ السريان وآخر تحديث: سبتمبر 2026</p>

      <div className="prose prose-invert max-w-none text-sm leading-relaxed text-[var(--muted)] space-y-6">
        <p className="text-base text-[var(--foreground)]">
          يُعد استخدامك وتصفحك لمنصة <strong>BTCCO.online</strong> (المشار إليها بـ &quot;الموقع&quot;) موافقة صريحة وكاملة منك على شروط الاستخدام هذه وبنود إخلاء المسؤولية التالية. إذا كنت لا توافق على هذه الشروط، يُرجى الامتناع عن استخدام الموقع.
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          1. إخلاء مسؤولية استثمارية ومالية صريح
        </h2>
        <div className="p-4 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/5 text-[var(--foreground)]">
          <strong>تنبيه هام:</strong> إن كافة المعلومات، والبيانات، والحاسبات، والمحولات، والمؤشرات الرياضية المعروضة على هذا الموقع <strong>مخصصة لأغراض تعليمية وإحصائية واستطلاعية فقط، ولا تمثل بأي شكل من الأشكال استشارة مالية، أو قانونية، أو ضريبية، أو توصية بشراء أو بيع أي أصل رقمي.</strong>
        </div>
        <p>
          تنطوي العملات المشفرة وأصول البلوكشين على تقلبات سعرية هائلة ومخاطر مرتفعة قد تؤدي إلى خسارة كامل رأس المال المستثمر. يجب عليك دائماً إجراء بحثك المستقل الشامل (DYOR) واستشارة مستشار مالي مؤهل ومرخص قبل الإقدام على أي خطوة استثمارية.
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          2. دقة البيانات وفروق الأسعار
        </h2>
        <p>
          نحن نبذل أقصى جهودنا للحفاظ على دقة النماذج الرياضية وربط الأسعار بمصادر برمجية موثوقة. ومع ذلك، قد تحدث تأخيرات طفيفة أو فروق بين الأسعار المحسوبة والأسعار التنفيذية اللحظية في المنصات بسبب تقلبات السيولة ورسوم السحب المتغيرة. <strong>لا تقدم منصة BTCCO أي ضمانات صريحة أو ضمنية حول الدقة المطلقة أو حداثة أي رقم أو مخرج حسابي.</strong>
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          3. حدود المسؤولية القانونية
        </h2>
        <p>
          إلى أقصى حد يسمح به القانون، لا تتحمل BTCCO ولا مطوروها أو القائمون عليها أي مسؤولية عن أي أضرار مباشرة أو غير مباشرة، أو خسائر تداول، أو تصفية محافظ، أو قرارات استثمارية خاطئة ناجمة عن الاعتماد على مخرجات هذا الموقع.
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          4. حقوق الملكية الفكرية
        </h2>
        <p>
          كافة التصاميم والشفرات البرمجية والمحتوى التعليمي المنشور على الموقع محمية بموجب القوانين المنظمة للملكية الفكرية. يُسمح بالاستخدام الشخصي غير التجاري ويُحظر النسخ الآلي الضار أو إعادة التوزيع التجاري دون إذن مسبق.
        </p>

        <h2 className="text-xl font-bold text-[var(--foreground)] pt-2">
          5. تعديل الشروط
        </h2>
        <p>
          تحتفظ BTCCO بحق تعديل أو تحديث هذه الشروط في أي وقت. تصبح التعديلات سارية بمجرد نشرها على هذه الصفحة.
        </p>
      </div>

      <div className="mt-10">
        <AdBanner slot="horizontal" />
      </div>
    </div>
  );
}
'''

with open("src/app/ar/layout.tsx", "w", encoding="utf-8") as f:
    f.write(layoutAr)
print("Created src/app/ar/layout.tsx")

with open("src/app/ar/page.tsx", "w", encoding="utf-8") as f:
    f.write(homeAr)
print("Created src/app/ar/page.tsx")

with open("src/app/ar/adawat/page.tsx", "w", encoding="utf-8") as f:
    f.write(toolsAr)
print("Created src/app/ar/adawat/page.tsx")

with open("src/app/ar/man-nahnu/page.tsx", "w", encoding="utf-8") as f:
    f.write(aboutAr)
print("Created src/app/ar/man-nahnu/page.tsx")

with open("src/app/ar/siyasat-al-khususiyah/page.tsx", "w", encoding="utf-8") as f:
    f.write(privacyAr)
print("Created src/app/ar/siyasat-al-khususiyah/page.tsx")

with open("src/app/ar/shurut-al-khidmah/page.tsx", "w", encoding="utf-8") as f:
    f.write(termsAr)
print("Created src/app/ar/shurut-al-khidmah/page.tsx")

print("All 5 Arabic core pages + layout created successfully!")
