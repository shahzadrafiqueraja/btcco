import type { Metadata } from "next";
import { TOOL_SEO_JA, buildMetadataJa, buildWebAppSchemaJa, buildBreadcrumbSchemaJa } from "@/lib/tool-seo-ja";
import { buildFAQSchemaJa } from "@/lib/tool-faq-ja";
import ToolEducationalJa from "@/components/ToolEducationalJa";
import ToolFaqJa from "@/components/ToolFaqJa";
import RelatedToolsJa from "@/components/RelatedToolsJa";
import ToolClient from "./client";

const SLUG = "angoushisan-nankai-heikin-shutoku-tanka-keisanki";

export async function generateMetadata(): Promise<Metadata> {
  const meta = TOOL_SEO_JA[SLUG];
  if (!meta) return { title: "暗号資産ナンピン・平均取得単価計算機 — BTCCO" };
  return buildMetadataJa(SLUG, meta);
}

export default function ToolPage() {
  const seo = TOOL_SEO_JA[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaJa(SLUG, mName(seo.title), seo.description) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaJa(SLUG, mName(seo.title)) : null;
  const faqSchema = buildFAQSchemaJa(SLUG);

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
        <ToolEducationalJa slug={SLUG} />
        <ToolFaqJa slug={SLUG} />
        <RelatedToolsJa currentSlug={SLUG} />
        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ 本ツールは情報提供および教育のみを目的としており、金融アドバイスや投資推奨を構成するものではありません。暗号資産取引には元本を失う高いリスクが伴います。
        </p>
      </div>
    </>
  );
}

function mName(title: string): string {
  return title.split("—")[0].trim();
}
