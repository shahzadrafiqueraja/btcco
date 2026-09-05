"use client";

import Link from "next/link";
import { TOOL_CONTENT_VI } from "@/lib/tool-content-vi";
import { getMappingByViSlug } from "@/lib/slug-map";

export default function ToolEducationalVi({ slug }: { slug: string }) {
  const content = TOOL_CONTENT_VI[slug];
  const tool = getMappingByViSlug(slug);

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
        Tác giả:{" "}
        <Link
          href="/vi/ve-chung-toi"
          style={{ color: "var(--accent)", textDecoration: "underline" }}
        >
          Jawad JD
        </Link>{" "}
        · Kỹ sư phần mềm, Chuyên gia SEO (14 năm kinh nghiệm) &amp; Trader tiền mã hóa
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
            <p className="text-xs italic" style={{ color: "var(--muted)" }}>
              {content.limitationsText}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
