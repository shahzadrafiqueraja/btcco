"use client";

import Link from "next/link";
import { TOOL_CONTENT_RU } from "@/lib/tool-content-ru";
import { getMappingByRuSlug } from "@/lib/slug-map";

export default function ToolEducationalRu({ slug }: { slug: string }) {
  const content = TOOL_CONTENT_RU[slug];
  const tool = getMappingByRuSlug(slug);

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
        Автор:{" "}
        <Link
          href="/ru/o-nas"
          style={{ color: "var(--accent)", textDecoration: "underline" }}
        >
          Джавад Джей-Ди (Jawad JD)
        </Link>{" "}
        · Веб-разработчик, SEO-эксперт (14 лет опыта) &amp; Активный криптотрейдер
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
              className="p-4 rounded-lg font-mono text-xs leading-relaxed"
              style={{
                background: "var(--background)",
                border: "1px solid var(--card-border)",
                color: "var(--accent)",
              }}
            >
              {content.formulaText.split("\n").map((line, i) => (
                <div key={i}>{line}</div>
              ))}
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
            <div
              className="p-4 rounded-lg text-sm border-l-4"
              style={{
                background: "rgba(247, 147, 26, 0.05)",
                borderColor: "var(--accent)",
                color: "var(--foreground)",
              }}
            >
              <p>{content.traderPerspectiveText}</p>
            </div>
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
            <p className="text-xs" style={{ color: "var(--muted)" }}>
              {content.limitationsText}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
