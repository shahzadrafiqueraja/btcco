import type { Metadata } from "next";
import { TOOL_SEO_AR, buildMetadataAr, buildWebAppSchemaAr, buildBreadcrumbSchemaAr } from "@/lib/tool-seo-ar";
import { buildFAQSchemaAr } from "@/lib/tool-faq-ar";
import ToolEducationalAr from "@/components/ToolEducationalAr";
import ToolFaqAr from "@/components/ToolFaqAr";
import RelatedToolsAr from "@/components/RelatedToolsAr";
import ToolClient from "./client";

const SLUG = "hasibat-al-sharihah-al-mi-awiyah-li-tharwat-bitcoin";

export async function generateMetadata(): Promise<Metadata> {
  const meta = TOOL_SEO_AR[SLUG];
  if (!meta) return { title: "حاسبة النسبة المئوية لثروة حاملي البيتكوين — BTCCO" };
  return buildMetadataAr(SLUG, meta);
}

export default function ToolPage() {
  const seo = TOOL_SEO_AR[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaAr(SLUG, mName(seo.title), seo.description) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaAr(SLUG, mName(seo.title)) : null;
  const faqSchema = buildFAQSchemaAr(SLUG);

  return (
    <>
      {webAppSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
        />
      )}
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <ToolClient />
      <div className="max-w-4xl mx-auto px-4 pb-12 text-right" dir="rtl">
        <ToolEducationalAr slug={SLUG} />
        <ToolFaqAr slug={SLUG} />
        <RelatedToolsAr currentSlug={SLUG} />
        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ مخصص لأغراض المعلومات والتعليم فقط. لا يشكل نصيحة مالية أو استثمارية. ينطوي تداول العملات الرقمية المشفرة على مخاطر عالية لفقدان رأس المال.
        </p>
      </div>
    </>
  );
}

function mName(title: string): string {
  return title.split("—")[0].trim();
}
