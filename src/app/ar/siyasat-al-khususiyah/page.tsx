import type { Metadata } from "next";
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
