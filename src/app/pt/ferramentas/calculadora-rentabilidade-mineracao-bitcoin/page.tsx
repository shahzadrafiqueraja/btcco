import type { Metadata } from "next";
import { TOOL_SEO_PT, buildMetadataPt, buildWebAppSchemaPt, buildBreadcrumbSchemaPt } from "@/lib/tool-seo-pt";
import { buildFAQSchemaPt } from "@/lib/tool-faq-pt";
import ToolClient from "./client";
import RelatedToolsPt from "@/components/RelatedToolsPt";
import ToolEducationalPt from "@/components/ToolEducationalPt";
import ToolFaqPt from "@/components/ToolFaqPt";

const SLUG = "calculadora-rentabilidade-mineracao-bitcoin";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_PT[SLUG];
  if (!seo) return {};
  return buildMetadataPt(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_PT[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaPt(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaPt(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaPt(SLUG);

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
        <ToolEducationalPt slug={SLUG} />
        <ToolFaqPt slug={SLUG} />
        <RelatedToolsPt currentSlug={SLUG} />
        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Apenas para fins informativos e educacionais. Não constitui consultoria financeira ou de investimento. A negociação de criptomoedas envolve alto risco de perda de capital.
        </p>
      </div>
    </>
  );
}
