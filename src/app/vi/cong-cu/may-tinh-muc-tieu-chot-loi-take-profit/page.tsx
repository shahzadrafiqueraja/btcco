import type { Metadata } from "next";
import { TOOL_SEO_VI, buildMetadataVi, buildWebAppSchemaVi, buildBreadcrumbSchemaVi } from "@/lib/tool-seo-vi";
import { buildFAQSchemaVi } from "@/lib/tool-faq-vi";
import ToolClient from "./client";
import RelatedToolsVi from "@/components/RelatedToolsVi";
import ToolEducationalVi from "@/components/ToolEducationalVi";
import ToolFaqVi from "@/components/ToolFaqVi";

const SLUG = "may-tinh-muc-tieu-chot-loi-take-profit";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_VI[SLUG];
  if (!seo) return {};
  return buildMetadataVi(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_VI[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaVi(SLUG, mName(seo.title), seo.description) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaVi(SLUG, mName(seo.title)) : null;
  const faqSchema = buildFAQSchemaVi(SLUG);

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
        <ToolEducationalVi slug={SLUG} />
        <ToolFaqVi slug={SLUG} />
        <RelatedToolsVi currentSlug={SLUG} />
        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Chỉ dành cho mục đích thông tin và giáo dục. Không cấu thành lời khuyên tài chính hoặc đầu tư. Giao dịch tiền mã hóa tiềm ẩn rủi ro mất vốn đáng kể.
        </p>
      </div>
    </>
  );
}

function mName(title: string): string {
  return title.split("—")[0].trim();
}
