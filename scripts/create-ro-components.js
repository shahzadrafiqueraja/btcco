const fs = require("fs");

// 1. ToolEducationalRo.tsx
const toolEducationalRo = `"use client";

import Link from "next/link";
import { TOOL_CONTENT_RO } from "@/lib/tool-content-ro";
import { getMappingByRoSlug } from "@/lib/slug-map";

export default function ToolEducationalRo({ slug }: { slug: string }) {
  const content = TOOL_CONTENT_RO[slug];
  const tool = getMappingByRoSlug(slug);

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
          href="/ro/despre-noi"
          style={{ color: "var(--accent)", textDecoration: "underline" }}
        >
          Jawad JD
        </Link>{" "}
        · Dezvoltator Web, Specialist SEO (14 ani experiență) &amp; Trader Activ Crypto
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
              {content.formulaText.split("\\n").map((line, i) => (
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
`;
fs.writeFileSync("src/components/ToolEducationalRo.tsx", toolEducationalRo, "utf-8");

// 2. ToolFaqRo.tsx
const toolFaqRo = `"use client";

import { TOOL_FAQ_RO } from "@/lib/tool-faq-ro";
import { getMappingByRoSlug } from "@/lib/slug-map";

export default function ToolFaqRo({ slug }: { slug: string }) {
  const faqs = TOOL_FAQ_RO[slug];
  const tool = getMappingByRoSlug(slug);

  if (!faqs || faqs.length === 0) return null;

  const toolName = tool ? tool.nameRo : "acest instrument";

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
        Întrebări Frecvente (FAQ) — {toolName}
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
fs.writeFileSync("src/components/ToolFaqRo.tsx", toolFaqRo, "utf-8");

// 3. RelatedToolsRo.tsx
const relatedToolsRo = `"use client";
import Link from "next/link";
import { SLUG_MAP, getMappingByRoSlug } from "@/lib/slug-map";

export default function RelatedToolsRo({ currentSlug }: { currentSlug: string }) {
  const currentTool = getMappingByRoSlug(currentSlug);
  if (!currentTool) return null;

  const related = SLUG_MAP
    .filter((t) => t.roSlug !== currentSlug && t.category === currentTool.category)
    .slice(0, 4);

  const others = SLUG_MAP
    .filter((t) => t.roSlug !== currentSlug && t.category !== currentTool.category)
    .slice(0, 4 - related.length);

  const relatedTools = [...related, ...others].slice(0, 4);
  if (relatedTools.length === 0) return null;

  return (
    <div className="mt-8 rounded-xl overflow-hidden" style={{ border: "1px solid var(--card-border)" }}>
      <div className="px-5 py-3 border-b" style={{ background: "var(--background)", borderColor: "var(--card-border)" }}>
        <h2 className="font-bold text-base" style={{ color: "var(--foreground)" }}>
          🔗 Alte instrumente crypto utile
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
        {relatedTools.map((tool, i) => (
          <Link
            key={tool.roSlug}
            href={\`/ro/instrumente/\${tool.roSlug}\`}
            className="flex flex-col items-center p-4 text-center group transition-colors hover:opacity-80"
            style={{
              background: "var(--card)",
              borderRight: i < 3 ? "1px solid var(--card-border)" : "none",
              textDecoration: "none",
            }}
          >
            <span className="text-2xl mb-2">{tool.icon}</span>
            <span className="text-xs font-medium leading-snug" style={{ color: "var(--foreground)" }}>
              {tool.nameRo}
            </span>
            <span
              className="text-xs mt-1 px-2 py-0.5 rounded-full"
              style={{ background: "var(--background)", color: "var(--muted)" }}
            >
              {tool.categoryRo}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/components/RelatedToolsRo.tsx", relatedToolsRo, "utf-8");

// 4. ToolCardRo.tsx
let card = fs.readFileSync("src/components/ToolCardEs.tsx", "utf-8");
card = card.replace(/ToolCardEs/g, "ToolCardRo");
card = card.replace(/categoryEs/g, "categoryRo");
card = card.replace(/nameEs/g, "nameRo");
card = card.replace(/descEs/g, "descRo");
card = card.replace(/esSlug/g, "roSlug");
card = card.replace("/es/herramientas/", "/ro/instrumente/");
card = card.replace("Abrir herramienta", "Deschide instrumentul");
fs.writeFileSync("src/components/ToolCardRo.tsx", card, "utf-8");

// 5. ToolsGridRo.tsx
let grid = fs.readFileSync("src/components/ToolsGridEs.tsx", "utf-8");
grid = grid.replace(/ToolsGridEs/g, "ToolsGridRo");
grid = grid.replace(/ToolCardEs/g, "ToolCardRo");
grid = grid.replace('Todas', 'Toate');
grid = grid.replace('Calculadoras', 'Calculatoare');
grid = grid.replace('Mercado', 'Piață');
grid = grid.replace('Conversores', 'Convertoare');
grid = grid.replace('Técnico', 'Tehnic');
grid = grid.replace(/nameEs/g, "nameRo");
grid = grid.replace(/descEs/g, "descRo");
grid = grid.replace(/esSlug/g, "roSlug");
grid = grid.replace("Buscar herramientas...", "Caută instrumente crypto...");
grid = grid.replace("No se encontraron herramientas que coincidan con", "Nu s-au găsit instrumente care să corespundă cu:");
fs.writeFileSync("src/components/ToolsGridRo.tsx", grid, "utf-8");

console.log("Created Romanian shared components successfully!");
