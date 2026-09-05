import type { Metadata } from "next";
import { TOOL_SEO_FR, buildMetadataFr, buildWebAppSchemaFr, buildBreadcrumbSchemaFr } from "@/lib/tool-seo-fr";
import { buildFAQSchemaFr } from "@/lib/tool-faq-fr";
import ToolClient from "./client";
import RelatedToolsFr from "@/components/RelatedToolsFr";
import ToolEducationalFr from "@/components/ToolEducationalFr";
import ToolFaqFr from "@/components/ToolFaqFr";

const SLUG = "calculateur-percentile-richesse-bitcoin";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_FR[SLUG];
  if (!seo) return {};
  return buildMetadataFr(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_FR[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaFr(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaFr(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaFr(SLUG);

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
        <ToolEducationalFr slug={SLUG} />
        <ToolFaqFr slug={SLUG} />
        <RelatedToolsFr currentSlug={SLUG} />
        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ À des fins informatives et éducatives uniquement. Ne constitue pas un conseil financier ou en investissement. Le trading de cryptomonnaies comporte un risque important de perte en capital.
        </p>
      </div>
    </>
  );
}
