import type { Metadata } from "next";
import { TOOL_SEO_UK, buildMetadataUk, buildWebAppSchemaUk, buildBreadcrumbSchemaUk } from "@/lib/tool-seo-uk";
import { buildFAQSchemaUk } from "@/lib/tool-faq-uk";
import ToolClient from "./client";
import RelatedToolsUk from "@/components/RelatedToolsUk";
import ToolEducationalUk from "@/components/ToolEducationalUk";
import ToolFaqUk from "@/components/ToolFaqUk";

const SLUG = "kalkulyator-ath-istorychnoho-maksymumu-bitcoin";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_UK[SLUG];
  if (!seo) return {};
  return buildMetadataUk(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_UK[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaUk(SLUG, mName(seo.title), seo.description) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaUk(SLUG, mName(seo.title)) : null;
  const faqSchema = buildFAQSchemaUk(SLUG);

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
        <ToolEducationalUk slug={SLUG} />
        <ToolFaqUk slug={SLUG} />
        <RelatedToolsUk currentSlug={SLUG} />
        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Виключно в інформаційних та освітніх цілях. Не є фінансовою або інвестиційною порадою. Торгівля криптовалютами пов'язана з високим ризиком втрати капіталу.
        </p>
      </div>
    </>
  );
}

function mName(title: string): string {
  return title.split("—")[0].trim();
}
