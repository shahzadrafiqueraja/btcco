import type { Metadata } from "next";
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
