import type { Metadata } from "next";
import { TOOL_SEO_IT, buildMetadataIt, buildWebAppSchemaIt, buildBreadcrumbSchemaIt } from "@/lib/tool-seo-it";
import { buildFAQSchemaIt } from "@/lib/tool-faq-it";
import ToolClient from "./client";
import RelatedToolsIt from "@/components/RelatedToolsIt";
import ToolEducationalIt from "@/components/ToolEducationalIt";
import ToolFaqIt from "@/components/ToolFaqIt";

const SLUG = "calcolatore-commissioni-bancomat-bitcoin";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_IT[SLUG];
  if (!seo) return {};
  return buildMetadataIt(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_IT[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaIt(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaIt(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaIt(SLUG);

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
        <ToolEducationalIt slug={SLUG} />
        <ToolFaqIt slug={SLUG} />
        <RelatedToolsIt currentSlug={SLUG} />
        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Solo a scopo informativo ed educativo. Non costituisce consulenza finanziaria o di investimento. Il trading di criptovalute comporta un elevato rischio di perdita di capitale.
        </p>
      </div>
    </>
  );
}
