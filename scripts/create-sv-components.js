const fs = require("fs");

// 1. ToolEducationalSv.tsx
const toolEducationalSv = `"use client";

import Link from "next/link";
import { TOOL_CONTENT_SV } from "@/lib/tool-content-sv";
import { getMappingBySvSlug } from "@/lib/slug-map";

export default function ToolEducationalSv({ slug }: { slug: string }) {
  const content = TOOL_CONTENT_SV[slug];
  const tool = getMappingBySvSlug(slug);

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
        Författare:{" "}
        <Link
          href="/sv/om-oss"
          style={{ color: "var(--accent)", textDecoration: "underline" }}
        >
          Jawad JD
        </Link>{" "}
        · Webbutvecklare, SEO-specialist (14 års erfarenhet) & Aktiv Kryptotrader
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
fs.writeFileSync("src/components/ToolEducationalSv.tsx", toolEducationalSv, "utf-8");

// 2. ToolFaqSv.tsx
const toolFaqSv = `"use client";

import { TOOL_FAQ_SV } from "@/lib/tool-faq-sv";
import { getMappingBySvSlug } from "@/lib/slug-map";

export default function ToolFaqSv({ slug }: { slug: string }) {
  const faqs = TOOL_FAQ_SV[slug];
  const tool = getMappingBySvSlug(slug);

  if (!faqs || faqs.length === 0) return null;

  const toolName = tool ? tool.nameSv : "detta verktyg";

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
        Vanliga frågor och svar (FAQ) — {toolName}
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
fs.writeFileSync("src/components/ToolFaqSv.tsx", toolFaqSv, "utf-8");

// 3. RelatedToolsSv.tsx
const relatedToolsSv = `"use client";
import Link from "next/link";
import { SLUG_MAP, getMappingBySvSlug } from "@/lib/slug-map";

export default function RelatedToolsSv({ currentSlug }: { currentSlug: string }) {
  const currentTool = getMappingBySvSlug(currentSlug);
  if (!currentTool) return null;

  const related = SLUG_MAP
    .filter((t) => t.svSlug !== currentSlug && t.category === currentTool.category)
    .slice(0, 4);

  const others = SLUG_MAP
    .filter((t) => t.svSlug !== currentSlug && t.category !== currentTool.category)
    .slice(0, 4 - related.length);

  const relatedTools = [...related, ...others].slice(0, 4);
  if (relatedTools.length === 0) return null;

  return (
    <div className="mt-8 rounded-xl overflow-hidden" style={{ border: "1px solid var(--card-border)" }}>
      <div className="px-5 py-3 border-b" style={{ background: "var(--background)", borderColor: "var(--card-border)" }}>
        <h2 className="font-bold text-base" style={{ color: "var(--foreground)" }}>
          🔗 Fler relevanta kryptoverktyg
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
        {relatedTools.map((tool, i) => (
          <Link
            key={tool.svSlug}
            href={\`/sv/verktyg/\${tool.svSlug}\`}
            className="flex flex-col items-center p-4 text-center group transition-colors hover:opacity-80"
            style={{
              background: "var(--card)",
              borderRight: i < 3 ? "1px solid var(--card-border)" : "none",
              textDecoration: "none",
            }}
          >
            <span className="text-2xl mb-2">{tool.icon}</span>
            <span className="text-xs font-medium leading-snug" style={{ color: "var(--foreground)" }}>
              {tool.nameSv}
            </span>
            <span
              className="text-xs mt-1 px-2 py-0.5 rounded-full"
              style={{ background: "var(--background)", color: "var(--muted)" }}
            >
              {tool.categorySv}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/components/RelatedToolsSv.tsx", relatedToolsSv, "utf-8");

// 4. ToolCardSv.tsx
let card = fs.readFileSync("src/components/ToolCardEs.tsx", "utf-8");
card = card.replace(/ToolCardEs/g, "ToolCardSv");
card = card.replace(/categoryEs/g, "categorySv");
card = card.replace(/nameEs/g, "nameSv");
card = card.replace(/descEs/g, "descSv");
card = card.replace(/esSlug/g, "svSlug");
card = card.replace("/es/herramientas/", "/sv/verktyg/");
card = card.replace("Abrir herramienta", "Öppna verktyg");
fs.writeFileSync("src/components/ToolCardSv.tsx", card, "utf-8");

// 5. ToolsGridSv.tsx
let grid = fs.readFileSync("src/components/ToolsGridEs.tsx", "utf-8");
grid = grid.replace(/ToolsGridEs/g, "ToolsGridSv");
grid = grid.replace(/ToolCardEs/g, "ToolCardSv");
grid = grid.replace('Todas', 'Alla');
grid = grid.replace('Calculadoras', 'Kalkylatorer');
grid = grid.replace('Mercado', 'Marknad');
grid = grid.replace('Conversores', 'Omvandlare');
grid = grid.replace('Técnico', 'Teknisk');
grid = grid.replace(/nameEs/g, "nameSv");
grid = grid.replace(/descEs/g, "descSv");
grid = grid.replace(/esSlug/g, "svSlug");
grid = grid.replace("Buscar herramientas...", "Sök kryptoverktyg...");
grid = grid.replace("No se encontraron herramientas que coincidan con", "Inga verktyg matchade din sökning:");
fs.writeFileSync("src/components/ToolsGridSv.tsx", grid, "utf-8");

console.log("Created Swedish shared components successfully!");