const fs = require("fs");

// 1. ToolEducationalNl.tsx
const toolEducationalNl = `"use client";

import Link from "next/link";
import { TOOL_CONTENT_NL } from "@/lib/tool-content-nl";
import { getMappingByNlSlug } from "@/lib/slug-map";

export default function ToolEducationalNl({ slug }: { slug: string }) {
  const content = TOOL_CONTENT_NL[slug];
  const tool = getMappingByNlSlug(slug);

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
        Geschreven door{" "}
        <Link
          href="/nl/over-ons"
          style={{ color: "var(--accent)", textDecoration: "underline" }}
        >
          Jawad JD
        </Link>{" "}
        · Webontwikkelaar, SEO Specialist (14 jaar ervaring) & Crypto Trader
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
fs.writeFileSync("src/components/ToolEducationalNl.tsx", toolEducationalNl, "utf-8");

// 2. ToolFaqNl.tsx
const toolFaqNl = `"use client";

import { TOOL_FAQ_NL } from "@/lib/tool-faq-nl";
import { getMappingByNlSlug } from "@/lib/slug-map";

export default function ToolFaqNl({ slug }: { slug: string }) {
  const faqs = TOOL_FAQ_NL[slug];
  const tool = getMappingByNlSlug(slug);

  if (!faqs || faqs.length === 0) return null;

  const toolName = tool ? tool.nameNl : "deze tool";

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
        Veelgestelde Vragen (FAQ) over {toolName}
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
fs.writeFileSync("src/components/ToolFaqNl.tsx", toolFaqNl, "utf-8");

// 3. RelatedToolsNl.tsx
const relatedToolsNl = `"use client";
import Link from "next/link";
import { SLUG_MAP, getMappingByNlSlug } from "@/lib/slug-map";

export default function RelatedToolsNl({ currentSlug }: { currentSlug: string }) {
  const currentTool = getMappingByNlSlug(currentSlug);
  if (!currentTool) return null;

  const related = SLUG_MAP
    .filter((t) => t.nlSlug !== currentSlug && t.category === currentTool.category)
    .slice(0, 4);

  const others = SLUG_MAP
    .filter((t) => t.nlSlug !== currentSlug && t.category !== currentTool.category)
    .slice(0, 4 - related.length);

  const relatedTools = [...related, ...others].slice(0, 4);
  if (relatedTools.length === 0) return null;

  return (
    <div className="mt-8 rounded-xl overflow-hidden" style={{ border: "1px solid var(--card-border)" }}>
      <div className="px-5 py-3 border-b" style={{ background: "var(--background)", borderColor: "var(--card-border)" }}>
        <h2 className="font-bold text-base" style={{ color: "var(--foreground)" }}>
          🔗 Andere relevante crypto tools
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
        {relatedTools.map((tool, i) => (
          <Link
            key={tool.nlSlug}
            href={\`/nl/tools/\${tool.nlSlug}\`}
            className="flex flex-col items-center p-4 text-center group transition-colors hover:opacity-80"
            style={{
              background: "var(--card)",
              borderRight: i < 3 ? "1px solid var(--card-border)" : "none",
              textDecoration: "none",
            }}
          >
            <span className="text-2xl mb-2">{tool.icon}</span>
            <span className="text-xs font-medium leading-snug" style={{ color: "var(--foreground)" }}>
              {tool.nameNl}
            </span>
            <span
              className="text-xs mt-1 px-2 py-0.5 rounded-full"
              style={{ background: "var(--background)", color: "var(--muted)" }}
            >
              {tool.categoryNl}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/components/RelatedToolsNl.tsx", relatedToolsNl, "utf-8");

// 4. ToolCardNl.tsx
let card = fs.readFileSync("src/components/ToolCardEs.tsx", "utf-8");
card = card.replace(/ToolCardEs/g, "ToolCardNl");
card = card.replace(/categoryEs/g, "categoryNl");
card = card.replace(/nameEs/g, "nameNl");
card = card.replace(/descEs/g, "descNl");
card = card.replace(/esSlug/g, "nlSlug");
card = card.replace("/es/herramientas/", "/nl/tools/");
card = card.replace("Abrir herramienta", "Open tool");
fs.writeFileSync("src/components/ToolCardNl.tsx", card, "utf-8");

// 5. ToolsGridNl.tsx
let grid = fs.readFileSync("src/components/ToolsGridEs.tsx", "utf-8");
grid = grid.replace(/ToolsGridEs/g, "ToolsGridNl");
grid = grid.replace(/ToolCardEs/g, "ToolCardNl");
grid = grid.replace('Todas', 'Alle');
grid = grid.replace('Calculadoras', 'Calculators');
grid = grid.replace('Mercado', 'Markt');
grid = grid.replace('Conversores', 'Converters');
grid = grid.replace('Técnico', 'Technisch');
grid = grid.replace(/nameEs/g, "nameNl");
grid = grid.replace(/descEs/g, "descNl");
grid = grid.replace(/esSlug/g, "nlSlug");
grid = grid.replace("Buscar herramientas...", "Zoek crypto tools...");
grid = grid.replace("No se encontraron herramientas que coincidan con", "Geen tools gevonden voor");
fs.writeFileSync("src/components/ToolsGridNl.tsx", grid, "utf-8");

console.log("Created Dutch shared components successfully!");