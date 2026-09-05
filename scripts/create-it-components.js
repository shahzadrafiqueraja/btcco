const fs = require("fs");

// 1. ToolEducationalIt.tsx
const toolEducationalIt = `"use client";

import Link from "next/link";
import { TOOL_CONTENT_IT } from "@/lib/tool-content-it";
import { getMappingByItSlug } from "@/lib/slug-map";

export default function ToolEducationalIt({ slug }: { slug: string }) {
  const content = TOOL_CONTENT_IT[slug];
  const tool = getMappingByItSlug(slug);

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
        Redatto da{" "}
        <Link
          href="/it/chi-siamo"
          style={{ color: "var(--accent)", textDecoration: "underline" }}
        >
          Jawad JD
        </Link>{" "}
        · Sviluppatore Web, Specialista SEO (14 anni di esperienza) & Trader Crypto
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
fs.writeFileSync("src/components/ToolEducationalIt.tsx", toolEducationalIt, "utf-8");

// 2. ToolFaqIt.tsx
const toolFaqIt = `"use client";

import { TOOL_FAQ_IT } from "@/lib/tool-faq-it";
import { getMappingByItSlug } from "@/lib/slug-map";

export default function ToolFaqIt({ slug }: { slug: string }) {
  const faqs = TOOL_FAQ_IT[slug];
  const tool = getMappingByItSlug(slug);

  if (!faqs || faqs.length === 0) return null;

  const toolName = tool ? tool.nameIt : "questo strumento";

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
        Domande Frequenti (FAQ) su {toolName}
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
fs.writeFileSync("src/components/ToolFaqIt.tsx", toolFaqIt, "utf-8");

// 3. RelatedToolsIt.tsx
const relatedToolsIt = `"use client";
import Link from "next/link";
import { SLUG_MAP, getMappingByItSlug } from "@/lib/slug-map";

export default function RelatedToolsIt({ currentSlug }: { currentSlug: string }) {
  const currentTool = getMappingByItSlug(currentSlug);
  if (!currentTool) return null;

  const related = SLUG_MAP
    .filter((t) => t.itSlug !== currentSlug && t.category === currentTool.category)
    .slice(0, 4);

  const others = SLUG_MAP
    .filter((t) => t.itSlug !== currentSlug && t.category !== currentTool.category)
    .slice(0, 4 - related.length);

  const relatedTools = [...related, ...others].slice(0, 4);
  if (relatedTools.length === 0) return null;

  return (
    <div className="mt-8 rounded-xl overflow-hidden" style={{ border: "1px solid var(--card-border)" }}>
      <div className="px-5 py-3 border-b" style={{ background: "var(--background)", borderColor: "var(--card-border)" }}>
        <h2 className="font-bold text-base" style={{ color: "var(--foreground)" }}>
          🔗 Altri strumenti crypto correlati
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
        {relatedTools.map((tool, i) => (
          <Link
            key={tool.itSlug}
            href={\`/it/strumenti/\${tool.itSlug}\`}
            className="flex flex-col items-center p-4 text-center group transition-colors hover:opacity-80"
            style={{
              background: "var(--card)",
              borderRight: i < 3 ? "1px solid var(--card-border)" : "none",
              textDecoration: "none",
            }}
          >
            <span className="text-2xl mb-2">{tool.icon}</span>
            <span className="text-xs font-medium leading-snug" style={{ color: "var(--foreground)" }}>
              {tool.nameIt}
            </span>
            <span
              className="text-xs mt-1 px-2 py-0.5 rounded-full"
              style={{ background: "var(--background)", color: "var(--muted)" }}
            >
              {tool.categoryIt}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/components/RelatedToolsIt.tsx", relatedToolsIt, "utf-8");

// 4. ToolCardIt.tsx
let card = fs.readFileSync("src/components/ToolCardEs.tsx", "utf-8");
card = card.replace(/ToolCardEs/g, "ToolCardIt");
card = card.replace(/categoryEs/g, "categoryIt");
card = card.replace(/nameEs/g, "nameIt");
card = card.replace(/descEs/g, "descIt");
card = card.replace(/esSlug/g, "itSlug");
card = card.replace("/es/herramientas/", "/it/strumenti/");
card = card.replace("Abrir herramienta", "Apri calcolatore");
fs.writeFileSync("src/components/ToolCardIt.tsx", card, "utf-8");

// 5. ToolsGridIt.tsx
let grid = fs.readFileSync("src/components/ToolsGridEs.tsx", "utf-8");
grid = grid.replace(/ToolsGridEs/g, "ToolsGridIt");
grid = grid.replace(/ToolCardEs/g, "ToolCardIt");
grid = grid.replace('Todas', 'Tutti');
grid = grid.replace('Calculadoras', 'Calcolatori');
grid = grid.replace('Mercado', 'Mercato');
grid = grid.replace('Conversores', 'Convertitori');
grid = grid.replace('Técnico', 'Tecnico');
grid = grid.replace(/nameEs/g, "nameIt");
grid = grid.replace(/descEs/g, "descIt");
grid = grid.replace(/esSlug/g, "itSlug");
grid = grid.replace("Buscar herramientas...", "Cerca calcolatori crypto...");
grid = grid.replace("No se encontraron herramientas que coincidan con", "Nessuno strumento trovato per");
fs.writeFileSync("src/components/ToolsGridIt.tsx", grid, "utf-8");

console.log("Created Italian shared components successfully!");