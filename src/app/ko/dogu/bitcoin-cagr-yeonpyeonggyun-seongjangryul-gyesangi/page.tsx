import type { Metadata } from "next";
import { TOOL_SEO_KO, buildMetadataKo, buildWebAppSchemaKo, buildBreadcrumbSchemaKo } from "@/lib/tool-seo-ko";
import { buildFAQSchemaKo } from "@/lib/tool-faq-ko";
import ToolEducationalKo from "@/components/ToolEducationalKo";
import ToolFaqKo from "@/components/ToolFaqKo";
import RelatedToolsKo from "@/components/RelatedToolsKo";
import ToolClient from "./client";

const SLUG = "bitcoin-cagr-yeonpyeonggyun-seongjangryul-gyesangi";

export async function generateMetadata(): Promise<Metadata> {
  const meta = TOOL_SEO_KO[SLUG];
  if (!meta) return { title: "비트코인 CAGR(연평균 복리 성장률) 계산기 — BTCCO" };
  return buildMetadataKo(SLUG, meta);
}

export default function ToolPage() {
  const seo = TOOL_SEO_KO[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaKo(SLUG, mName(seo.title), seo.description) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaKo(SLUG, mName(seo.title)) : null;
  const faqSchema = buildFAQSchemaKo(SLUG);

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
        <ToolEducationalKo slug={SLUG} />
        <ToolFaqKo slug={SLUG} />
        <RelatedToolsKo currentSlug={SLUG} />
        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ 본 계산기는 정보 제공 및 교육 목적으로만 제공되며, 금융 또는 투자 자문이 아닙니다. 암호화폐 거래는 높은 원금 손실 위험을 수반합니다.
        </p>
      </div>
    </>
  );
}

function mName(title: string): string {
  return title.split("—")[0].trim();
}
