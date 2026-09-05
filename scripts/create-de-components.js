const fs = require("fs");

// 1. ToolEducationalDe.tsx
const toolEducationalDe = `"use client";

import Link from "next/link";
import { TOOL_CONTENT_DE } from "@/lib/tool-content-de";
import { getMappingByDeSlug } from "@/lib/slug-map";

export default function ToolEducationalDe({ slug }: { slug: string }) {
  const content = TOOL_CONTENT_DE[slug];
  const tool = getMappingByDeSlug(slug);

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
        Verfasst von{" "}
        <Link
          href="/de/ueber-uns"
          style={{ color: "var(--accent)", textDecoration: "underline" }}
        >
          Jawad JD
        </Link>{" "}
        · Webentwickler, SEO-Spezialist (14 Jahre) & Krypto-Trader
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
`;

fs.writeFileSync("src/components/ToolEducationalDe.tsx", toolEducationalDe, "utf-8");

// 2. ToolFaqDe.tsx
const toolFaqDe = `"use client";

import { TOOL_FAQ_DE } from "@/lib/tool-faq-de";
import { getMappingByDeSlug } from "@/lib/slug-map";

export default function ToolFaqDe({ slug }: { slug: string }) {
  const faqs = TOOL_FAQ_DE[slug];
  const tool = getMappingByDeSlug(slug);

  if (!faqs || faqs.length === 0) return null;

  const toolName = tool ? tool.nameDe : "dieses Werkzeug";

  return (
    <section
      className="rounded-xl p-6 mb-8"
      style={{
        background: "var(--card)",
        border: "1px solid var(--card-border)",
      }}
    >
      <h2
        className="text-xl font-bold mb-5"
        style={{ color: "var(--foreground)" }}
      >
        Häufig gestellte Fragen zu {toolName}
      </h2>

      <div className="space-y-4 text-sm leading-relaxed">
        {faqs.map(({ q, a }, idx) => (
          <details
            key={idx}
            className="rounded-lg p-3 transition-colors"
            style={{
              background: "var(--background)",
              border: "1px solid var(--card-border)",
            }}
          >
            <summary
              className="font-semibold cursor-pointer select-none py-1"
              style={{ color: "var(--foreground)" }}
            >
              {q}
            </summary>
            <p
              className="mt-3 pt-3 border-t text-sm leading-relaxed"
              style={{
                color: "var(--muted)",
                borderColor: "var(--card-border)",
              }}
            >
              {a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
`;

fs.writeFileSync("src/components/ToolFaqDe.tsx", toolFaqDe, "utf-8");

// 3. RelatedToolsDe.tsx
const relatedToolsDe = `"use client";
import Link from "next/link";
import { SLUG_MAP, getMappingByDeSlug } from "@/lib/slug-map";

export default function RelatedToolsDe({ currentSlug }: { currentSlug: string }) {
  const currentTool = getMappingByDeSlug(currentSlug);
  if (!currentTool) return null;

  const related = SLUG_MAP
    .filter((t) => t.deSlug !== currentSlug && t.category === currentTool.category)
    .slice(0, 4);

  const others = SLUG_MAP
    .filter((t) => t.deSlug !== currentSlug && t.category !== currentTool.category)
    .slice(0, 4 - related.length);

  const relatedTools = [...related, ...others].slice(0, 4);
  if (relatedTools.length === 0) return null;

  return (
    <div className="mt-8 rounded-xl overflow-hidden" style={{ border: "1px solid var(--card-border)" }}>
      <div className="px-5 py-3 border-b" style={{ background: "var(--background)", borderColor: "var(--card-border)" }}>
        <h2 className="font-bold text-base" style={{ color: "var(--foreground)" }}>
          🔗 Weitere empfohlene Krypto-Rechner
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
        {relatedTools.map((tool, i) => (
          <Link
            key={tool.deSlug}
            href={\`/de/werkzeuge/\${tool.deSlug}\`}
            className="flex flex-col items-center p-4 text-center group transition-colors hover:opacity-80"
            style={{
              background: "var(--card)",
              borderRight: i < 3 ? "1px solid var(--card-border)" : "none",
              textDecoration: "none",
            }}
          >
            <span className="text-2xl mb-2">{tool.icon}</span>
            <span className="text-xs font-medium leading-snug" style={{ color: "var(--foreground)" }}>
              {tool.nameDe}
            </span>
            <span
              className="text-xs mt-1 px-2 py-0.5 rounded-full"
              style={{ background: "var(--background)", color: "var(--muted)" }}
            >
              {tool.categoryDe}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
`;

fs.writeFileSync("src/components/RelatedToolsDe.tsx", relatedToolsDe, "utf-8");
console.log("Created ToolEducationalDe, ToolFaqDe, and RelatedToolsDe!");