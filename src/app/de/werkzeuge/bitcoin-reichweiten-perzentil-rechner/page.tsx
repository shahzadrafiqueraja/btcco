import type { Metadata } from "next";
import { TOOL_SEO_DE, buildMetadataDe, buildWebAppSchemaDe, buildBreadcrumbSchemaDe } from "@/lib/tool-seo-de";
import { buildFAQSchemaDe } from "@/lib/tool-faq-de";
import ToolClient from "./client";
import RelatedToolsDe from "@/components/RelatedToolsDe";
import ToolEducationalDe from "@/components/ToolEducationalDe";
import ToolFaqDe from "@/components/ToolFaqDe";

const SLUG = "bitcoin-reichweiten-perzentil-rechner";

export function generateMetadata(): Metadata {
  const seo = TOOL_SEO_DE[SLUG];
  if (!seo) return {};
  return buildMetadataDe(SLUG, seo);
}

export default function ToolPage() {
  const seo = TOOL_SEO_DE[SLUG];

  const webAppSchema = seo ? buildWebAppSchemaDe(SLUG, seo) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaDe(SLUG, seo.title.split("—")[0].trim()) : null;
  const faqSchema = buildFAQSchemaDe(SLUG);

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
        <ToolEducationalDe slug={SLUG} />
        <ToolFaqDe slug={SLUG} />
        <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>
          📅 Letzte Aktualisierung: September 2026 · Geprüft von{" "}
          <a href="/de/ueber-uns" style={{ color: "var(--accent)", textDecoration: "underline" }}>
            Jawad JD
          </a>{" "}
          — Webentwickler, SEO-Spezialist & Krypto-Trader
        </p>
        <RelatedToolsDe currentSlug={SLUG} />
        <p className="text-xs mt-6 text-center" style={{ color: "var(--muted)" }}>
          ⚠️ Nur zu Informations- und Bildungszwecken. Keine Anlage- oder Finanzberatung. Der Handel mit Kryptowährungen birgt ein hohes Verlustrisiko für Ihr Kapital.
        </p>
      </div>
    </>
  );
}
