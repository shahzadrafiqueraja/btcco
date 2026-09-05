import type { Metadata } from "next";
import { TOOL_SEO_ZH, buildMetadataZh, buildWebAppSchemaZh, buildBreadcrumbSchemaZh } from "@/lib/tool-seo-zh";
import { buildFAQSchemaZh } from "@/lib/tool-faq-zh";
import ToolEducationalZh from "@/components/ToolEducationalZh";
import ToolFaqZh from "@/components/ToolFaqZh";
import RelatedToolsZh from "@/components/RelatedToolsZh";
import ToolClient from "./client";

const SLUG = "crypto-fenpi-zhiying-take-profit-jisuanqi";

export async function generateMetadata(): Promise<Metadata> {
  const meta = TOOL_SEO_ZH[SLUG];
  if (!meta) return { title: "加密货币分批止盈(Take Profit)目标规划计算器 — BTCCO" };
  return buildMetadataZh(SLUG, meta);
}

export default function ToolPage() {
  const seo = TOOL_SEO_ZH[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaZh(SLUG, mName(seo.title), seo.description) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaZh(SLUG, mName(seo.title)) : null;
  const faqSchema = buildFAQSchemaZh(SLUG);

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
        <ToolEducationalZh slug={SLUG} />
        <ToolFaqZh slug={SLUG} />
        <RelatedToolsZh currentSlug={SLUG} />
        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ 仅供信息参考与教育用途，不构成任何投资或财务建议。加密货币交易具有高风险，可能导致本金完全损失。
        </p>
      </div>
    </>
  );
}

function mName(title: string): string {
  return title.split("—")[0].trim();
}
