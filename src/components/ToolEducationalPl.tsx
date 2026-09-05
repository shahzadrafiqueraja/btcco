"use client";

import Link from "next/link";
import { TOOL_CONTENT_PL } from "@/lib/tool-content-pl";
import { getMappingByPlSlug } from "@/lib/slug-map";

export default function ToolEducationalPl({ slug }: { slug: string }) {
  const content = TOOL_CONTENT_PL[slug];
  const tool = getMappingByPlSlug(slug);

  if (!content) return null;

  return (
    <section
      className="rounded-xl p-6 mb-8 mt-6"
      style={{
        background: "var(--card)",
        border: "1px solid var(--card-border)",
      }}
    >
      <h2
        className="text-2xl font-bold mb-2 leading-tight"
        style={{ color: "var(--foreground)" }}
      >
        {content.h2}
      </h2>

      <p className="text-xs mb-6" style={{ color: "var(--muted)" }}>
        Autor:{" "}
        <Link
          href="/pl/o-nas"
          style={{ color: "var(--accent)", textDecoration: "underline" }}
        >
          Jawad JD
        </Link>{" "}
        · Programista Web, Ekspert SEO (14 lat doświadczenia) & Aktywny Trader Krypto
      </p>

      <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>{content.intro}</p>

        {content.formulaTitle && (
          <>
            <h3
              className="text-lg font-semibold mt-6 mb-2"
              style={{ color: "var(--foreground)" }}
            >
              {content.formulaTitle}
            </h3>
            <div
              className="rounded-lg p-3.5 font-mono text-xs my-3 whitespace-pre-wrap leading-relaxed"
              style={{
                background: "var(--background)",
                border: "1px solid var(--card-border)",
                color: "var(--accent)",
              }}
            >
              {content.formulaText}
            </div>
          </>
        )}

        {content.exampleTitle && (
          <>
            <h3
              className="text-lg font-semibold mt-6 mb-2"
              style={{ color: "var(--foreground)" }}
            >
              {content.exampleTitle}
            </h3>
            <p>{content.exampleText}</p>
          </>
        )}

        {content.traderPerspectiveTitle && (
          <>
            <h3
              className="text-lg font-semibold mt-6 mb-2"
              style={{ color: "var(--foreground)" }}
            >
              {content.traderPerspectiveTitle}
            </h3>
            <p>{content.traderPerspectiveText}</p>
          </>
        )}

        {content.limitationsTitle && (
          <>
            <h3
              className="text-lg font-semibold mt-6 mb-2"
              style={{ color: "var(--foreground)" }}
            >
              {content.limitationsTitle}
            </h3>
            <p>{content.limitationsText}</p>
          </>
        )}
      </div>
    </section>
  );
}
