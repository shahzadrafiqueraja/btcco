import type { Metadata } from "next";
import { TOOL_SEO, buildMetadata, buildWebAppSchema, buildBreadcrumbSchema } from "@/lib/tool-seo";
import { buildFAQSchema } from "@/lib/tool-faq";
import ToolClient from "./client";
import RelatedTools from "@/components/RelatedTools";

const SLUG = "bitcoin-halving-price-calculator";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO[SLUG];
  if (!seo) return {};
  return buildMetadata(SLUG, "en", seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO[SLUG];

  const webAppSchema = seo ? buildWebAppSchema(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchema(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchema(SLUG);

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
        <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>
          📅 Last Updated: September 3, 2026 · Reviewed by{" "}
          <a href="/about" style={{ color: "var(--accent)", textDecoration: "underline" }}>
            Jawad JD
          </a>{" "}
          — Developer, SEO Specialist &amp; Crypto Trader
        </p>
        <RelatedTools currentSlug={SLUG} />
      </div>
    </>
  );
}