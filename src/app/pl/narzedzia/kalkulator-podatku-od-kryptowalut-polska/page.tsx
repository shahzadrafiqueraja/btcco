import type { Metadata } from "next";
import { TOOL_SEO_PL, buildMetadataPl, buildWebAppSchemaPl, buildBreadcrumbSchemaPl } from "@/lib/tool-seo-pl";
import { buildFAQSchemaPl } from "@/lib/tool-faq-pl";
import ToolClient from "./client";
import RelatedToolsPl from "@/components/RelatedToolsPl";
import ToolEducationalPl from "@/components/ToolEducationalPl";
import ToolFaqPl from "@/components/ToolFaqPl";

const SLUG = "kalkulator-podatku-od-kryptowalut-polska";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_PL[SLUG];
  if (!seo) return {};
  return buildMetadataPl(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_PL[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaPl(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaPl(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaPl(SLUG);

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
        <ToolEducationalPl slug={SLUG} />
        <ToolFaqPl slug={SLUG} />
        <RelatedToolsPl currentSlug={SLUG} />
        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Wyłącznie do celów informacyjnych i edukacyjnych. Nie stanowi porady finansowej ani inwestycyjnej. Handel kryptowalutami wiąże się ze znacznym ryzykiem utraty kapitału.
        </p>
      </div>
    </>
  );
}
