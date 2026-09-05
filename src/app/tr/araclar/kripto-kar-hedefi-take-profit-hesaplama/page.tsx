import type { Metadata } from "next";
import { TOOL_SEO_TR, buildMetadataTr, buildWebAppSchemaTr, buildBreadcrumbSchemaTr } from "@/lib/tool-seo-tr";
import { buildFAQSchemaTr } from "@/lib/tool-faq-tr";
import ToolClient from "./client";
import RelatedToolsTr from "@/components/RelatedToolsTr";
import ToolEducationalTr from "@/components/ToolEducationalTr";
import ToolFaqTr from "@/components/ToolFaqTr";

const SLUG = "kripto-kar-hedefi-take-profit-hesaplama";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_TR[SLUG];
  if (!seo) return {};
  return buildMetadataTr(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_TR[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaTr(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaTr(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaTr(SLUG);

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
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <ToolEducationalTr slug={SLUG} />
        <ToolFaqTr slug={SLUG} />
        <RelatedToolsTr currentSlug={SLUG} />
        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Yalnızca bilgilendirme ve eğitim amaçlıdır. Finansal veya yatırım tavsiyesi niteliği taşımaz. Kripto para ticareti yüksek sermaye kaybı riski içerir.
        </p>
      </div>
    </>
  );
}
