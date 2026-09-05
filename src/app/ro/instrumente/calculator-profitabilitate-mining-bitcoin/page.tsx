import type { Metadata } from "next";
import { TOOL_SEO_RO, buildMetadataRo, buildWebAppSchemaRo, buildBreadcrumbSchemaRo } from "@/lib/tool-seo-ro";
import { buildFAQSchemaRo } from "@/lib/tool-faq-ro";
import ToolClient from "./client";
import RelatedToolsRo from "@/components/RelatedToolsRo";
import ToolEducationalRo from "@/components/ToolEducationalRo";
import ToolFaqRo from "@/components/ToolFaqRo";

const SLUG = "calculator-profitabilitate-mining-bitcoin";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_RO[SLUG];
  if (!seo) return {};
  return buildMetadataRo(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_RO[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaRo(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaRo(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaRo(SLUG);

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
        <ToolEducationalRo slug={SLUG} />
        <ToolFaqRo slug={SLUG} />
        <RelatedToolsRo currentSlug={SLUG} />
        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Doar în scopuri informative și educaționale. Nu constituie consultanță financiară sau de investiții. Tranzacționarea criptomonedelor implică un risc semnificativ de pierdere a capitalului.
        </p>
      </div>
    </>
  );
}
