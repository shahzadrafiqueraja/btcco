import type { Metadata } from "next";
import { TOOL_SEO_RU, buildMetadataRu, buildWebAppSchemaRu, buildBreadcrumbSchemaRu } from "@/lib/tool-seo-ru";
import { buildFAQSchemaRu } from "@/lib/tool-faq-ru";
import ToolClient from "./client";
import RelatedToolsRu from "@/components/RelatedToolsRu";
import ToolEducationalRu from "@/components/ToolEducationalRu";
import ToolFaqRu from "@/components/ToolFaqRu";

const SLUG = "kalkulyator-ath-istoricheskogo-maksimuma-bitcoin";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_RU[SLUG];
  if (!seo) return {};
  return buildMetadataRu(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_RU[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaRu(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaRu(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaRu(SLUG);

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
        <ToolEducationalRu slug={SLUG} />
        <ToolFaqRu slug={SLUG} />
        <RelatedToolsRu currentSlug={SLUG} />
        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Исключительно в информационных и образовательных целях. Не является финансовой или инвестиционной рекомендацией. Торговля криптовалютами сопряжена с высоким риском потери капитала.
        </p>
      </div>
    </>
  );
}
