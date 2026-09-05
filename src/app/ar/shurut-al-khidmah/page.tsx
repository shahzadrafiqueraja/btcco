import type { Metadata } from "next";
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
