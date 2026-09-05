import type { Metadata } from "next";
import { TOOL_SEO_SV, buildMetadataSv, buildWebAppSchemaSv, buildBreadcrumbSchemaSv } from "@/lib/tool-seo-sv";
import { buildFAQSchemaSv } from "@/lib/tool-faq-sv";
import ToolClient from "./client";
import RelatedToolsSv from "@/components/RelatedToolsSv";
import ToolEducationalSv from "@/components/ToolEducationalSv";
import ToolFaqSv from "@/components/ToolFaqSv";

const SLUG = "bitcoin-formogenhet-percentil-kalkylator";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_SV[SLUG];
  if (!seo) return {};
  return buildMetadataSv(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_SV[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaSv(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaSv(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaSv(SLUG);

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
        <ToolEducationalSv slug={SLUG} />
        <ToolFaqSv slug={SLUG} />
        <RelatedToolsSv currentSlug={SLUG} />
        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Endast i informations- och utbildningssyfte. Utgör inte finansiell rådgivning eller investeringsrekommendation. Handel med kryptovalutor innebär betydande risk för kapitalförlust.
        </p>
      </div>
    </>
  );
}
