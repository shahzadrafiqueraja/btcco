import type { Metadata } from "next";
import { TOOL_SEO_ID, buildMetadataId, buildWebAppSchemaId, buildBreadcrumbSchemaId } from "@/lib/tool-seo-id";
import { buildFAQSchemaId } from "@/lib/tool-faq-id";
import ToolClient from "./client";
import RelatedToolsId from "@/components/RelatedToolsId";
import ToolEducationalId from "@/components/ToolEducationalId";
import ToolFaqId from "@/components/ToolFaqId";

const SLUG = "kalkulator-harga-pasca-halving-bitcoin";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_ID[SLUG];
  if (!seo) return {};
  return buildMetadataId(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_ID[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaId(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaId(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaId(SLUG);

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
        <ToolEducationalId slug={SLUG} />
        <ToolFaqId slug={SLUG} />
        <RelatedToolsId currentSlug={SLUG} />
        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Hanya untuk tujuan informasi dan edukasi. Bukan merupakan nasihat keuangan atau rekomendasi investasi. Perdagangan kripto memiliki risiko kehilangan modal yang tinggi.
        </p>
      </div>
    </>
  );
}
