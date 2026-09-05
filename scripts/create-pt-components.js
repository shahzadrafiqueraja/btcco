const fs = require("fs");

// 1. ToolEducationalPt.tsx
const toolEducationalPt = `"use client";

import Link from "next/link";
import { TOOL_CONTENT_PT } from "@/lib/tool-content-pt";
import { getMappingByPtSlug } from "@/lib/slug-map";

export default function ToolEducationalPt({ slug }: { slug: string }) {
  const content = TOOL_CONTENT_PT[slug];
  const tool = getMappingByPtSlug(slug);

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
        Redigido por{" "}
        <Link
          href="/pt/sobre-nos"
          style={{ color: "var(--accent)", textDecoration: "underline" }}
        >
          Jawad JD
        </Link>{" "}
        · Desenvolvedor Web, Especialista SEO (14 anos de experiência) & Trader de Cripto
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
fs.writeFileSync("src/components/ToolEducationalPt.tsx", toolEducationalPt, "utf-8");

// 2. ToolFaqPt.tsx
const toolFaqPt = `"use client";

import { TOOL_FAQ_PT } from "@/lib/tool-faq-pt";
import { getMappingByPtSlug } from "@/lib/slug-map";

export default function ToolFaqPt({ slug }: { slug: string }) {
  const faqs = TOOL_FAQ_PT[slug];
  const tool = getMappingByPtSlug(slug);

  if (!faqs || faqs.length === 0) return null;

  const toolName = tool ? tool.namePt : "esta ferramenta";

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
        Perguntas Frequentes (FAQ) sobre {toolName}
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
fs.writeFileSync("src/components/ToolFaqPt.tsx", toolFaqPt, "utf-8");

// 3. RelatedToolsPt.tsx
const relatedToolsPt = `"use client";
import Link from "next/link";
import { SLUG_MAP, getMappingByPtSlug } from "@/lib/slug-map";

export default function RelatedToolsPt({ currentSlug }: { currentSlug: string }) {
  const currentTool = getMappingByPtSlug(currentSlug);
  if (!currentTool) return null;

  const related = SLUG_MAP
    .filter((t) => t.ptSlug !== currentSlug && t.category === currentTool.category)
    .slice(0, 4);

  const others = SLUG_MAP
    .filter((t) => t.ptSlug !== currentSlug && t.category !== currentTool.category)
    .slice(0, 4 - related.length);

  const relatedTools = [...related, ...others].slice(0, 4);
  if (relatedTools.length === 0) return null;

  return (
    <div className="mt-8 rounded-xl overflow-hidden" style={{ border: "1px solid var(--card-border)" }}>
      <div className="px-5 py-3 border-b" style={{ background: "var(--background)", borderColor: "var(--card-border)" }}>
        <h2 className="font-bold text-base" style={{ color: "var(--foreground)" }}>
          🔗 Outras ferramentas cripto recomendadas
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
        {relatedTools.map((tool, i) => (
          <Link
            key={tool.ptSlug}
            href={\`/pt/ferramentas/\${tool.ptSlug}\`}
            className="flex flex-col items-center p-4 text-center group transition-colors hover:opacity-80"
            style={{
              background: "var(--card)",
              borderRight: i < 3 ? "1px solid var(--card-border)" : "none",
              textDecoration: "none",
            }}
          >
            <span className="text-2xl mb-2">{tool.icon}</span>
            <span className="text-xs font-medium leading-snug" style={{ color: "var(--foreground)" }}>
              {tool.namePt}
            </span>
            <span
              className="text-xs mt-1 px-2 py-0.5 rounded-full"
              style={{ background: "var(--background)", color: "var(--muted)" }}
            >
              {tool.categoryPt}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/components/RelatedToolsPt.tsx", relatedToolsPt, "utf-8");

// 4. ToolCardPt.tsx
let card = fs.readFileSync("src/components/ToolCardEs.tsx", "utf-8");
card = card.replace(/ToolCardEs/g, "ToolCardPt");
card = card.replace(/categoryEs/g, "categoryPt");
card = card.replace(/nameEs/g, "namePt");
card = card.replace(/descEs/g, "descPt");
card = card.replace(/esSlug/g, "ptSlug");
card = card.replace("/es/herramientas/", "/pt/ferramentas/");
card = card.replace("Abrir herramienta", "Abrir ferramenta");
fs.writeFileSync("src/components/ToolCardPt.tsx", card, "utf-8");

// 5. ToolsGridPt.tsx
let grid = fs.readFileSync("src/components/ToolsGridEs.tsx", "utf-8");
grid = grid.replace(/ToolsGridEs/g, "ToolsGridPt");
grid = grid.replace(/ToolCardEs/g, "ToolCardPt");
grid = grid.replace('Todas', 'Todas');
grid = grid.replace('Calculadoras', 'Calculadoras');
grid = grid.replace('Mercado', 'Mercado');
grid = grid.replace('Conversores', 'Conversores');
grid = grid.replace('Técnico', 'Técnico');
grid = grid.replace(/nameEs/g, "namePt");
grid = grid.replace(/descEs/g, "descPt");
grid = grid.replace(/esSlug/g, "ptSlug");
grid = grid.replace("Buscar herramientas...", "Buscar ferramentas cripto...");
grid = grid.replace("No se encontraron herramientas que coincidan con", "Nenhuma ferramenta encontrada para");
fs.writeFileSync("src/components/ToolsGridPt.tsx", grid, "utf-8");

console.log("Created Portuguese shared components successfully!");