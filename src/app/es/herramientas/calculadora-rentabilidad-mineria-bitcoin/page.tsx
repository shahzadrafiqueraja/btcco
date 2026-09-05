import type { Metadata } from "next";
import { TOOL_SEO_ES, buildMetadataEs, buildWebAppSchemaEs, buildBreadcrumbSchemaEs } from "@/lib/tool-seo-es";
import { buildFAQSchemaEs } from "@/lib/tool-faq-es";
import ToolClient from "./client";
import RelatedToolsEs from "@/components/RelatedToolsEs";
import ToolEducationalEs from "@/components/ToolEducationalEs";
import ToolFaqEs from "@/components/ToolFaqEs";

const SLUG = "calculadora-rentabilidad-mineria-bitcoin";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_ES[SLUG];
  if (!seo) return {};
  return buildMetadataEs(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_ES[SLUG];

  const webAppSchema = seo ? buildWebAppSchemaEs(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaEs(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaEs(SLUG);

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
        <ToolEducationalEs slug={SLUG} />
        <ToolFaqEs slug={SLUG} />
        <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>
          📅 Última actualización: Septiembre 2026 · Revisado por{" "}
          <a href="/es/sobre-nosotros" style={{ color: "var(--accent)", textDecoration: "underline" }}>
            Jawad JD
          </a>{" "}
          — Desarrollador Web, Especialista SEO y Trader de Criptomonedas
        </p>
        <RelatedToolsEs currentSlug={SLUG} />
        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Solo con fines informativos y educativos. No constituye asesoramiento financiero ni recomendación de inversión. Operar con criptomonedas implica un riesgo significativo de pérdida de capital.
        </p>
      </div>
    </>
  );
}
