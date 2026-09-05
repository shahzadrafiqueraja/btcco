import type { Metadata } from "next";
import { TOOL_SEO_NL, buildMetadataNl, buildWebAppSchemaNl, buildBreadcrumbSchemaNl } from "@/lib/tool-seo-nl";
import { buildFAQSchemaNl } from "@/lib/tool-faq-nl";
import ToolClient from "./client";
import RelatedToolsNl from "@/components/RelatedToolsNl";
import ToolEducationalNl from "@/components/ToolEducationalNl";
import ToolFaqNl from "@/components/ToolFaqNl";

const SLUG = "crypto-gemiddelde-aankoopprijs-calculator";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_NL[SLUG];
  if (!seo) return {};
  return buildMetadataNl(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_NL[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaNl(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaNl(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaNl(SLUG);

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
        <ToolEducationalNl slug={SLUG} />
        <ToolFaqNl slug={SLUG} />
        <RelatedToolsNl currentSlug={SLUG} />
        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Uitsluitend voor informatieve en educatieve doeleinden. Geen financieel of beleggingsadvies. Handelen in cryptocurrency brengt een aanzienlijk risico op kapitaalverlies met zich mee.
        </p>
      </div>
    </>
  );
}
