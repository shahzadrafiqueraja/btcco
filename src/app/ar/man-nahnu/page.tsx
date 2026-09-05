import type { Metadata } from "next";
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
